from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import schemas, services
from app.core.database import get_db


router = APIRouter(prefix="/api/teams-todos", tags=["teams-todos"])


@router.post("", response_model=schemas.TeamsTodoResponse)
def generate_teams_todos(payload: schemas.TeamsTodoRequest, db: Session = Depends(get_db)) -> schemas.TeamsTodoResponse:
    return schemas.TeamsTodoResponse(text=services.build_teams_todo_text(db, payload.project_ids))
