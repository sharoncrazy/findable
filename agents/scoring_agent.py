from backend.schemas import GapAnalysisOutput, GroundTruthProfile, PerceptionOutput, ScoreOutput
from backend.services.openrouter_client import call_gemma
from backend.services.json_utils import parse_json_response
from backend.services.prompt_loader import load_prompt, render

SUB_METRICS = ["visibility", "accuracy", "depth", "consistency", "framing"]


def score_aeo(
    gap_analysis: GapAnalysisOutput,
    ground_truth: GroundTruthProfile,
    perception: PerceptionOutput,
) -> ScoreOutput:
    """LLM-judge + rubric hybrid producing the 5 sub-metric scores and composite 0-100 score."""
    system, template = load_prompt("scoring.md")
    prompt = render(
        template,
        gap_analysis_output=gap_analysis.model_dump_json(),
        ground_truth_profile=ground_truth.model_dump_json(),
        perception_answers=perception.model_dump_json(),
    )
    raw_response = call_gemma(prompt, system=system, temperature=0.1)
    parsed = parse_json_response(raw_response)

    composite = sum(parsed[metric]["score"] for metric in SUB_METRICS)

    return ScoreOutput(
        name=ground_truth.name,
        composite=composite,
        **{metric: parsed[metric] for metric in SUB_METRICS},
    )
