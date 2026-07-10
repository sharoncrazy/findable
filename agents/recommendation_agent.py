from backend.schemas import GapAnalysisOutput, RecommendationOutput, ScoreOutput
from backend.services.openrouter_client import call_gemma
from backend.services.json_utils import parse_json_response
from backend.services.prompt_loader import load_prompt, render


def generate_recommendations(
    gap_analysis: GapAnalysisOutput, score: ScoreOutput
) -> RecommendationOutput:
    """Convert gap list + scores into 3-5 specific, actionable recommendations."""
    system, template = load_prompt("recommendation.md")
    prompt = render(
        template,
        gap_analysis_output=gap_analysis.model_dump_json(),
        score_output=score.model_dump_json(),
    )
    raw_response = call_gemma(prompt, system=system)
    parsed = parse_json_response(raw_response)
    return RecommendationOutput(name=gap_analysis.name, items=parsed["items"])
