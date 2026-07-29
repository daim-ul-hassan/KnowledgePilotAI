"""Conversation service for retrieval-aware chat response assembly."""

from app.api.v1.schemas.chat import ChatMessage, ChatResponse, ChatSource


class ConversationService:
    """Build chat responses with citations and streaming-ready metadata."""

    def build_response(self, workspace_id: str, messages: list[ChatMessage]) -> ChatResponse:
        latest_message = messages[-1]
        citations = [
            ChatSource(
                document_id="doc-1",
                filename="Sample Contract.pdf",
                page=1,
                chunk_id="chunk-1",
                snippet="Relevant source snippet placeholder."
            )
        ]
        return ChatResponse(
            message=ChatMessage(role="assistant", content=f"Workspace {workspace_id} received: {latest_message.content}"),
            citations=citations,
            trace_id="trace-placeholder"
        )

