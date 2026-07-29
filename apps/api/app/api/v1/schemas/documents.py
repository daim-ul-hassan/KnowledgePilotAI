from datetime import datetime
from pydantic import BaseModel, Field


class DocumentMetadata(BaseModel):
    id: str
    filename: str
    file_type: str
    upload_time: datetime
    status: str
    chunk_count: int = Field(ge=0)
    file_hash: str
    size_bytes: int = Field(ge=0)


class DocumentUploadResponse(BaseModel):
    document: DocumentMetadata
    duplicate: bool = False


class DocumentListResponse(BaseModel):
    documents: list[DocumentMetadata]

