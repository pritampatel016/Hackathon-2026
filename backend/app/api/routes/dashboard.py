from datetime import datetime
from uuid import UUID

from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel, ConfigDict
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.organization import Organization
from app.models.regulatory import Alert, ComplianceTask, Priority, Publication, RegulatoryChange, Regulator

router = APIRouter()


class PulseItem(BaseModel):
    id: UUID
    regulator: str
    update: str
    priority: Priority
    detected_at: datetime


class PublicationItem(BaseModel):
    id: UUID
    title: str
    regulator: str
    priority: Priority
    impact_score: int
    published_at: datetime | None


class AlertItem(BaseModel):
    id: UUID
    summary: str
    priority: Priority
    department: str
    status: str


class TaskItem(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    title: str
    department: str
    status: str
    due_at: datetime | None


def demo_organization_id(db: Session) -> UUID:
    return db.scalar(select(Organization.id).where(Organization.name == "Demo European Bank"))


@router.get("/regulatory-pulse", response_model=list[PulseItem])
def regulatory_pulse(db: Session = Depends(get_db)) -> list[PulseItem]:
    organization_id = demo_organization_id(db)
    from app.models.regulatory import PublicationVersion

    results = db.execute(
        select(RegulatoryChange, Regulator.code)
        .join(PublicationVersion, RegulatoryChange.publication_version_id == PublicationVersion.id)
        .join(Publication, PublicationVersion.publication_id == Publication.id)
        .join(Regulator, Publication.regulator_id == Regulator.id)
        .where(RegulatoryChange.organization_id == organization_id)
        .order_by(RegulatoryChange.detected_at.desc())
    ).all()
    return [PulseItem(id=change.id, regulator=code, update=change.summary, priority=change.priority, detected_at=change.detected_at) for change, code in results]


@router.get("/kpis")
def kpis(db: Session = Depends(get_db)) -> dict[str, int]:
    organization_id = demo_organization_id(db)
    changes = select(RegulatoryChange).where(RegulatoryChange.organization_id == organization_id).subquery()
    return {
        "new_regulations": db.scalar(select(func.count()).select_from(changes)) or 0,
        "critical_changes": db.scalar(select(func.count()).select_from(changes).where(changes.c.priority == Priority.CRITICAL)) or 0,
        "pending_alerts": db.scalar(select(func.count()).select_from(Alert).where(Alert.organization_id == organization_id, Alert.status == "new")) or 0,
        "open_tasks": db.scalar(select(func.count()).select_from(ComplianceTask).where(ComplianceTask.organization_id == organization_id, ComplianceTask.status != "completed")) or 0,
    }


@router.get("/publications", response_model=list[PublicationItem])
def publications(limit: int = Query(default=20, ge=1, le=100), db: Session = Depends(get_db)) -> list[PublicationItem]:
    organization_id = demo_organization_id(db)
    from app.models.regulatory import PublicationVersion

    results = db.execute(
        select(Publication, Regulator.code, RegulatoryChange)
        .join(Regulator, Publication.regulator_id == Regulator.id)
        .join(PublicationVersion, PublicationVersion.publication_id == Publication.id)
        .join(RegulatoryChange, RegulatoryChange.publication_version_id == PublicationVersion.id)
        .where(Publication.organization_id == organization_id)
        .order_by(Publication.published_at.desc())
        .limit(limit)
    ).all()
    return [PublicationItem(id=publication.id, title=publication.title, regulator=code, priority=change.priority, impact_score=change.impact_score, published_at=publication.published_at) for publication, code, change in results]


@router.get("/alerts", response_model=list[AlertItem])
def alerts(db: Session = Depends(get_db)) -> list[AlertItem]:
    organization_id = demo_organization_id(db)
    results = db.execute(
        select(Alert, RegulatoryChange)
        .join(RegulatoryChange, Alert.regulatory_change_id == RegulatoryChange.id)
        .where(Alert.organization_id == organization_id)
        .order_by(RegulatoryChange.detected_at.desc())
    ).all()
    return [AlertItem(id=alert.id, summary=change.summary, priority=change.priority, department=alert.recipient_department, status=alert.status) for alert, change in results]


@router.get("/tasks", response_model=list[TaskItem])
def tasks(db: Session = Depends(get_db)) -> list[ComplianceTask]:
    organization_id = demo_organization_id(db)
    return list(db.scalars(select(ComplianceTask).where(ComplianceTask.organization_id == organization_id).order_by(ComplianceTask.due_at)).all())
