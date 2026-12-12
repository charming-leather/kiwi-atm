
"""
KIWI ATM - Backend Application

This module creates and configures the FastAPI application.
It serves as the entry point for the backend REST API.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


# Application metadata
app = FastAPI(
    title="KIWI ATM API",
    description=(
        "Backend REST API for the KIWI ATM banking simulation. "
        "This application provides simulated banking functionality "
        "for development and demonstration purposes."
    ),
    version="1.0.0",
)


# Frontend development server configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.get("/health", tags=["Health"])
async def health_check() -> dict[str, str]:
    """
    Check whether the KIWI ATM backend is running.

    Returns:
        A simple status response.
    """
    return {
        "status": "healthy",
        "application": "KIWI ATM API",
        "version": "1.0.0",
    }
