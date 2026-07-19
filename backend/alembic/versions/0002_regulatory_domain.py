"""Create regulatory monitoring workflow tables.

Revision ID: 0002_regulatory_domain
Revises: 0001_foundation
"""

from alembic import op
import sqlalchemy as sa

revision = "0002_regulatory_domain"
down_revision = "0001_foundation"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table("regulators", sa.Column("id", sa.Uuid(), primary_key=True), sa.Column("code", sa.String(32), nullable=False, unique=True), sa.Column("name", sa.String(255), nullable=False), sa.Column("jurisdiction", sa.String(100), nullable=False), sa.Column("is_active", sa.Boolean(), nullable=False), sa.Column("created_at", sa.DateTime(timezone=True), nullable=False))
    op.create_table("regulatory_sources", sa.Column("id", sa.Uuid(), primary_key=True), sa.Column("regulator_id", sa.Uuid(), sa.ForeignKey("regulators.id", ondelete="CASCADE"), nullable=False), sa.Column("name", sa.String(255), nullable=False), sa.Column("url", sa.String(2048), nullable=False), sa.Column("source_type", sa.String(32), nullable=False), sa.Column("is_active", sa.Boolean(), nullable=False), sa.Column("last_collected_at", sa.DateTime(timezone=True)))
    op.create_table("publications", sa.Column("id", sa.Uuid(), primary_key=True), sa.Column("organization_id", sa.Uuid(), sa.ForeignKey("organizations.id", ondelete="CASCADE"), nullable=False), sa.Column("regulator_id", sa.Uuid(), sa.ForeignKey("regulators.id"), nullable=False), sa.Column("source_id", sa.Uuid(), sa.ForeignKey("regulatory_sources.id"), nullable=False), sa.Column("external_id", sa.String(255)), sa.Column("title", sa.String(1000), nullable=False), sa.Column("canonical_url", sa.String(2048), nullable=False), sa.Column("published_at", sa.DateTime(timezone=True)), sa.Column("created_at", sa.DateTime(timezone=True), nullable=False))
    op.create_table("publication_versions", sa.Column("id", sa.Uuid(), primary_key=True), sa.Column("publication_id", sa.Uuid(), sa.ForeignKey("publications.id", ondelete="CASCADE"), nullable=False), sa.Column("version_number", sa.Integer(), nullable=False), sa.Column("content_hash", sa.String(64), nullable=False), sa.Column("object_key", sa.String(1024), nullable=False), sa.Column("mime_type", sa.String(100)), sa.Column("text_status", sa.String(32), nullable=False), sa.Column("extracted_text", sa.Text()), sa.Column("collected_at", sa.DateTime(timezone=True), nullable=False), sa.UniqueConstraint("publication_id", "version_number", name="uq_publication_versions_number"), sa.UniqueConstraint("publication_id", "content_hash", name="uq_publication_versions_hash"))
    op.create_table("regulatory_changes", sa.Column("id", sa.Uuid(), primary_key=True), sa.Column("organization_id", sa.Uuid(), sa.ForeignKey("organizations.id", ondelete="CASCADE"), nullable=False), sa.Column("publication_version_id", sa.Uuid(), sa.ForeignKey("publication_versions.id", ondelete="CASCADE"), nullable=False), sa.Column("summary", sa.Text(), nullable=False), sa.Column("priority", sa.String(16), nullable=False), sa.Column("review_status", sa.String(32), nullable=False), sa.Column("impact_score", sa.Integer(), nullable=False), sa.Column("confidence_score", sa.Integer(), nullable=False), sa.Column("rationale", sa.JSON(), nullable=False), sa.Column("detected_at", sa.DateTime(timezone=True), nullable=False))
    op.create_table("alerts", sa.Column("id", sa.Uuid(), primary_key=True), sa.Column("organization_id", sa.Uuid(), sa.ForeignKey("organizations.id", ondelete="CASCADE"), nullable=False), sa.Column("regulatory_change_id", sa.Uuid(), sa.ForeignKey("regulatory_changes.id", ondelete="CASCADE"), nullable=False), sa.Column("recipient_department", sa.String(255), nullable=False), sa.Column("status", sa.String(32), nullable=False), sa.Column("sent_at", sa.DateTime(timezone=True)), sa.Column("acknowledged_at", sa.DateTime(timezone=True)))
    op.create_table("compliance_tasks", sa.Column("id", sa.Uuid(), primary_key=True), sa.Column("organization_id", sa.Uuid(), sa.ForeignKey("organizations.id", ondelete="CASCADE"), nullable=False), sa.Column("regulatory_change_id", sa.Uuid(), sa.ForeignKey("regulatory_changes.id")), sa.Column("title", sa.String(500), nullable=False), sa.Column("department", sa.String(255), nullable=False), sa.Column("assignee_id", sa.Uuid(), sa.ForeignKey("users.id")), sa.Column("status", sa.String(32), nullable=False), sa.Column("due_at", sa.DateTime(timezone=True)), sa.Column("created_at", sa.DateTime(timezone=True), nullable=False))
    op.create_index("ix_changes_org_detected", "regulatory_changes", ["organization_id", "detected_at"])
    op.create_index("ix_alerts_org_status", "alerts", ["organization_id", "status"])


def downgrade() -> None:
    op.drop_index("ix_alerts_org_status", table_name="alerts")
    op.drop_index("ix_changes_org_detected", table_name="regulatory_changes")
    op.drop_table("compliance_tasks")
    op.drop_table("alerts")
    op.drop_table("regulatory_changes")
    op.drop_table("publication_versions")
    op.drop_table("publications")
    op.drop_table("regulatory_sources")
    op.drop_table("regulators")
