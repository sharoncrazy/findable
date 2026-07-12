from agno.agent import Agent

from config import EXTRACTION_TEMPERATURE, make_model
from prompt_loader import load_prompt, render
from schemas.gap_analysis import GapAnalysisOutput
from schemas.ground_truth import GroundTruthProfile
from schemas.perception import PerceptionOutput
from schemas.score import SUB_METRICS, ScoreExtraction, ScoreOutput

from .stages import Stage3, Stage4

_prompt = load_prompt("scoring.md")
_agent = Agent(
    model=make_model(EXTRACTION_TEMPERATURE),
    system_message=_prompt.system,
    output_schema=ScoreExtraction,
)


async def score_aeo(
    gap_analysis: GapAnalysisOutput,
    ground_truth: GroundTruthProfile,
    perception: PerceptionOutput,
) -> ScoreOutput:
    """LLM-judge + rubric hybrid producing the 5 sub-metric scores and composite 0-100 score."""
    prompt = render(
        _prompt.template,
        {
            "gap_analysis_output": gap_analysis.model_dump_json(),
            "ground_truth_profile": ground_truth.model_dump_json(),
            "perception_answers": perception.model_dump_json(),
        },
    )

    response = await _agent.arun(prompt)
    extraction: ScoreExtraction = response.content

    # Composite is computed in code, never asked of the model -- guarantees
    # composite === sum of the 5 sub-scores, by construction, always.
    composite = sum(getattr(extraction, metric).score for metric in SUB_METRICS)

    return ScoreOutput(name=ground_truth.name, composite=composite, **extraction.model_dump())


async def scoring_step(stage3: Stage3) -> Stage4:
    score = await score_aeo(stage3.gap_analysis, stage3.ground_truth, stage3.perception)
    return Stage4(**stage3.model_dump(), score=score)
