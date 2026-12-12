"""
NEXUS AI - System API Integration Tests.

Validates application information,
health checks and versioned API endpoints.
"""

from app.core.config import Settings
from fastapi.testclient import TestClient


def test_root_endpoint(
    client: TestClient,
    settings: Settings,
) -> None:
    """Verify the application welcome endpoint."""

    response = client.get("/")

    assert response.status_code == 200

    data = response.json()

    assert data["application"] == settings.app_name
    assert data["version"] == settings.app_version
    assert data["status"] == "running"
    assert data["developer"] == "Niranjan Babu"
    assert data["message"] == f"Welcome to {settings.app_name}"


def test_health_endpoint(
    client: TestClient,
    settings: Settings,
) -> None:
    """Verify the backend health endpoint."""

    response = client.get("/health")

    assert response.status_code == 200

    data = response.json()

    assert data["status"] == "healthy"
    assert data["service"] == "nexus-ai-backend"
    assert data["version"] == settings.app_version


def test_versioned_root_endpoint(
    client: TestClient,
) -> None:
    """Verify the versioned application endpoint."""

    response = client.get("/api/v1/")

    assert response.status_code == 200
    assert response.json() == client.get("/").json()


def test_versioned_health_endpoint(
    client: TestClient,
) -> None:
    """Verify the versioned health endpoint."""

    response = client.get("/api/v1/health")

    assert response.status_code == 200
    assert response.json() == client.get("/health").json()


def test_system_info_endpoint(
    client: TestClient,
    settings: Settings,
) -> None:
    """Verify detailed application information."""

    response = client.get("/api/v1/system/info")

    assert response.status_code == 200

    data = response.json()

    assert data["application"] == settings.app_name
    assert data["version"] == settings.app_version
    assert data["environment"] == settings.app_env
    assert data["api_version"] == "v1"
    assert data["status"] == "operational"


def test_swagger_documentation(
    client: TestClient,
) -> None:
    """Verify Swagger documentation availability."""

    response = client.get("/docs")

    assert response.status_code == 200


def test_openapi_schema(
    client: TestClient,
    settings: Settings,
) -> None:
    """Verify the generated OpenAPI schema."""

    response = client.get("/openapi.json")

    assert response.status_code == 200

    schema = response.json()

    assert schema["info"]["title"] == settings.app_name
    assert schema["info"]["version"] == settings.app_version

    expected_paths = {
        "/",
        "/health",
        "/api/v1/",
        "/api/v1/health",
        "/api/v1/system/info",
    }

    assert expected_paths.issubset(schema["paths"])
