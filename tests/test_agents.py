import json
from pathlib import Path

import pytest

from backend.pipeline import run_pipeline

FIXTURES_DIR = Path(__file__).parent / "fixtures"


@pytest.mark.parametrize(
    "fixture_name",
    ["profile_well_known.json", "profile_moderate.json", "profile_low_profile.json"],
)
def test_pipeline_runs_end_to_end(fixture_name):
    profile = json.loads((FIXTURES_DIR / fixture_name).read_text())
    result = run_pipeline(profile["name"], profile["role"], profile["urls"])
    assert result.items


def test_scoring_is_consistent_across_runs():
    profile = json.loads((FIXTURES_DIR / "profile_well_known.json").read_text())
    first = run_pipeline(profile["name"], profile["role"], profile["urls"])
    second = run_pipeline(profile["name"], profile["role"], profile["urls"])
    assert first.model_dump() == second.model_dump()
