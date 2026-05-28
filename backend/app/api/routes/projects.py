from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app import models, schemas, services
from app.core.database import get_db


router = APIRouter(prefix="/api/projects", tags=["projects"])


@router.get("", response_model=list[schemas.ProjectRead])
def get_projects(
    factoryId: int | None = Query(default=None),
    status: str | None = Query(default=None),
    health: str | None = Query(default=None),
    archived: bool | None = Query(default=None),
    db: Session = Depends(get_db),
) -> list[schemas.ProjectRead]:
    return services.list_projects(db, factory_id=factoryId, status=status, health=health, archived=archived)


@router.post("", response_model=schemas.ProjectRead)
def create_project(payload: schemas.ProjectCreate, db: Session = Depends(get_db)) -> schemas.ProjectRead:
    factory = db.get(models.Factory, payload.factory_id)
    if not factory:
        raise HTTPException(status_code=404, detail={"code": "factory_not_found", "message": "Fabrica nao encontrada"})
    project = models.Project(
        factory_id=payload.factory_id,
        name=payload.name,
        sponsor=payload.sponsor,
        internal_client=payload.internal_client,
        team=payload.team,
        project_type=payload.project_type,
        priority=payload.priority,
        status=payload.status,
        macro_deadline=payload.macro_deadline,
        general_notes=payload.general_notes,
    )
    db.add(project)
    db.commit()
    project = services.get_project(db, project.id)
    assert project is not None
    return services.project_to_read(project)


@router.put("/{project_id}", response_model=schemas.ProjectRead)
def update_project(project_id: int, payload: schemas.ProjectUpdate, db: Session = Depends(get_db)) -> schemas.ProjectRead:
    project = db.get(models.Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail={"code": "project_not_found", "message": "Projeto nao encontrado"})
    factory = db.get(models.Factory, payload.factory_id)
    if not factory:
        raise HTTPException(status_code=404, detail={"code": "factory_not_found", "message": "Fabrica nao encontrada"})
    project.factory_id = payload.factory_id
    project.name = payload.name
    project.sponsor = payload.sponsor
    project.internal_client = payload.internal_client
    project.team = payload.team
    project.project_type = payload.project_type
    project.priority = payload.priority
    project.status = payload.status
    project.macro_deadline = payload.macro_deadline
    project.general_notes = payload.general_notes
    project.archived = payload.archived
    db.commit()
    reloaded = services.get_project(db, project.id)
    assert reloaded is not None
    return services.project_to_read(reloaded)


@router.get("/{project_id}/overview", response_model=schemas.ProjectOverview)
def get_project_overview(project_id: int, db: Session = Depends(get_db)) -> schemas.ProjectOverview:
    overview = services.project_overview(db, project_id)
    if not overview:
        raise HTTPException(status_code=404, detail={"code": "project_not_found", "message": "Projeto nao encontrado"})
    return overview
