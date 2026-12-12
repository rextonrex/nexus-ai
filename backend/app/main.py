"""
NEXUS AI - Backend Application.

Multi-Model Autonomous Software Engineering
and Data Intelligence Platform.

Developed by Niranjan Babu.
"""

from fastapi import FastAPI

from app.api.v1.endpoints.system import health_check, root
from app.api.v1.router import api_router
from app.core.config import get_settings
from app.schemas.system import HealthResponse, RootResponse

# Load centralised application settings
settings = get_settings()

# Initialise the FastAPI application
app = FastAPI(
    title=settings.app_name,
    description=(
        "Multi-Model Autonomous Software Engineering & Data Intelligence Platform"
    ),
    version=settings.app_version,
    debug=settings.debug,
)

# Register versioned API endpoints
app.include_router(api_router)

# Preserve existing system endpoints
app.add_api_route(
    "/",
    root,
    methods=["GET"],
    response_model=RootResponse,
    tags=["System"],
    summary="Application welcome",
)

app.add_api_route(
    "/health",
    health_check,
    methods=["GET"],
    response_model=HealthResponse,
    tags=["System"],
    summary="System health check",
)
