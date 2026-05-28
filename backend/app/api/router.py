from __future__ import annotations

from fastapi import APIRouter

from app.api.routes import blockers, daily_notes, dashboard, factories, milestones, projects, reports, risks, tasks, teams_todos


api_router = APIRouter()
api_router.include_router(factories.router)
api_router.include_router(projects.router)
api_router.include_router(tasks.router)
api_router.include_router(milestones.router)
api_router.include_router(risks.router)
api_router.include_router(blockers.router)
api_router.include_router(daily_notes.router)
api_router.include_router(dashboard.router)
api_router.include_router(reports.router)
api_router.include_router(teams_todos.router)
