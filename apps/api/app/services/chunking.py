from langchain.text_splitter import RecursiveCharacterTextSplitter


def build_splitter(chunk_size: int, chunk_overlap: int) -> RecursiveCharacterTextSplitter:
    return RecursiveCharacterTextSplitter(chunk_size=chunk_size, chunk_overlap=chunk_overlap)


def chunk_text(text: str, chunk_size: int, chunk_overlap: int) -> list[str]:
    splitter = build_splitter(chunk_size, chunk_overlap)
    return splitter.split_text(text)

