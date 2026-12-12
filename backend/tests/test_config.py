"""
NEXUS AI - Configuration Unit Tests.

Validates application settings, environment overrides,
credential masking and configuration constraints.

Developed by Niranjan Babu.
"""

import pytest
from app.core.config import BASE_DIR, Settings, get_settings
from pydantic import SecretStr, ValidationError


def test_application_settings(settings: Settings) -> None:
    """Verify application configuration."""

    assert settings.app_name == "NEXUS AI"
    assert settings.app_version
    assert settings.app_env


def test_server_settings(settings: Settings) -> None:
    """Verify server configuration."""

    assert settings.host
    assert 1 <= settings.port <= 65535


def test_agent_execution_settings(settings: Settings) -> None:
    """Verify agent execution constraints."""

    assert settings.max_agent_retries >= 0
    assert settings.max_agent_iterations >= 1
    assert settings.agent_timeout_seconds >= 1


def test_settings_caching() -> None:
    """Verify that settings are cached."""

    first_instance = get_settings()
    second_instance = get_settings()

    assert first_instance is second_instance


def test_secret_masking() -> None:
    """Verify that sensitive credentials are masked."""

    settings = Settings(openai_api_key="demo-test-key")

    assert isinstance(settings.openai_api_key, SecretStr)
    assert str(settings.openai_api_key) == "**********"
    assert settings.openai_api_key.get_secret_value() == "demo-test-key"


def test_environment_override(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Verify environment variable priority."""

    monkeypatch.setenv("APP_ENV", "testing")
    monkeypatch.setenv("APP_VERSION", "0.2.0")

    settings = Settings()

    assert settings.app_env == "testing"
    assert settings.app_version == "0.2.0"


@pytest.mark.parametrize("invalid_port", [0, -1, 65536, 99999])
def test_invalid_port(invalid_port: int) -> None:
    """Reject invalid server port numbers."""

    with pytest.raises(ValidationError):
        Settings(port=invalid_port)


def test_invalid_agent_retries() -> None:
    """Reject negative agent retry limits."""

    with pytest.raises(ValidationError):
        Settings(max_agent_retries=-1)


def test_invalid_agent_iterations() -> None:
    """Reject invalid agent iteration limits."""

    with pytest.raises(ValidationError):
        Settings(max_agent_iterations=0)


def test_invalid_agent_timeout() -> None:
    """Reject invalid agent timeout values."""

    with pytest.raises(ValidationError):
        Settings(agent_timeout_seconds=0)


def test_project_root() -> None:
    """Verify project root directory resolution."""

    assert BASE_DIR.is_dir()
    assert (BASE_DIR / "backend").is_dir()
    assert (BASE_DIR / ".env.example").is_file()
