from agno.agent import Agent

from config import DEFAULT_TEMPERATURE, make_model
from prompt_loader import load_prompt, render
from schemas.gap_analysis import GapAnalysisOutput
from schemas.recommendation import RecommendationExtraction, RecommendationOutput
from schemas.score import ScoreOutput

from .stages import Stage4, Stage5

_prompt = load_prompt("recommendation.md")
_agent = Agent(
    model=make_model(DEFAULT_TEMPERATURE),
    system_message=_prompt.system,
    output_schema=RecommendationExtraction,
)


async def generate_recommendations(
    gap_analysis: GapAnalysisOutput, score: ScoreOutput
) -> RecommendationOutput:
    """Convert gap list + scores into 3-5 specific, actionable recommendations."""
    prompt = render(
        _prompt.template,
        {
            "gap_analysis_output": gap_analysis.model_dump_json(),
            "score_output": score.model_dump_json(),
        },
    )

    response = await _agent.arun(prompt)
    extraction: RecommendationExtraction = response.content

    return RecommendationOutput(name=gap_analysis.name, items=extraction.items)


async def recommendation_step(stage4: Stage4) -> Stage5:
    recommendation = await generate_recommendations(stage4.gap_analysis, stage4.score)
    return Stage5(**stage4.model_dump(), recommendation=recommendation)
