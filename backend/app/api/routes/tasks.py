from __future__ import annotations

from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.core.database import get_db


router = APIRouter(tags=["tasks"])


def get_project_or_404(project_id: int, db: Session) -> models.Project:
    project = db.get(models.Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail={"code": "project_not_found", "message": "Projeto nao encontrado"})
    return project


@router.get("/api/projects/{project_id}/tasks", response_model=list[schemas.TaskRead])
def list_tasks(project_id: int, db: Session = Depends(get_db)) -> list[models.Task]:
    get_project_or_404(project_id, db)
    return db.scalars(select(models.Task).where(models.Task.project_id == project_id).order_by(models.Task.created_at.desc())).all()


@router.post("/api/projects/{project_id}/tasks", response_model=schemas.TaskRead)
def create_task(project_id: int, payload: schemas.TaskCreate, db: Session = Depends(get_db)) -> models.Task:
    get_project_or_404(project_id, db)
    task = models.Task(
        project_id=project_id,
        title=payload.title,
        description=payload.description,
        responsible=payload.responsible,
        target_date=payload.target_date,
        status=payload.status,
        priority=payload.priority,
        completed_at=datetime.utcnow() if payload.status == "Concluida" else None,
    )
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


@router.put("/api/tasks/{task_id}", response_model=schemas.TaskRead)
def update_task(task_id: int, payload: schemas.TaskUpdate, db: Session = Depends(get_db)) -> models.Task:
    task = db.get(models.Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail={"code": "task_not_found", "message": "Tarefa nao encontrada"})
    task.title = payload.title
    task.description = payload.description
    task.responsible = payload.responsible
    task.target_date = payload.target_date
    task.priority = payload.priority
    task.status = payload.status
    task.completed_at = datetime.utcnow() if payload.status == "Concluida" else None
    db.commit()
    db.refresh(task)
    return task
