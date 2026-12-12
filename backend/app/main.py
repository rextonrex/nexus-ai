"""
NEXUS AI - Backend Application

Multi-Model Autonomous Software Engineering
and Data Intelligence Platform.

Developed by Niranjan Babu.
"""

from fastapi import FastAPI

# Initialise the FastAPI application
app = FastAPI(
    title="NEXUS AI",
    description=(
        "Multi-Model Autonomous Software Engineering & Data Intelligence Platform"
    ),
    version="0.1.0",
)


# Root endpoint
@app.get("/", tags=["System"])
async def root():
    return {
        "application": "NEXUS AI",
        "version": "0.1.0",
        "status": "running",
        "message": "Welcome to NEXUS AI",
        "developer": "Niranjan Babu",
    }


# Health check endpoint
@app.get("/health", tags=["System"])
async def health_check():
    return {
        "status": "healthy",
        "service": "nexus-ai-backend",
        "version": "0.1.0",
    }
