from typing import Literal

from pydantic import BaseModel

Priority = Literal["high", "medium", "low"]


class Recommendation(BaseModel):
    title: str
    description: str
    priority: Priority
    related_gap: str | None


class RecommendationExtraction(BaseModel):
    items: list[Recommendation]


class RecommendationOutput(BaseModel):
    name: str
    items: list[Recommendation]
