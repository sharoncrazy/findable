from pydantic import BaseModel


class AuditRequest(BaseModel):
    full_name: str
    role: str
    url: str | None = None


class SubMetrics(BaseModel):
    visibility: int
    accuracy: int
    depth: int
    consistency: int
    framing: int


class RecommendationItem(BaseModel):
    title: str
    tag: str


class AuditResult(BaseModel):
    composite_score: int
    metrics: SubMetrics
    ai_says: list[str]
    verified_truth: list[str]
    recommendations: list[RecommendationItem]
