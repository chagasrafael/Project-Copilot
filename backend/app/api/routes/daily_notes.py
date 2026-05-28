from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.core.database import get_db


router = APIRouter(tags=["daily-notes"])


def get_project_or_404(project_id: int, db: Session) -> models.Project:
    project = db.get(models.Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail={"code": "project_not_found", "message": "Projeto nao encontrado"})
    return project


@router.get("/api/projects/{project_id}/daily-notes", response_model=list[schemas.DailyNoteRead])
def list_daily_notes(project_id: int, db: Session = Depends(get_db)) -> list[models.DailyNote]:
    get_project_or_404(project_id, db)
    return db.scalars(select(models.DailyNote).where(models.DailyNote.project_id == project_id).order_by(models.DailyNote.note_date.desc(), models.DailyNote.updated_at.desc())).all()


@router.post("/api/projects/{project_id}/daily-notes", response_model=schemas.DailyNoteRead)
def create_daily_note(project_id: int, payload: schemas.DailyNoteCreate, db: Session = Depends(get_db)) -> models.DailyNote:
    get_project_or_404(project_id, db)
    note = models.DailyNote(project_id=project_id, note_date=payload.note_date, content=payload.content)
    db.add(note)
    db.commit()
    db.refresh(note)
    return note
