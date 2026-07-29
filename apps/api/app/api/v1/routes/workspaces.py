from fastapi import APIRouter

from app.api.v1.schemas.workspace import WorkspaceListResponse
from app.api.v1.services.workspace_service import WorkspaceService

router = APIRouter()
service = WorkspaceService()


@router.get("/", response_model=WorkspaceListResponse)
def list_workspaces() -> WorkspaceListResponse:
    workspace = service.default_workspace()
    return WorkspaceListResponse(workspaces=[{"id": workspace["id"], "name": workspace["name"], "document_count": 0}])

