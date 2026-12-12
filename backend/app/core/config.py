"""
NEXUS AI - Central Application Configuration.

Manages environment variables, application settings,
AI model credentials and infrastructure configuration.

Developed by Niranjan Babu.
"""

from functools import lru_cache
from pathlib import Path

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

# Locate the project root directory
BASE_DIR = Path(__file__).resolve().parents[3]


class Settings(BaseSettings):
    """Central configuration for NEXUS AI."""

    # Application settings
    app_name: str = "NEXUS AI"
    app_version: str = "0.1.0"
    app_env: str = "development"
    debug: bool = True

    # Server settings
    host: str = "127.0.0.1"
    port: int = Field(default=8000, ge=1, le=65535)

    # OpenAI configuration
    openai_api_key: SecretStr = SecretStr("")
    openai_model: str = ""

    # Anthropic configuration
    anthropic_api_key: SecretStr = SecretStr("")
    anthropic_model: str = ""

    # Google Gemini configuration
    google_api_key: SecretStr = SecretStr("")
    google_model: str = ""

    # Databricks configuration
    databricks_host: str = ""
    databricks_token: SecretStr = SecretStr("")
    databricks_warehouse_id: str = ""

    # Database configuration
    database_url: SecretStr = SecretStr("")
    redis_url: SecretStr = SecretStr("")

    # Vector database configuration
    qdrant_url: str = ""
    qdrant_api_key: SecretStr = SecretStr("")

    # Agent execution settings
    max_agent_retries: int = Field(default=3, ge=0)
    max_agent_iterations: int = Field(default=10, ge=1)
    agent_timeout_seconds: int = Field(default=120, ge=1)

    # Security settings
    secret_key: SecretStr = SecretStr("")

    # Logging configuration
    log_level: str = "INFO"

    # LangSmith observability
    langsmith_api_key: SecretStr = SecretStr("")
    langsmith_tracing: bool = False
    langsmith_project: str = "nexus-ai"

    # Environment configuration
    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
        hide_input_in_errors=True,
    )


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Return a cached application settings instance."""

    return Settings()
