"""Reusable AI productivity tool service layer."""

from app.api.v1.schemas.tools import ToolRequest, ToolResponse, ToolResult
from app.api.v1.services.prompt_loader import PromptLoader
from app.api.v1.services.rag_service import RagService


class AIToolsService:
    """Coordinate RAG, prompt templates, and conversational generation."""

    def __init__(self) -> None:
        self.prompts = PromptLoader("app/prompts")
        self.rag_service = RagService()

    def generate(self, tool_name: str, request: ToolRequest) -> ToolResponse:
        context = self.rag_service.build_context(
            request.workspace_id,
            request.document_ids,
            request.selected_text or request.prompt or tool_name,
        )
        prompt_template = self.prompts.load(tool_name)
        content = f"{prompt_template}\n\n{context['context']}"
        return ToolResponse(
            result=ToolResult(title=tool_name.replace("_", " ").title(), content=content, citations=[citation.model_dump() for citation in context["citations"]]),
            trace_id="trace-placeholder"
        )

    def health_check(self) -> bool:
        return self.rag_service.health_check()
