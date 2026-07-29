from pydantic import BaseModel, Field


class WorkspaceSummary(BaseModel):
    id: str
    name: str
    document_count: int = Field(ge=0)


class WorkspaceListResponse(BaseModel):
    workspaces: list[WorkspaceSummary]

