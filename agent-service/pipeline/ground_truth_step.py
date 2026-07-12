import asyncio

from agno.agent import Agent

from config import EXTRACTION_TEMPERATURE, make_model
from prompt_loader import load_prompt, render
from schemas.ground_truth import GroundTruthExtraction, GroundTruthProfile
from services.firecrawl import ScrapedSource, scrape_url, search_web

from .stages import Stage0, Stage1

MAX_SOURCE_CHARS = 4000
SEARCH_RESULT_LIMIT = 5

_prompt = load_prompt("ground_truth.md")
_agent = Agent(
    model=make_model(EXTRACTION_TEMPERATURE),
    system_message=_prompt.system,
    output_schema=GroundTruthExtraction,
)


async def gather_sources(name: str, role: str, urls: list[str] | None) -> list[ScrapedSource]:
    seed_sources = await asyncio.gather(*(scrape_url(u) for u in (urls or [])))
    search_results = await search_web(f"{name} {role}", SEARCH_RESULT_LIMIT)
    return [s for s in [*seed_sources, *search_results] if s.markdown]


def format_sources(sources: list[ScrapedSource]) -> str:
    return "\n\n".join(
        f"### Source: {s.url}\n{s.title}\n{s.markdown[:MAX_SOURCE_CHARS]}" for s in sources
    )


async def build_ground_truth_profile(
    name: str, role: str, urls: list[str] | None
) -> GroundTruthProfile:
    """Search the web (+ any seed URLs) and extract a structured, sourced profile."""
    sources = await gather_sources(name, role, urls)

    prompt = render(_prompt.template, {"name": name, "role": role, "sources": format_sources(sources)})

    response = await _agent.arun(prompt)
    extraction: GroundTruthExtraction = response.content

    return GroundTruthProfile(name=name, role=role, **extraction.model_dump())


async def ground_truth_step(stage0: Stage0) -> Stage1:
    ground_truth = await build_ground_truth_profile(stage0.name, stage0.role, stage0.urls)
    return Stage1(**stage0.model_dump(), ground_truth=ground_truth)
