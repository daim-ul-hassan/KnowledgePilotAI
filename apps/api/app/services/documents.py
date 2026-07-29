from pathlib import Path
from uuid import uuid4

from fastapi import UploadFile

from app.core.config import Settings
from app.services.chunking import chunk_text
from app.services.parsers import load_document
from app.services.vector_store import FaissVectorStore


class DocumentService:
    def __init__(self, settings: Settings, vector_store: FaissVectorStore) -> None:
        self.settings = settings
        self.vector_store = vector_store

    async def save_and_index(self, upload_file: UploadFile) -> dict[str, str]:
        upload_dir = Path(self.settings.upload_dir)
        upload_dir.mkdir(parents=True, exist_ok=True)
        file_path = upload_dir / f"{uuid4()}-{upload_file.filename}"
        file_path.write_bytes(await upload_file.read())

        text = load_document(file_path)
        chunks = chunk_text(text, self.settings.chunk_size, self.settings.chunk_overlap)
        metadatas = [{"chunk_id": str(uuid4()), "filename": upload_file.filename} for _ in chunks]
        self.vector_store.add_texts(chunks, metadatas)

        return {"id": file_path.stem, "filename": upload_file.filename, "status": "indexed"}

