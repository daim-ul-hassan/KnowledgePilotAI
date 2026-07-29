from pydantic import BaseModel, Field


class ChatSource(BaseModel):
    document_id: str
    filename: str
    page: int | None = None
    chunk_id: str | None = None
    snippet: str


class ChatMessage(BaseModel):
    role: str = Field(pattern="^(user|assistant)$")
    content: str


class ChatRequest(BaseModel):
    workspace_id: str = Field(min_length=1)
    document_ids: list[str] = Field(default_factory=list)
    messages: list[ChatMessage] = Field(default_factory=list, min_length=1)


class ChatResponse(BaseModel):
    message: ChatMessage
    citations: list[ChatSource] = Field(default_factory=list)
    trace_id: str

