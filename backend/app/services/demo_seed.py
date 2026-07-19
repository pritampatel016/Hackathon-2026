from datetime import datetime, timedelta, timezone

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.models.organization import Organization
from app.models.user import User
from app.models.regulatory import (
    Alert,
    ComplianceTask,
    Priority,
    Publication,
    PublicationVersion,
    RegulatoryChange,
    RegulatorySource,
    Regulator,
)

DEMO_ORGANIZATION_NAME = "Demo European Bank"
DEMO_USER_EMAIL = "compliance.officer@demo-bank.local"


def ensure_demo_user(db: Session, organization_id) -> None:
    if db.scalar(select(User.id).where(User.organization_id == organization_id, User.email == DEMO_USER_EMAIL)):
        return
    db.add(
        User(
            organization_id=organization_id,
            email=DEMO_USER_EMAIL,
            display_name="Demo Compliance Officer",
            role="compliance_officer",
        )
    )
    db.commit()


def seed_demo_data() -> None:
    with SessionLocal() as db:
        existing_organization_id = db.scalar(
            select(Organization.id).where(Organization.name == DEMO_ORGANIZATION_NAME)
        )
        if existing_organization_id:
            ensure_demo_user(db, existing_organization_id)
            return

        now = datetime.now(timezone.utc)
        organization = Organization(name=DEMO_ORGANIZATION_NAME)
        db.add(organization)
        db.flush()
        db.add(
            User(
                organization_id=organization.id,
                email=DEMO_USER_EMAIL,
                display_name="Demo Compliance Officer",
                role="compliance_officer",
            )
        )

        items = [
            ("ECB", "European Central Bank", "New DORA Guideline Published (Critical)", Priority.CRITICAL, 94),
            ("EBA", "European Banking Authority", "AML Consultation Open (15 days left)", Priority.HIGH, 82),
            ("ESMA", "European Securities and Markets Authority", "MiCA Q&A Updated", Priority.LOW, 61),
            ("GDPR", "European Data Protection Board", "Cross-border transfer guidance revised", Priority.CRITICAL, 91),
            ("EC", "European Commission", "ESG reporting draft released", Priority.MEDIUM, 68),
        ]
        changes: list[RegulatoryChange] = []
        for index, (code, name, summary, priority, impact) in enumerate(items):
            regulator = Regulator(code=code, name=name)
            db.add(regulator)
            db.flush()
            source = RegulatorySource(
                regulator_id=regulator.id,
                name=f"{code} publications",
                url=f"https://example.invalid/{code.lower()}",
                source_type="seed",
            )
            db.add(source)
            db.flush()
            publication = Publication(
                organization_id=organization.id,
                regulator_id=regulator.id,
                source_id=source.id,
                title=summary,
                canonical_url=f"https://example.invalid/publications/{code.lower()}-{index + 1}",
                published_at=now - timedelta(hours=index * 3),
            )
            db.add(publication)
            db.flush()
            version = PublicationVersion(
                publication_id=publication.id,
                version_number=1,
                content_hash=f"demo-{index + 1:02d}".ljust(64, "0"),
                object_key=f"demo/{code.lower()}-{index + 1}.pdf",
                mime_type="application/pdf",
                text_status="completed",
                extracted_text=f"Development seed document for {summary}",
            )
            db.add(version)
            db.flush()
            change = RegulatoryChange(
                organization_id=organization.id,
                publication_version_id=version.id,
                summary=summary,
                priority=priority,
                impact_score=impact,
                confidence_score=min(99, impact + 3),
                rationale={"source": "development-seed", "review_required": priority in {Priority.CRITICAL, Priority.HIGH}},
                detected_at=now - timedelta(minutes=index * 23),
            )
            db.add(change)
            changes.append(change)

        db.flush()
        db.add_all(
            [
                Alert(organization_id=organization.id, regulatory_change_id=changes[0].id, recipient_department="Technology"),
                Alert(organization_id=organization.id, regulatory_change_id=changes[1].id, recipient_department="Financial Crime"),
                ComplianceTask(organization_id=organization.id, regulatory_change_id=changes[0].id, title="Review DORA ICT risk policy", department="Compliance", status="to_review", due_at=now + timedelta(days=3)),
                ComplianceTask(organization_id=organization.id, regulatory_change_id=changes[1].id, title="Assess AML consultation impact", department="Financial Crime", status="in_progress", due_at=now + timedelta(days=15)),
            ]
        )
        db.commit()


if __name__ == "__main__":
    seed_demo_data()
