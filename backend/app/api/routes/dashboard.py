from collections import defaultdict
from datetime import datetime
from uuid import UUID

from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel, ConfigDict
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import CurrentUser, get_current_user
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
    summary: str
    regulator: str
    priority: Priority | None
    impact_score: int | None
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


class ChangeItem(BaseModel):
    id: UUID
    regulator: str
    title: str
    summary: str
    priority: Priority
    review_status: str
    impact_score: int
    confidence_score: int
    departments: list[str]
    due_at: datetime | None
    source_url: str
    published_at: datetime | None
    actions: list[str]


class DashboardKpis(BaseModel):
    new_regulations: int
    critical_changes: int
    pending_alerts: int
    open_tasks: int
    departments_impacted: int
    average_ai_confidence: int


@router.get("/regulatory-pulse", response_model=list[PulseItem])
def regulatory_pulse(
    current_user: CurrentUser = Depends(get_current_user), db: Session = Depends(get_db)
) -> list[PulseItem]:
    organization_id = current_user.organization_id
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


@router.get("/kpis", response_model=DashboardKpis)
def kpis(
    current_user: CurrentUser = Depends(get_current_user), db: Session = Depends(get_db)
) -> DashboardKpis:
    organization_id = current_user.organization_id
    changes = select(RegulatoryChange).where(RegulatoryChange.organization_id == organization_id).subquery()
    departments_impacted = db.scalar(
        select(func.count(func.distinct(Alert.recipient_department))).where(Alert.organization_id == organization_id)
    ) or 0
    average_ai_confidence = db.scalar(
        select(func.avg(RegulatoryChange.confidence_score)).where(RegulatoryChange.organization_id == organization_id)
    ) or 0
    return DashboardKpis(
        new_regulations=db.scalar(select(func.count()).select_from(changes)) or 0,
        critical_changes=db.scalar(select(func.count()).select_from(changes).where(changes.c.priority == Priority.CRITICAL)) or 0,
        pending_alerts=db.scalar(select(func.count()).select_from(Alert).where(Alert.organization_id == organization_id, Alert.status == "new")) or 0,
        open_tasks=db.scalar(select(func.count()).select_from(ComplianceTask).where(ComplianceTask.organization_id == organization_id, ComplianceTask.status != "completed")) or 0,
        departments_impacted=departments_impacted,
        average_ai_confidence=round(float(average_ai_confidence)),
    )


@router.get("/publications", response_model=list[PublicationItem])
def publications(
    limit: int = Query(default=20, ge=1, le=100),
    current_user: CurrentUser = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> list[PublicationItem]:
    organization_id = current_user.organization_id
    from app.models.regulatory import PublicationVersion

    results = db.execute(
        select(Publication, Regulator.code, RegulatoryChange)
        .join(Regulator, Publication.regulator_id == Regulator.id)
        .join(PublicationVersion, PublicationVersion.publication_id == Publication.id)
        .outerjoin(RegulatoryChange, RegulatoryChange.publication_version_id == PublicationVersion.id)
        .where(Publication.organization_id == organization_id)
        .order_by(Publication.published_at.desc())
        .limit(limit)
    ).all()
    return [
        PublicationItem(
            id=publication.id,
            title=publication.title,
            summary=change.summary if change else "Awaiting change analysis.",
            regulator=code,
            priority=change.priority if change else None,
            impact_score=change.impact_score if change else None,
            published_at=publication.published_at,
        )
        for publication, code, change in results
    ]


@router.get("/alerts", response_model=list[AlertItem])
def alerts(
    current_user: CurrentUser = Depends(get_current_user), db: Session = Depends(get_db)
) -> list[AlertItem]:
    organization_id = current_user.organization_id
    results = db.execute(
        select(Alert, RegulatoryChange)
        .join(RegulatoryChange, Alert.regulatory_change_id == RegulatoryChange.id)
        .where(Alert.organization_id == organization_id)
        .order_by(RegulatoryChange.detected_at.desc())
    ).all()
    return [AlertItem(id=alert.id, summary=change.summary, priority=change.priority, department=alert.recipient_department, status=alert.status) for alert, change in results]


@router.get("/tasks", response_model=list[TaskItem])
def tasks(
    current_user: CurrentUser = Depends(get_current_user), db: Session = Depends(get_db)
) -> list[ComplianceTask]:
    organization_id = current_user.organization_id
    return list(db.scalars(select(ComplianceTask).where(ComplianceTask.organization_id == organization_id).order_by(ComplianceTask.due_at)).all())


@router.get("/changes", response_model=list[ChangeItem])
def changes(
    current_user: CurrentUser = Depends(get_current_user), db: Session = Depends(get_db)
) -> list[ChangeItem]:
    """Return the database-backed change details used by the dashboard drill-downs."""
    organization_id = current_user.organization_id
    from app.models.regulatory import PublicationVersion

    results = db.execute(
        select(RegulatoryChange, Publication, Regulator)
        .join(PublicationVersion, RegulatoryChange.publication_version_id == PublicationVersion.id)
        .join(Publication, PublicationVersion.publication_id == Publication.id)
        .join(Regulator, Publication.regulator_id == Regulator.id)
        .where(RegulatoryChange.organization_id == organization_id)
        .order_by(RegulatoryChange.detected_at.desc())
    ).all()
    change_ids = [change.id for change, _, _ in results]
    departments: dict[UUID, set[str]] = defaultdict(set)
    actions: dict[UUID, list[str]] = defaultdict(list)
    due_dates: dict[UUID, datetime | None] = {}
    if change_ids:
        for change_id, department in db.execute(
            select(Alert.regulatory_change_id, Alert.recipient_department).where(
                Alert.organization_id == organization_id, Alert.regulatory_change_id.in_(change_ids)
            )
        ):
            departments[change_id].add(department)
        for task in db.scalars(
            select(ComplianceTask).where(
                ComplianceTask.organization_id == organization_id,
                ComplianceTask.regulatory_change_id.in_(change_ids),
            )
        ):
            if task.regulatory_change_id is not None:
                departments[task.regulatory_change_id].add(task.department)
                actions[task.regulatory_change_id].append(task.title)
                if task.due_at and (
                    task.regulatory_change_id not in due_dates or task.due_at < due_dates[task.regulatory_change_id]
                ):
                    due_dates[task.regulatory_change_id] = task.due_at

    return [
        ChangeItem(
            id=change.id,
            regulator=regulator.code,
            title=publication.title,
            summary=change.summary,
            priority=change.priority,
            review_status=change.review_status,
            impact_score=change.impact_score,
            confidence_score=change.confidence_score,
            departments=sorted(departments[change.id]),
            due_at=due_dates.get(change.id),
            source_url=publication.canonical_url,
            published_at=publication.published_at,
            actions=actions[change.id],
        )
        for change, publication, regulator in results
    ]
