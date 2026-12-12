"""
NEXUS AI - Shared Test Fixtures.

Provides reusable testing components
for backend unit and integration tests.

Developed by Niranjan Babu.
"""

from collections.abc import Generator

import pytest
from app.core.config import Settings, get_settings
from app.main import app
from fastapi.testclient import TestClient


@pytest.fixture
def client() -> Generator[TestClient, None, None]:
    """Provide a FastAPI test client."""

    with TestClient(app) as test_client:
        yield test_client


@pytest.fixture
def settings() -> Settings:
    """Provide the current application settings."""

    return get_settings()
