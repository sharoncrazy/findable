from pydantic import BaseModel

SUB_METRICS: tuple[str, ...] = (
    "visibility",
    "accuracy",
    "depth",
    "consistency",
    "framing",
)


class SubMetricScore(BaseModel):
    score: float
    max_score: float
    rationale: str


class ScoreExtraction(BaseModel):
    visibility: SubMetricScore
    accuracy: SubMetricScore
    depth: SubMetricScore
    consistency: SubMetricScore
    framing: SubMetricScore


class ScoreOutput(ScoreExtraction):
    name: str
    composite: float
