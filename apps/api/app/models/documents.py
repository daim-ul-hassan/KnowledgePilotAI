from pydantic import BaseModel


class UploadedDocument(BaseModel):
    id: str
    filename: str
    status: str
    message: str | None = None


class UploadResponse(BaseModel):
    document: UploadedDocument


class HealthResponse(BaseModel):
    status: str
    services: dict[str, str]

