from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.core.database import get_db


router = APIRouter(tags=["risks"])


def get_project_or_404(project_id: int, db: Session) -> models.Project:
    project = db.get(models.Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail={"code": "project_not_found", "message": "Projeto nao encontrado"})
    return project


@router.get("/api/projects/{project_id}/risks", response_model=list[schemas.RiskRead])
def list_risks(project_id: int, db: Session = Depends(get_db)) -> list[models.Risk]:
    get_project_or_404(project_id, db)
    return db.scalars(select(models.Risk).where(models.Risk.project_id == project_id).order_by(models.Risk.updated_at.desc())).all()


@router.post("/api/projects/{project_id}/risks", response_model=schemas.RiskRead)
def create_risk(project_id: int, payload: schemas.RiskCreate, db: Session = Depends(get_db)) -> models.Risk:
    get_project_or_404(project_id, db)
    risk = models.Risk(project_id=project_id, title=payload.title, description=payload.description, status=payload.status, impact=payload.impact)
    db.add(risk)
    db.commit()
    db.refresh(risk)
    return risk


@router.put("/api/risks/{risk_id}", response_model=schemas.RiskRead)
def update_risk(risk_id: int, payload: schemas.RiskUpdate, db: Session = Depends(get_db)) -> models.Risk:
    risk = db.get(models.Risk, risk_id)
    if not risk:
        raise HTTPException(status_code=404, detail={"code": "risk_not_found", "message": "Risco nao encontrado"})
    risk.title = payload.title
    risk.description = payload.description
    risk.status = payload.status
    risk.impact = payload.impact
    db.commit()
    db.refresh(risk)
    return risk
