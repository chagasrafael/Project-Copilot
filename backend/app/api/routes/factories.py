from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app import models, schemas
from app.core.database import get_db


router = APIRouter(prefix="/api/factories", tags=["factories"])


@router.get("", response_model=list[schemas.FactoryRead])
def list_factories(db: Session = Depends(get_db)) -> list[models.Factory]:
    return db.scalars(select(models.Factory).order_by(models.Factory.name)).all()


@router.post("", response_model=schemas.FactoryRead)
def create_factory(payload: schemas.FactoryCreate, db: Session = Depends(get_db)) -> models.Factory:
    factory = models.Factory(name=payload.name, business_area=payload.business_area, description=payload.description)
    db.add(factory)
    db.commit()
    db.refresh(factory)
    return factory


@router.put("/{factory_id}", response_model=schemas.FactoryRead)
def update_factory(factory_id: int, payload: schemas.FactoryUpdate, db: Session = Depends(get_db)) -> models.Factory:
    factory = db.get(models.Factory, factory_id)
    if not factory:
        raise HTTPException(status_code=404, detail={"code": "factory_not_found", "message": "Fabrica nao encontrada"})
    factory.name = payload.name
    factory.business_area = payload.business_area
    factory.description = payload.description
    db.commit()
    db.refresh(factory)
    return factory
