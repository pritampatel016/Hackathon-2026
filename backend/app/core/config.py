from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Regulatory Pulse API"
    environment: str = "development"
    api_v1_prefix: str = "/api/v1"
    database_url: str = "postgresql+psycopg://regulatory:regulatory@db:5432/regulatory_pulse"
    cors_origins: str = "http://localhost:3000"
    jwt_secret_key: str = "change-me-before-production"
    jwt_algorithm: str = "HS256"
    jwt_issuer: str = "regulatory-pulse"
    jwt_audience: str = "regulatory-pulse-api"
    enable_development_auth: bool = True
    development_demo_password: str = "RegPulse!2026"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def allowed_origins(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
