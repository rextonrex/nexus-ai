"""
NEXUS AI - System API Endpoints.

Provides application information and
system health monitoring endpoints.
"""

from fastapi import APIRouter, status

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

    return RootResponse(
        application="NEXUS AI",
        version="0.1.0",
        status="running",
        message="Welcome to NEXUS AI",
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

    return HealthResponse(
        status="healthy",
        service="nexus-ai-backend",
        version="0.1.0",
    )


@router.get(
    "/system/info",
    response_model=SystemInfoResponse,
    status_code=status.HTTP_200_OK,
    summary="Detailed system information",
)
async def system_info() -> SystemInfoResponse:
    """Return detailed application metadata."""

    return SystemInfoResponse(
        application="NEXUS AI",
        version="0.1.0",
        description=(
            "Multi-Model Autonomous Software Engineering & Data Intelligence Platform"
        ),
        developer="Niranjan Babu",
        environment="development",
        api_version="v1",
        status="operational",
    )
