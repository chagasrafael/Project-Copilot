from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import schemas, services
from app.core.database import get_db


router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/overview", response_model=schemas.DashboardOverview)
def get_dashboard_overview(db: Session = Depends(get_db)) -> schemas.DashboardOverview:
    return services.dashboard_overview(db)
