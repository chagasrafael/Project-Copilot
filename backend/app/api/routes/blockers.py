from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.core.database import get_db


router = APIRouter(tags=["blockers"])


def get_project_or_404(project_id: int, db: Session) -> models.Project:
    project = db.get(models.Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail={"code": "project_not_found", "message": "Projeto nao encontrado"})
    return project


@router.get("/api/projects/{project_id}/blockers", response_model=list[schemas.BlockerRead])
def list_blockers(project_id: int, db: Session = Depends(get_db)) -> list[models.Blocker]:
    get_project_or_404(project_id, db)
    return db.scalars(select(models.Blocker).where(models.Blocker.project_id == project_id).order_by(models.Blocker.updated_at.desc())).all()


@router.post("/api/projects/{project_id}/blockers", response_model=schemas.BlockerRead)
def create_blocker(project_id: int, payload: schemas.BlockerCreate, db: Session = Depends(get_db)) -> models.Blocker:
    get_project_or_404(project_id, db)
    blocker = models.Blocker(project_id=project_id, title=payload.title, description=payload.description, status=payload.status, severity=payload.severity)
    db.add(blocker)
    db.commit()
    db.refresh(blocker)
    return blocker


@router.put("/api/blockers/{blocker_id}", response_model=schemas.BlockerRead)
def update_blocker(blocker_id: int, payload: schemas.BlockerUpdate, db: Session = Depends(get_db)) -> models.Blocker:
    blocker = db.get(models.Blocker, blocker_id)
    if not blocker:
        raise HTTPException(status_code=404, detail={"code": "blocker_not_found", "message": "Bloqueio nao encontrado"})
    blocker.title = payload.title
    blocker.description = payload.description
    blocker.status = payload.status
    blocker.severity = payload.severity
    db.commit()
    db.refresh(blocker)
    return blocker
