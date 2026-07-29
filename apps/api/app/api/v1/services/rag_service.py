"""RAG context assembly and citation extraction."""

from app.api.v1.schemas.chat import ChatSource


class RagService:
    """Build retrieval context for downstream tool generation."""

    def build_context(self, workspace_id: str, document_ids: list[str], query: str) -> dict[str, object]:
        citations = [
            ChatSource(
                document_id=document_ids[0] if document_ids else "doc-1",
                filename="Sample Contract.pdf",
                page=1,
                chunk_id="chunk-1",
                snippet="Context snippet placeholder."
            )
        ]
        return {
            "workspace_id": workspace_id,
            "query": query,
            "documents": document_ids,
            "citations": citations,
            "context": "Retrieved context placeholder."
        }

    def health_check(self) -> bool:
        return True
