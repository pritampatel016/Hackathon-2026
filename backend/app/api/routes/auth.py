from datetime import datetime, timedelta, timezone
from secrets import compare_digest

import jwt
from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.database import SessionLocal
from app.models.organization import Organization
from app.models.user import User
from app.services.demo_seed import DEMO_ORGANIZATION_NAME, DEMO_USER_EMAIL

router = APIRouter()


class DevelopmentLoginRequest(BaseModel):
    email: str
    password: str


class DevelopmentLoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    display_name: str
    role: str


@router.post("/development-login", response_model=DevelopmentLoginResponse)
def development_login(request: DevelopmentLoginRequest) -> DevelopmentLoginResponse:
    """Authenticate the seeded local user and issue a development-only token.

    This endpoint is disabled by default and must never be enabled in production.
    """
    settings = get_settings()
    if not settings.enable_development_auth or settings.environment != "development":
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found")
    with SessionLocal() as db:
        user = db.scalar(
            select(User)
            .join(Organization, User.organization_id == Organization.id)
            .where(
                Organization.name == DEMO_ORGANIZATION_NAME,
                User.email == request.email.strip().lower(),
            )
        )
        if user is None or not compare_digest(request.password, settings.development_demo_password):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
        now = datetime.now(timezone.utc)
        token = jwt.encode(
            {
                "sub": str(user.id),
                "organization_id": str(user.organization_id),
                "role": user.role,
                "iss": settings.jwt_issuer,
                "aud": settings.jwt_audience,
                "iat": now,
                "exp": now + timedelta(hours=8),
            },
            settings.jwt_secret_key,
            algorithm=settings.jwt_algorithm,
        )
    return DevelopmentLoginResponse(
        access_token=token,
        display_name=user.display_name,
        role=str(user.role),
    )
