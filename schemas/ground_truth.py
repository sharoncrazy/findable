from pydantic import BaseModel


class Source(BaseModel):
    url: str
    title: str
    snippet: str


class GroundTruthProfile(BaseModel):
    name: str
    role: str
    summary: str
    facts: list[str]
    achievements: list[str]
    sources: list[Source]
