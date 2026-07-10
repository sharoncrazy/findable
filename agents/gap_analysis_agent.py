import json

from backend.schemas import GapAnalysisOutput, GroundTruthProfile, PerceptionOutput
from backend.services.openrouter_client import call_gemma
from backend.services.json_utils import parse_json_response
from backend.services.prompt_loader import load_prompt, render


def analyze_gaps(
    ground_truth: GroundTruthProfile, perception: PerceptionOutput
) -> GapAnalysisOutput:
    """Diff ground truth vs AI answers into structured gaps: missing/wrong/outdated/identity_confused/thin."""
    system, template = load_prompt("gap_analysis.md")
    prompt = render(
        template,
        ground_truth_profile=ground_truth.model_dump_json(),
        perception_answers=json.dumps([a.model_dump() for a in perception.answers]),
    )
    raw_response = call_gemma(prompt, system=system, temperature=0.1)
    parsed = parse_json_response(raw_response)
    return GapAnalysisOutput(name=ground_truth.name, gaps=parsed["gaps"])
