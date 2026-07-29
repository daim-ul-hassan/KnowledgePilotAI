from fastapi import APIRouter

from app.api.v1.schemas.chat import ChatRequest, ChatResponse
from app.api.v1.services.conversation_service import ConversationService

router = APIRouter()
service = ConversationService()


@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest) -> ChatResponse:
    return service.build_response(request.workspace_id, request.messages)

