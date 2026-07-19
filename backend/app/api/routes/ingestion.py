from datetime import datetime, timezone
from hashlib import sha256
from uuid import UUID

from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import CurrentUser, UserRole, require_roles
from app.models.audit_event import AuditEvent
from app.models.regulatory import Publication, PublicationVersion, RegulatorySource, Regulator

router = APIRouter()


class RegisterPublicationRequest(BaseModel):
    regulator_code: str = Field(min_length=2, max_length=32)
    regulator_name: str = Field(min_length=2, max_length=255)
    source_name: str = Field(min_length=2, max_length=255)
    source_url: str = Field(min_length=8, max_length=2048)
    title: str = Field(min_length=2, max_length=1000)
    canonical_url: str = Field(min_length=8, max_length=2048)
    content: str = Field(min_length=1)
    mime_type: str = Field(default="text/plain", max_length=100)
    published_at: datetime | None = None


class RegisterPublicationResponse(BaseModel):
    publication_id: UUID
    publication_version_id: UUID
    version_number: int
    created: bool


@router.post("/publications", response_model=RegisterPublicationResponse, status_code=status.HTTP_201_CREATED)
def register_publication(
    request: RegisterPublicationRequest,
    current_user: CurrentUser = Depends(
        require_roles(UserRole.ADMIN, UserRole.COMPLIANCE_OFFICER, UserRole.ANALYST)
    ),
    db: Session = Depends(get_db),
) -> RegisterPublicationResponse:
    """Register extracted text from a collection agent or manual analyst upload.

    Binary-object storage and OCR are intentionally separate pipeline stages; this endpoint
    gives the first processing stage an idempotent, auditable database contract today.
    """
    code = request.regulator_code.upper()
    regulator = db.scalar(select(Regulator).where(Regulator.code == code))
    if regulator is None:
        regulator = Regulator(code=code, name=request.regulator_name)
        db.add(regulator)
        db.flush()

    source = db.scalar(
        select(RegulatorySource).where(
            RegulatorySource.regulator_id == regulator.id, RegulatorySource.url == request.source_url
        )
    )
    if source is None:
        source = RegulatorySource(
            regulator_id=regulator.id,
            name=request.source_name,
            url=request.source_url,
            source_type="api",
            last_collected_at=datetime.now(timezone.utc),
        )
        db.add(source)
        db.flush()

    content_hash = sha256(request.content.encode()).hexdigest()
    publication = db.scalar(
        select(Publication).where(
            Publication.organization_id == current_user.organization_id,
            Publication.canonical_url == request.canonical_url,
        )
    )
    if publication is None:
        publication = Publication(
            organization_id=current_user.organization_id,
            regulator_id=regulator.id,
            source_id=source.id,
            title=request.title,
            canonical_url=request.canonical_url,
            published_at=request.published_at,
        )
        db.add(publication)
        db.flush()

    existing_version = db.scalar(
        select(PublicationVersion).where(
            PublicationVersion.publication_id == publication.id,
            PublicationVersion.content_hash == content_hash,
        )
    )
    if existing_version is not None:
        return RegisterPublicationResponse(
            publication_id=publication.id,
            publication_version_id=existing_version.id,
            version_number=existing_version.version_number,
            created=False,
        )

    version_number = (
        db.scalar(
            select(PublicationVersion.version_number)
            .where(PublicationVersion.publication_id == publication.id)
            .order_by(PublicationVersion.version_number.desc())
            .limit(1)
        )
        or 0
    ) + 1
    version = PublicationVersion(
        publication_id=publication.id,
        version_number=version_number,
        content_hash=content_hash,
        object_key=f"inline/{publication.id}/{content_hash}.txt",
        mime_type=request.mime_type,
        text_status="completed",
        extracted_text=request.content,
    )
    db.add(version)
    db.flush()
    db.add(
        AuditEvent(
            organization_id=current_user.organization_id,
            actor_id=current_user.user_id,
            event_type="publication.registered",
            entity_type="publication_version",
            entity_id=version.id,
            payload={
                "publication_id": str(publication.id),
                "version_number": version_number,
                "content_hash": content_hash,
                "source_url": request.source_url,
            },
        )
    )
    db.commit()
    return RegisterPublicationResponse(
        publication_id=publication.id,
        publication_version_id=version.id,
        version_number=version_number,
        created=True,
    )
