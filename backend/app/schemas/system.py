"""
NEXUS AI - System Response Schemas.

Defines structured response models for
application information and system health.
"""

from pydantic import BaseModel, Field


class RootResponse(BaseModel):
    """Response schema for the root endpoint."""

    application: str = Field(description="Name of the application")
    version: str = Field(description="Current application version")
    status: str = Field(description="Current application status")
    message: str = Field(description="Application welcome message")
    developer: str = Field(description="Application developer")


class HealthResponse(BaseModel):
    """Response schema for the health endpoint."""

    status: str = Field(description="Current health status")
    service: str = Field(description="Backend service name")
    version: str = Field(description="Current service version")


class SystemInfoResponse(BaseModel):
    """Response schema for system information."""

    application: str
    version: str
    description: str
    developer: str
    environment: str
    api_version: str
    status: str
