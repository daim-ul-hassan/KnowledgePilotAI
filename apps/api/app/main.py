from collections import defaultdict
from time import monotonic

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from app.core.logging import configure_logging
from app.api.v1.routes.chat import router as chat_router
from app.api.v1.routes.documents import router as documents_router
from app.api.v1.routes.tools import router as tools_router
from app.api.v1.routes.workspaces import router as workspaces_router
from app.routes.health import router as health_router

configure_logging()

app = FastAPI(title="KnowledgePilot AI API", version="0.1.0")

_rate_buckets: dict[str, list[float]] = defaultdict(list)


@app.middleware("http")
async def basic_rate_limit(request: Request, call_next):
    client = request.client.host if request.client else "unknown"
    now = monotonic()
    window = 60
    limit = 60
    bucket = [timestamp for timestamp in _rate_buckets[client] if now - timestamp < window]
    if len(bucket) >= limit:
        return JSONResponse(status_code=429, content={"detail": "Too many requests."})
    bucket.append(now)
    _rate_buckets[client] = bucket
    return await call_next(request)

app.include_router(health_router)
app.include_router(documents_router, prefix="/api/v1/documents", tags=["documents"])
app.include_router(chat_router, prefix="/api/v1", tags=["chat"])
app.include_router(tools_router, prefix="/api/v1/tools", tags=["tools"])
app.include_router(workspaces_router, prefix="/api/v1/workspaces", tags=["workspaces"])
