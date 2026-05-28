from __future__ import annotations

from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


def to_camel(value: str) -> str:
    parts = value.split("_")
    return parts[0] + "".join(word.capitalize() for word in parts[1:])


class CamelModel(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True, alias_generator=to_camel)


class FactoryBase(CamelModel):
    name: str
    business_area: str | None = None
    description: str | None = None


class FactoryCreate(FactoryBase):
    pass


class FactoryUpdate(FactoryBase):
    pass


class FactoryRead(FactoryBase):
    id: int
    created_at: datetime
    updated_at: datetime


class ProjectBase(CamelModel):
    factory_id: int
    name: str
    sponsor: str | None = None
    internal_client: str | None = None
    team: str | None = None
    project_type: str = "RPA"
    priority: str = "Media"
    status: str = "Planejado"
    macro_deadline: date | None = None
    general_notes: str | None = None


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(ProjectBase):
    archived: bool = False


class ProjectRead(ProjectBase):
    id: int
    archived: bool
    created_at: datetime
    updated_at: datetime
    health: str | None = None
    is_stale: bool = False
    next_milestone_date: date | None = None
    next_milestone_name: str | None = None
    factory_name: str | None = None


class TaskBase(CamelModel):
    title: str
    description: str | None = None
    responsible: str | None = None
    target_date: date | None = None
    status: str = "Pendente"
    priority: str = "Media"


class TaskCreate(TaskBase):
    pass


class TaskUpdate(TaskBase):
    pass


class TaskRead(TaskBase):
    id: int
    project_id: int
    completed_at: datetime | None = None
    created_at: datetime
    updated_at: datetime


class MilestoneBase(CamelModel):
    name: str
    due_date: date | None = None
    status: str = "Planejado"


class MilestoneCreate(MilestoneBase):
    pass


class MilestoneUpdate(MilestoneBase):
    pass


class MilestoneRead(MilestoneBase):
    id: int
    project_id: int
    created_at: datetime
    updated_at: datetime


class RiskBase(CamelModel):
    title: str
    description: str | None = None
    status: str = "Ativo"
    impact: str | None = None


class RiskCreate(RiskBase):
    pass


class RiskUpdate(RiskBase):
    pass


class RiskRead(RiskBase):
    id: int
    project_id: int
    created_at: datetime
    updated_at: datetime


class BlockerBase(CamelModel):
    title: str
    description: str | None = None
    status: str = "Ativo"
    severity: str | None = None


class BlockerCreate(BlockerBase):
    pass


class BlockerUpdate(BlockerBase):
    pass


class BlockerRead(BlockerBase):
    id: int
    project_id: int
    created_at: datetime
    updated_at: datetime


class DailyNoteBase(CamelModel):
    note_date: date
    content: str = Field(min_length=1)


class DailyNoteCreate(DailyNoteBase):
    pass


class DailyNoteRead(DailyNoteBase):
    id: int
    project_id: int
    created_at: datetime
    updated_at: datetime


class ProjectOverview(CamelModel):
    project: ProjectRead
    tasks: list[TaskRead]
    milestones: list[MilestoneRead]
    risks: list[RiskRead]
    blockers: list[BlockerRead]
    daily_notes: list[DailyNoteRead]
    recent_activities: list[str]


class DashboardOverview(CamelModel):
    pending_tasks: list[TaskRead]
    active_risks: list[RiskRead]
    portfolio: list[ProjectRead]


class ReportItem(CamelModel):
    project_id: int
    project_name: str
    factory_name: str | None = None
    status: str
    health: str
    latest_activities: list[str]
    risks: list[str]
    blockers: list[str]
    next_milestone_name: str | None = None
    next_milestone_date: date | None = None
    general_notes: str | None = None


class ReportBundle(CamelModel):
    reports: list[ReportItem]


class TeamsTodoRequest(CamelModel):
    project_ids: list[int] = Field(default_factory=list)


class TeamsTodoResponse(CamelModel):
    text: str
