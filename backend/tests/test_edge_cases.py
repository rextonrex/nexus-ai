"""
NEXUS AI - Negative and Edge-Case Tests.

Validates unexpected requests, unsupported methods,
invalid API versions and response safety.

Developed by Niranjan Babu.
"""

import pytest
from fastapi.testclient import TestClient


@pytest.mark.parametrize(
    "endpoint",
    [
        "/nonexistent",
        "/api/v1/unknown",
        "/api/v2/health",
        "/api/v99/system/info",
    ],
)
def test_nonexistent_endpoint(
    client: TestClient,
    endpoint: str,
) -> None:
    """Verify that unknown endpoints return HTTP 404."""

    response = client.get(endpoint)

    assert response.status_code == 404
    assert response.json()["detail"] == "Not Found"


@pytest.mark.parametrize(
    "method",
    ["POST", "PUT", "PATCH", "DELETE"],
)
def test_unsupported_http_method(
    client: TestClient,
    method: str,
) -> None:
    """Verify that unsupported methods return HTTP 405."""

    response = client.request(method, "/api/v1/health")

    assert response.status_code == 405
    assert response.json()["detail"] == "Method Not Allowed"


def test_trailing_slash_redirect(
    client: TestClient,
) -> None:
    """Verify trailing slash redirect behaviour."""

    response = client.get(
        "/api/v1/health/",
        follow_redirects=False,
    )

    assert response.status_code == 307
    assert response.headers["location"].endswith("/api/v1/health")


def test_json_content_type(
    client: TestClient,
) -> None:
    """Verify that system endpoints return JSON."""

    response = client.get("/api/v1/system/info")

    assert response.status_code == 200
    assert "application/json" in response.headers["content-type"]


def test_no_sensitive_fields_in_response(
    client: TestClient,
) -> None:
    """Verify that system responses exclude credential fields."""

    sensitive_fields = {
        "openai_api_key",
        "anthropic_api_key",
        "google_api_key",
        "databricks_token",
        "database_url",
        "redis_url",
        "qdrant_api_key",
        "langsmith_api_key",
        "secret_key",
    }

    endpoints = [
        "/",
        "/health",
        "/api/v1/",
        "/api/v1/health",
        "/api/v1/system/info",
    ]

    for endpoint in endpoints:
        response = client.get(endpoint)

        assert response.status_code == 200
        assert sensitive_fields.isdisjoint(response.json().keys())


def test_repeated_health_requests(
    client: TestClient,
) -> None:
    """Verify consistent responses across repeated requests."""

    first_response = client.get("/api/v1/health")

    assert first_response.status_code == 200

    for _ in range(10):
        response = client.get("/api/v1/health")

        assert response.status_code == 200
        assert response.json() == first_response.json()
