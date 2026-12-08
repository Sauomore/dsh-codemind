from functools import lru_cache

from pydantic import Field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    version: str = "0.3.0"
    app_name: str = "Orbit"
    database_url: str = Field(default="postgresql+psycopg://orbit:orbit@localhost:5432/orbit")
    jwt_secret: str = Field(default="change-me-in-production")
    jwt_algorithm: str = "HS256"
    access_token_minutes: int = 60
    cors_origins: list[str] = ["http://localhost:5173"]

    class Config:
        env_prefix = "ORBIT_"
        env_file = ".env"


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
