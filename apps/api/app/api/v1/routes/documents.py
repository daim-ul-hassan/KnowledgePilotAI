from fastapi import APIRouter, File, UploadFile

from app.api.v1.schemas.documents import DocumentUploadResponse
from app.services.document_service import DocumentService

router = APIRouter()
service = DocumentService()


@router.post("/upload", response_model=DocumentUploadResponse)
async def upload_document(file: UploadFile = File(...)) -> DocumentUploadResponse:
    return await service.ingest(file)

