"""
NEXUS AI - System API Endpoints.

Provides application information and
system health monitoring endpoints.
"""

from fastapi import APIRouter, status

from app.core.config import get_settings
from app.schemas.system import (
    HealthResponse,
    RootResponse,
    SystemInfoResponse,
)

router = APIRouter(tags=["System"])


@router.get(
    "/",
    response_model=RootResponse,
    status_code=status.HTTP_200_OK,
    summary="Application welcome",
)
async def root() -> RootResponse:
    """Return basic application information."""

    settings = get_settings()

    return RootResponse(
        application=settings.app_name,
        version=settings.app_version,
        status="running",
        message=f"Welcome to {settings.app_name}",
        developer="Niranjan Babu",
    )


@router.get(
    "/health",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="System health check",
)
async def health_check() -> HealthResponse:
    """Return the current backend health status."""

    settings = get_settings()

    return HealthResponse(
        status="healthy",
        service="nexus-ai-backend",
        version=settings.app_version,
    )


@router.get(
    "/system/info",
    response_model=SystemInfoResponse,
    status_code=status.HTTP_200_OK,
    summary="Detailed system information",
)
async def system_info() -> SystemInfoResponse:
    """Return detailed application metadata."""

    settings = get_settings()

    return SystemInfoResponse(
        application=settings.app_name,
        version=settings.app_version,
        description=(
            "Multi-Model Autonomous Software Engineering & Data Intelligence Platform"
        ),
        developer="Niranjan Babu",
        environment=settings.app_env,
        api_version="v1",
        status="operational",
    )
