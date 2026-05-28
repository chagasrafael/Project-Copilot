from __future__ import annotations

from datetime import date, datetime

from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session, joinedload

from app import models, schemas


MILESTONE_ORDER = [
    "Mapeamento",
    "Solucao",
    "SP0",
    "Desenvolvimento",
    "Testes",
    "Homologacao",
    "Rollout",
]


def calculate_health(project: models.Project) -> str:
    today = date.today()
    has_active_risk = any(r.status.lower() == "ativo" for r in project.risks)
    has_critical_blocker = any(
        b.status.lower() == "ativo" and (b.severity or "").lower() in {"alta", "critico", "crítica"}
        for b in project.blockers
    )
    has_delayed_milestone = any(
        m.due_date is not None and m.due_date < today and m.status.lower() != "concluido"
        for m in project.milestones
    )

    if has_delayed_milestone or has_critical_blocker:
        return "vermelho"
    if has_active_risk:
        return "amarelo"
    return "verde"


def get_next_milestone(project: models.Project) -> tuple[str | None, date | None]:
    milestones = [m for m in project.milestones if m.due_date is not None and m.status.lower() != "concluido"]
    if not milestones:
        return None, None

    def sort_key(m: models.Milestone) -> tuple[date, int]:
        idx = MILESTONE_ORDER.index(m.name) if m.name in MILESTONE_ORDER else len(MILESTONE_ORDER)
        return (m.due_date or date.max, idx)

    next_milestone = sorted(milestones, key=sort_key)[0]
    return next_milestone.name, next_milestone.due_date


def get_project_last_update(project: models.Project) -> datetime:
    timestamps = [project.updated_at]
    timestamps.extend(task.updated_at for task in project.tasks)
    timestamps.extend(milestone.updated_at for milestone in project.milestones)
    timestamps.extend(risk.updated_at for risk in project.risks)
    timestamps.extend(blocker.updated_at for blocker in project.blockers)
    timestamps.extend(note.updated_at for note in project.daily_notes)
    return max(timestamps)


def is_project_stale(project: models.Project, *, today: date | None = None) -> bool:
    reference_date = today or date.today()
    last_update = get_project_last_update(project)
    return (reference_date - last_update.date()).days >= 7


def project_to_read(project: models.Project) -> schemas.ProjectRead:
    next_name, next_date = get_next_milestone(project)
    return schemas.ProjectRead(
        id=project.id,
        factory_id=project.factory_id,
        name=project.name,
        sponsor=project.sponsor,
        internal_client=project.internal_client,
        team=project.team,
        project_type=project.project_type,
        priority=project.priority,
        status=project.status,
        macro_deadline=project.macro_deadline,
        general_notes=project.general_notes,
        archived=project.archived,
        created_at=project.created_at,
        updated_at=project.updated_at,
        health=calculate_health(project),
        is_stale=is_project_stale(project),
        next_milestone_name=next_name,
        next_milestone_date=next_date,
        factory_name=project.factory.name if project.factory else None,
    )


def get_project(session: Session, project_id: int) -> models.Project | None:
    stmt = (
        select(models.Project)
        .where(models.Project.id == project_id)
        .options(
            joinedload(models.Project.factory),
            joinedload(models.Project.tasks),
            joinedload(models.Project.milestones),
            joinedload(models.Project.risks),
            joinedload(models.Project.blockers),
            joinedload(models.Project.daily_notes),
        )
    )
    return session.scalar(stmt)


def list_projects(
    session: Session,
    factory_id: int | None = None,
    status: str | None = None,
    health: str | None = None,
    archived: bool | None = None,
) -> list[schemas.ProjectRead]:
    stmt = select(models.Project).options(
        joinedload(models.Project.factory),
        joinedload(models.Project.tasks),
        joinedload(models.Project.milestones),
        joinedload(models.Project.risks),
        joinedload(models.Project.blockers),
        joinedload(models.Project.daily_notes),
    )
    if factory_id is not None:
        stmt = stmt.where(models.Project.factory_id == factory_id)
    if status:
        stmt = stmt.where(models.Project.status == status)
    if archived is not None:
        stmt = stmt.where(models.Project.archived == archived)
    projects = session.scalars(stmt.order_by(models.Project.updated_at.desc())).unique().all()
    reads = [project_to_read(project) for project in projects]
    if health:
        reads = [project for project in reads if project.health == health]
    return reads


def build_recent_activities(project: models.Project) -> list[str]:
    activities: list[tuple[datetime, str]] = []
    for task in project.tasks:
        if task.completed_at:
            activities.append((task.completed_at, f"Tarefa concluida: {task.title}"))
        else:
            activities.append((task.updated_at, f"Tarefa atualizada: {task.title}"))
    for note in project.daily_notes:
        activities.append((note.updated_at, f"Daily registrada em {note.note_date.isoformat()}"))
    for risk in project.risks:
        activities.append((risk.updated_at, f"Risco atualizado: {risk.title}"))
    for blocker in project.blockers:
        activities.append((blocker.updated_at, f"Bloqueio atualizado: {blocker.title}"))
    activities.sort(key=lambda item: item[0], reverse=True)
    return [text for _, text in activities[:8]]


def dashboard_overview(session: Session) -> schemas.DashboardOverview:
    task_stmt = select(models.Task).where(models.Task.status != "Concluida").order_by(models.Task.target_date.is_(None), models.Task.target_date)
    risk_stmt = select(models.Risk).where(models.Risk.status == "Ativo").order_by(models.Risk.updated_at.desc())
    pending_tasks = session.scalars(task_stmt.limit(20)).all()
    active_risks = session.scalars(risk_stmt.limit(20)).all()
    portfolio = list_projects(session)
    return schemas.DashboardOverview(
        active_risks=[schemas.RiskRead.model_validate(risk, from_attributes=True) for risk in active_risks],
        pending_tasks=[schemas.TaskRead.model_validate(task, from_attributes=True) for task in pending_tasks],
        portfolio=portfolio,
    )


def project_overview(session: Session, project_id: int) -> schemas.ProjectOverview | None:
    project = get_project(session, project_id)
    if not project:
        return None
    return schemas.ProjectOverview(
        project=project_to_read(project),
        tasks=[schemas.TaskRead.model_validate(task, from_attributes=True) for task in sorted(project.tasks, key=lambda t: (t.status == "Concluida", t.target_date or date.max, t.id))],
        milestones=[schemas.MilestoneRead.model_validate(ms, from_attributes=True) for ms in sorted(project.milestones, key=lambda m: (m.due_date or date.max, MILESTONE_ORDER.index(m.name) if m.name in MILESTONE_ORDER else 999))],
        risks=[schemas.RiskRead.model_validate(risk, from_attributes=True) for risk in sorted(project.risks, key=lambda r: r.updated_at, reverse=True)],
        blockers=[schemas.BlockerRead.model_validate(blocker, from_attributes=True) for blocker in sorted(project.blockers, key=lambda b: b.updated_at, reverse=True)],
        daily_notes=[schemas.DailyNoteRead.model_validate(note, from_attributes=True) for note in sorted(project.daily_notes, key=lambda n: (n.note_date, n.created_at), reverse=True)],
        recent_activities=build_recent_activities(project),
    )


def build_report_item(project: models.Project) -> schemas.ReportItem:
    next_name, next_date = get_next_milestone(project)
    latest = build_recent_activities(project)[:3]
    return schemas.ReportItem(
        project_id=project.id,
        project_name=project.name,
        factory_name=project.factory.name if project.factory else None,
        status=project.status,
        health=calculate_health(project),
        latest_activities=latest,
        risks=[risk.title for risk in project.risks if risk.status == "Ativo"],
        blockers=[blocker.title for blocker in project.blockers if blocker.status == "Ativo"],
        next_milestone_name=next_name,
        next_milestone_date=next_date,
        general_notes=project.general_notes,
    )


def get_report_bundle(session: Session, project_ids: list[int]) -> schemas.ReportBundle:
    stmt = (
        select(models.Project)
        .where(models.Project.id.in_(project_ids))
        .options(
            joinedload(models.Project.factory),
            joinedload(models.Project.tasks),
            joinedload(models.Project.milestones),
            joinedload(models.Project.risks),
            joinedload(models.Project.blockers),
            joinedload(models.Project.daily_notes),
        )
    )
    projects = session.scalars(stmt).unique().all() if project_ids else []
    return schemas.ReportBundle(reports=[build_report_item(project) for project in projects])


def build_teams_todo_text(session: Session, project_ids: list[int]) -> str:
    stmt = (
        select(models.Task)
        .join(models.Project)
        .where(models.Task.project_id.in_(project_ids), models.Task.status != "Concluida")
        .order_by(models.Project.name, models.Task.priority, models.Task.target_date)
    )
    tasks = session.scalars(stmt).all() if project_ids else []
    if not tasks:
        return "Sem pendencias abertas para os projetos selecionados."
    lines = ["Pendencias abertas:"]
    for task in tasks:
        due = task.target_date.isoformat() if task.target_date else "sem data"
        responsible = task.responsible or "sem responsavel"
        lines.append(f"- {task.title} | Responsavel: {responsible} | Data: {due}")
    return "\n".join(lines)
