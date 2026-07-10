"""Local dev runner chaining all 5 agents — for testing your own agent logic in
isolation before Jaisurya's orchestration layer/API wraps it.
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from backend.agents.gap_analysis_agent import analyze_gaps
from backend.agents.ground_truth_agent import build_ground_truth_profile
from backend.agents.perception_agent import get_ai_perception
from backend.agents.recommendation_agent import generate_recommendations
from backend.agents.scoring_agent import score_aeo
from backend.schemas import RecommendationOutput


def run_pipeline(name: str, role: str, urls: list[str] | None = None) -> RecommendationOutput:
    ground_truth = build_ground_truth_profile(name, role, urls)
    perception = get_ai_perception(name, role)
    gap_analysis = analyze_gaps(ground_truth, perception)
    score = score_aeo(gap_analysis, ground_truth, perception)
    return generate_recommendations(gap_analysis, score)


if __name__ == "__main__":
    result = run_pipeline("Ada Lovelace", "mathematician and computer scientist")
    print(result.model_dump_json(indent=2))
