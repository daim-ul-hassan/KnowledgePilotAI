"""Document ingestion and metadata service."""

from __future__ import annotations

import hashlib
import logging
from datetime import UTC, datetime
from pathlib import Path
from uuid import uuid4

from fastapi import UploadFile, HTTPException

from app.core.config import get_settings
from app.api.v1.schemas.documents import DocumentMetadata, DocumentUploadResponse
from app.services.chunking import chunk_text
from app.services.parsers import load_document
from app.services.vector_store import FaissVectorStore

logger = logging.getLogger(__name__)

ALLOWED_EXTENSIONS = {".pdf", ".docx", ".txt"}


class DocumentService:
    """Persist, validate, chunk, and index uploaded documents."""

    def __init__(self) -> None:
        self.settings = get_settings()
        self.vector_store = FaissVectorStore()
        self._documents: dict[str, DocumentMetadata] = {}
        self._hash_index: dict[str, str] = {}

    async def ingest(self, upload_file: UploadFile) -> DocumentUploadResponse:
        """Validate and index an uploaded document."""
        self._validate_file(upload_file)
        file_bytes = await upload_file.read()
        file_hash = hashlib.sha256(file_bytes).hexdigest()
        if file_hash in self._hash_index:
            existing = self._documents[self._hash_index[file_hash]]
            return DocumentUploadResponse(document=existing, duplicate=True)

        document_id = str(uuid4())
        file_path = self._save_file(document_id, upload_file.filename, file_bytes)
        text = load_document(file_path)
        chunks = chunk_text(text, self.settings.chunk_size, self.settings.chunk_overlap)
        self.vector_store.add_texts(
            chunks,
            [{"document_id": document_id, "filename": upload_file.filename, "chunk_id": str(uuid4())} for _ in chunks],
        )

        metadata = DocumentMetadata(
            id=document_id,
            filename=upload_file.filename,
            file_type=file_path.suffix.lower().lstrip("."),
            upload_time=datetime.now(UTC),
            status="indexed",
            chunk_count=len(chunks),
            file_hash=file_hash,
            size_bytes=len(file_bytes),
        )
        self._documents[document_id] = metadata
        self._hash_index[file_hash] = document_id
        logger.info("document_indexed", extra={"document_id": document_id, "filename": upload_file.filename, "chunk_count": len(chunks)})
        return DocumentUploadResponse(document=metadata)

    def _validate_file(self, upload_file: UploadFile) -> None:
        filename = upload_file.filename or ""
        suffix = Path(filename).suffix.lower()
        if suffix not in ALLOWED_EXTENSIONS:
            raise HTTPException(status_code=415, detail="Unsupported file type. Use PDF, DOCX, or TXT.")

    def _save_file(self, document_id: str, filename: str, file_bytes: bytes) -> Path:
        if len(file_bytes) > self.settings.max_upload_size_mb * 1024 * 1024:
            raise HTTPException(status_code=413, detail="File exceeds the upload size limit.")
        upload_dir = Path(self.settings.upload_dir)
        upload_dir.mkdir(parents=True, exist_ok=True)
        file_path = upload_dir / f"{document_id}-{filename}"
        file_path.write_bytes(file_bytes)
        return file_path
