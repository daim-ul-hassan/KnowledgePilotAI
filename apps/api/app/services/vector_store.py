from abc import ABC, abstractmethod


class VectorStore(ABC):
    @abstractmethod
    def add_texts(self, texts: list[str], metadatas: list[dict[str, str]]) -> list[str]:
        raise NotImplementedError

    @abstractmethod
    def health_check(self) -> bool:
        raise NotImplementedError


class FaissVectorStore(VectorStore):
    def __init__(self) -> None:
        self._documents: list[dict[str, str]] = []

    def add_texts(self, texts: list[str], metadatas: list[dict[str, str]]) -> list[str]:
        ids = []
        for text, metadata in zip(texts, metadatas, strict=True):
            self._documents.append({"text": text, **metadata})
            ids.append(metadata["chunk_id"])
        return ids

    def health_check(self) -> bool:
        return True
