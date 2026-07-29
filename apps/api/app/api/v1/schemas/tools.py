from pydantic import BaseModel, Field


class ToolRequest(BaseModel):
    workspace_id: str = Field(min_length=1)
    document_ids: list[str] = Field(default_factory=list)
    selected_text: str | None = None
    prompt: str | None = None


class ToolResult(BaseModel):
    title: str
    content: str
    citations: list[dict[str, str]] = Field(default_factory=list)


class ToolResponse(BaseModel):
    result: ToolResult
    trace_id: str

