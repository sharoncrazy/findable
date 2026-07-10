from pydantic import BaseModel


class SubMetricScore(BaseModel):
    score: float
    max_score: float
    rationale: str


class ScoreOutput(BaseModel):
    name: str
    visibility: SubMetricScore
    accuracy: SubMetricScore
    depth: SubMetricScore
    consistency: SubMetricScore
    framing: SubMetricScore
    composite: float
