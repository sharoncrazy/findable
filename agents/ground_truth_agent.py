from backend.schemas import GroundTruthProfile, Source
from backend.services.firecrawl_client import scrape_url, search_web
from backend.services.openrouter_client import call_gemma
from backend.services.json_utils import parse_json_response
from backend.services.prompt_loader import load_prompt, render

MAX_SOURCE_CHARS = 4000
SEARCH_RESULT_LIMIT = 5


def _gather_sources(name: str, role: str, urls: list[str] | None) -> list[dict]:
    seed_sources = [scrape_url(url) for url in (urls or [])]
    search_results = search_web(f"{name} {role}", limit=SEARCH_RESULT_LIMIT)
    return [s for s in seed_sources + search_results if s["markdown"]]


def _format_sources(sources: list[dict]) -> str:
    return "\n\n".join(
        f"### Source: {s['url']}\n{s['title']}\n{s['markdown'][:MAX_SOURCE_CHARS]}"
        for s in sources
    )


def build_ground_truth_profile(
    name: str, role: str, urls: list[str] | None = None
) -> GroundTruthProfile:
    """Search the web (+ any seed URLs) and extract a structured, sourced profile."""
    sources = _gather_sources(name, role, urls)

    system, template = load_prompt("ground_truth.md")
    prompt = render(template, name=name, role=role, sources=_format_sources(sources))
    raw_response = call_gemma(prompt, system=system, temperature=0.1)
    parsed = parse_json_response(raw_response)

    return GroundTruthProfile(
        name=name,
        role=role,
        summary=parsed["summary"],
        facts=parsed["facts"],
        achievements=parsed["achievements"],
        sources=[Source(**s) for s in parsed["sources"]],
    )
