from __future__ import annotations

from fastapi import APIRouter, Body, Depends, HTTPException
from sqlalchemy.orm import Session

from app import schemas, services
from app.core.database import get_db


router = APIRouter(prefix="/api/reports", tags=["reports"])


@router.get("/projects/{project_id}", response_model=schemas.ReportItem)
def get_project_report(project_id: int, db: Session = Depends(get_db)) -> schemas.ReportItem:
    overview = services.project_overview(db, project_id)
    if not overview:
        raise HTTPException(status_code=404, detail={"code": "project_not_found", "message": "Projeto nao encontrado"})
    project = services.get_project(db, project_id)
    assert project is not None
    return services.build_report_item(project)


@router.post("/portfolio", response_model=schemas.ReportBundle)
def get_portfolio_report(projectIds: list[int] = Body(embed=True), db: Session = Depends(get_db)) -> schemas.ReportBundle:
    return services.get_report_bundle(db, projectIds)
