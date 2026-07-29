from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = "KnowledgePilot AI API"
    chunk_size: int = 1000
    chunk_overlap: int = 200
    embedding_model: str = "groq-llama-embedding"
    retrieval_top_k: int = 4
    max_upload_size_mb: int = 25
    api_rate_limit_per_minute: int = 60
    upload_dir: str = "data/uploads"
    index_dir: str = "data/index"
    groq_api_key: str = ""


@lru_cache
def get_settings() -> Settings:
    return Settings()
