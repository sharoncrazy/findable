import httpx
from pydantic import BaseModel

from config import FIRECRAWL_API_KEY

FIRECRAWL_BASE_URL = "https://api.firecrawl.dev/v1"


class ScrapedSource(BaseModel):
    url: str
    title: str
    markdown: str


def _headers() -> dict[str, str]:
    return {
        "Authorization": f"Bearer {FIRECRAWL_API_KEY}",
        "Content-Type": "application/json",
    }


async def search_web(query: str, limit: int = 5) -> list[ScrapedSource]:
    """Search the web and return top results with scraped markdown content."""
    async with httpx.AsyncClient(timeout=60.0) as client:
        response = await client.post(
            f"{FIRECRAWL_BASE_URL}/search",
            headers=_headers(),
            json={
                "query": query,
                "limit": limit,
                "scrapeOptions": {"formats": ["markdown"]},
            },
        )
    if response.is_error:
        raise RuntimeError(f"Firecrawl search failed: {response.status_code} {response.text}")
    data = response.json().get("data") or []
    return [
        ScrapedSource(
            url=item.get("url") or "",
            title=item.get("title") or "",
            markdown=item.get("markdown") or "",
        )
        for item in data
    ]


async def scrape_url(url: str) -> ScrapedSource:
    """Fetch a single URL directly and return its scraped markdown content."""
    async with httpx.AsyncClient(timeout=60.0) as client:
        response = await client.post(
            f"{FIRECRAWL_BASE_URL}/scrape",
            headers=_headers(),
            json={"url": url, "formats": ["markdown"]},
        )
    if response.is_error:
        raise RuntimeError(f"Firecrawl scrape failed: {response.status_code} {response.text}")
    data = response.json().get("data") or {}
    return ScrapedSource(
        url=url,
        title=(data.get("metadata") or {}).get("title") or "",
        markdown=data.get("markdown") or "",
    )
