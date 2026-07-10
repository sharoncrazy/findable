from typing import Literal

from pydantic import BaseModel

GapCategory = Literal["missing", "wrong", "outdated", "identity_confused", "thin"]


class Gap(BaseModel):
    category: GapCategory
    description: str
    ground_truth_ref: str | None = None
    ai_answer_ref: str | None = None
    query_template_id: str | None = None


class GapAnalysisOutput(BaseModel):
    name: str
    gaps: list[Gap]
