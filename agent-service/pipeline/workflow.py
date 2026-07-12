from .gap_analysis_step import gap_analysis_step
from .ground_truth_step import ground_truth_step
from .perception_step import perception_step
from .recommendation_step import recommendation_step
from .scoring_step import scoring_step
from .stages import Stage0, Stage5


async def run_pipeline(name: str, role: str, urls: list[str] | None) -> Stage5:
    """The 5-agent Findable pipeline: ground-truth -> perception ->
    gap-analysis -> scoring -> recommendation. Each step reads what it needs
    off the accumulated bundle and appends its own result, so every
    downstream step has access to every earlier stage's output, not just the
    one immediately before it.
    """
    stage0 = Stage0(name=name, role=role, urls=urls)
    stage1 = await ground_truth_step(stage0)
    stage2 = await perception_step(stage1)
    stage3 = await gap_analysis_step(stage2)
    stage4 = await scoring_step(stage3)
    stage5 = await recommendation_step(stage4)
    return stage5
