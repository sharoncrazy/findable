import json

from agno.agent import Agent

from config import EXTRACTION_TEMPERATURE, make_model
from prompt_loader import load_prompt, render
from schemas.gap_analysis import GapAnalysisExtraction, GapAnalysisOutput
from schemas.ground_truth import GroundTruthProfile
from schemas.perception import PerceptionOutput

from .stages import Stage2, Stage3

_prompt = load_prompt("gap_analysis.md")
_agent = Agent(
    model=make_model(EXTRACTION_TEMPERATURE),
    system_message=_prompt.system,
    output_schema=GapAnalysisExtraction,
)


async def analyze_gaps(
    ground_truth: GroundTruthProfile, perception: PerceptionOutput
) -> GapAnalysisOutput:
    """Diff ground truth vs AI answers into structured gaps: missing/wrong/outdated/identity_confused/thin."""
    prompt = render(
        _prompt.template,
        {
            "ground_truth_profile": ground_truth.model_dump_json(),
            "perception_answers": json.dumps([a.model_dump() for a in perception.answers]),
        },
    )

    response = await _agent.arun(prompt)
    extraction: GapAnalysisExtraction = response.content

    return GapAnalysisOutput(name=ground_truth.name, gaps=extraction.gaps)


async def gap_analysis_step(stage2: Stage2) -> Stage3:
    gap_analysis = await analyze_gaps(stage2.ground_truth, stage2.perception)
    return Stage3(**stage2.model_dump(), gap_analysis=gap_analysis)
