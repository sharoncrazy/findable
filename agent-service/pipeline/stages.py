from pydantic import BaseModel

from schemas.gap_analysis import GapAnalysisOutput
from schemas.ground_truth import GroundTruthProfile
from schemas.perception import PerceptionOutput
from schemas.recommendation import RecommendationOutput
from schemas.score import ScoreOutput

# Each pipeline stage accumulates onto the previous stage's shape rather than
# only forwarding the immediately-prior step's output. Several steps need
# more than one upstream result (gap-analysis needs ground-truth + perception;
# scoring needs all three before it; recommendation needs gap-analysis +
# score) -- accumulating avoids relying on cross-branch result lookups and
# keeps every step's input/output fully typed.


class Stage0(BaseModel):
    name: str
    role: str
    urls: list[str] | None = None


class Stage1(Stage0):
    ground_truth: GroundTruthProfile


class Stage2(Stage1):
    perception: PerceptionOutput


class Stage3(Stage2):
    gap_analysis: GapAnalysisOutput


class Stage4(Stage3):
    score: ScoreOutput


class Stage5(Stage4):
    recommendation: RecommendationOutput
