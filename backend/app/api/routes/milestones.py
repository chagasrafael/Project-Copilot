from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.core.database import get_db


router = APIRouter(tags=["milestones"])


def get_project_or_404(project_id: int, db: Session) -> models.Project:
    project = db.get(models.Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail={"code": "project_not_found", "message": "Projeto nao encontrado"})
    return project


@router.get("/api/projects/{project_id}/milestones", response_model=list[schemas.MilestoneRead])
def list_milestones(project_id: int, db: Session = Depends(get_db)) -> list[models.Milestone]:
    get_project_or_404(project_id, db)
    return db.scalars(select(models.Milestone).where(models.Milestone.project_id == project_id).order_by(models.Milestone.due_date)).all()


@router.post("/api/projects/{project_id}/milestones", response_model=schemas.MilestoneRead)
def create_milestone(project_id: int, payload: schemas.MilestoneCreate, db: Session = Depends(get_db)) -> models.Milestone:
    get_project_or_404(project_id, db)
    milestone = models.Milestone(project_id=project_id, name=payload.name, due_date=payload.due_date, status=payload.status)
    db.add(milestone)
    db.commit()
    db.refresh(milestone)
    return milestone


@router.put("/api/milestones/{milestone_id}", response_model=schemas.MilestoneRead)
def update_milestone(milestone_id: int, payload: schemas.MilestoneUpdate, db: Session = Depends(get_db)) -> models.Milestone:
    milestone = db.get(models.Milestone, milestone_id)
    if not milestone:
        raise HTTPException(status_code=404, detail={"code": "milestone_not_found", "message": "Marco nao encontrado"})
    milestone.name = payload.name
    milestone.due_date = payload.due_date
    milestone.status = payload.status
    db.commit()
    db.refresh(milestone)
    return milestone
