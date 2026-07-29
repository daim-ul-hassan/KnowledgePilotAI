"""Load prompt templates from disk."""

from pathlib import Path


class PromptLoader:
    """Load reusable prompt templates for AI productivity tools."""

    def __init__(self, base_dir: str | Path) -> None:
        self.base_dir = Path(base_dir)

    def load(self, name: str) -> str:
        return (self.base_dir / f"{name}.md").read_text(encoding="utf-8")

