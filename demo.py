"""Manual demo runner — prints every pipeline stage's output as it completes,
so you can see what each agent actually produced, not just the final result.

Run with:  python demo.py ["Name" "role/domain"]
Defaults to Ada Lovelace if no arguments are given.
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from backend.agents.gap_analysis_agent import analyze_gaps
from backend.agents.ground_truth_agent import build_ground_truth_profile
from backend.agents.perception_agent import get_ai_perception
from backend.agents.recommendation_agent import generate_recommendations
from backend.agents.scoring_agent import score_aeo


def _print_stage(title: str, data) -> None:
    print(f"\n{'=' * 70}\n{title}\n{'=' * 70}")
    print(data.model_dump_json(indent=2))


def main() -> None:
    name = sys.argv[1] if len(sys.argv) > 1 else "Ada Lovelace"
    role = sys.argv[2] if len(sys.argv) > 2 else "mathematician and computer scientist"

    print(f"Running Findable pipeline for: {name} ({role})")

    ground_truth = build_ground_truth_profile(name, role)
    _print_stage("1. GROUND TRUTH", ground_truth)

    perception = get_ai_perception(name, role)
    _print_stage("2. AI PERCEPTION", perception)

    gap_analysis = analyze_gaps(ground_truth, perception)
    _print_stage("3. GAP ANALYSIS", gap_analysis)

    score = score_aeo(gap_analysis, ground_truth, perception)
    _print_stage("4. SCORE", score)

    recommendations = generate_recommendations(gap_analysis, score)
    _print_stage("5. RECOMMENDATIONS", recommendations)

    print(f"\n{'=' * 70}\nCOMPOSITE AEO SCORE: {score.composite}/100\n{'=' * 70}")


if __name__ == "__main__":
    main()
