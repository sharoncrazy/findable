from typing import Literal

from pydantic import BaseModel

Priority = Literal["high", "medium", "low"]


class Recommendation(BaseModel):
    title: str
    description: str
    priority: Priority
    related_gap: str | None = None


class RecommendationOutput(BaseModel):
    name: str
    items: list[Recommendation]
