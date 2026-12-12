"""
NEXUS AI - Central API Router.

Registers all Version 1 API endpoint modules.
"""

from fastapi import APIRouter

from app.api.v1.endpoints import system

api_router = APIRouter(prefix="/api/v1")

# Register system endpoints
api_router.include_router(system.router)
