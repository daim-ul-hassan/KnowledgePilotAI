from fastapi import APIRouter

from app.api.v1.schemas.tools import ToolRequest, ToolResponse
from app.api.v1.services.ai_tools_service import AIToolsService

router = APIRouter()
service = AIToolsService()


@router.post("/{tool_name}", response_model=ToolResponse)
def run_tool(tool_name: str, request: ToolRequest) -> ToolResponse:
    return service.generate(tool_name, request)

