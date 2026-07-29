from fastapi import APIRouter

from app.core.config import get_settings
from app.models.documents import HealthResponse
from app.api.v1.services.ai_tools_service import AIToolsService
from app.services.vector_store import FaissVectorStore

router = APIRouter(prefix="/api/v1")
vector_store = FaissVectorStore()
ai_tools_service = AIToolsService()


@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    settings = get_settings()
    return HealthResponse(
        status="ok",
        services={
            "api": "ready",
            "chunk_size": str(settings.chunk_size),
            "retrieval_top_k": str(settings.retrieval_top_k),
            "vector_store": "ready" if vector_store.health_check() else "unavailable",
            "ai_tools": "ready" if ai_tools_service.health_check() else "unavailable"
        }
    )
