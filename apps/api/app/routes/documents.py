import logging

from fastapi import APIRouter, File, UploadFile, HTTPException

from app.core.config import get_settings
from app.models.documents import UploadResponse, UploadedDocument
from app.services.documents import DocumentService
from app.services.vector_store import FaissVectorStore

router = APIRouter()
logger = logging.getLogger(__name__)
service = DocumentService(get_settings(), FaissVectorStore())


@router.post("/upload", response_model=UploadResponse)
async def upload_document(file: UploadFile = File(...)) -> UploadResponse:
    try:
        result = await service.save_and_index(file)
        return UploadResponse(document=UploadedDocument(**result))
    except ValueError as exc:
        logger.exception("Upload failed")
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        logger.exception("Unexpected upload failure")
        raise HTTPException(status_code=500, detail="Upload failed") from exc
