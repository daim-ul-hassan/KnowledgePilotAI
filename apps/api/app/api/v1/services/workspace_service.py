"""Workspace service for listing and resolving workspace context."""

from app.core.config import get_settings


class WorkspaceService:
    """Provide workspace-level lookup and defaults."""

    def __init__(self) -> None:
        self.settings = get_settings()

    def default_workspace(self) -> dict[str, str]:
        return {"id": "default", "name": "Main Workspace"}

    def health_check(self) -> bool:
        return True
