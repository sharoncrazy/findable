from pydantic import BaseModel


class Source(BaseModel):
    url: str
    title: str
    snippet: str


class GroundTruthExtraction(BaseModel):
    summary: str
    facts: list[str]
    achievements: list[str]
    sources: list[Source]


class GroundTruthProfile(GroundTruthExtraction):
    name: str
    role: str
