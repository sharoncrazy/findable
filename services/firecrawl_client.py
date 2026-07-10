import os

import requests

FIRECRAWL_BASE_URL = "https://api.firecrawl.dev/v1"


def _headers() -> dict:
    return {
        "Authorization": f"Bearer {os.environ['FIRECRAWL_API_KEY']}",
        "Content-Type": "application/json",
    }


def search_web(query: str, limit: int = 5) -> list[dict]:
    """Search the web and return top results with scraped markdown content.

    Each result: {"url": str, "title": str, "markdown": str}.
    """
    response = requests.post(
        f"{FIRECRAWL_BASE_URL}/search",
        headers=_headers(),
        json={
            "query": query,
            "limit": limit,
            "scrapeOptions": {"formats": ["markdown"]},
        },
        timeout=30,
    )
    response.raise_for_status()
    results = response.json()["data"]
    return [
        {
            "url": item.get("url", ""),
            "title": item.get("title", ""),
            "markdown": item.get("markdown", ""),
        }
        for item in results
    ]


def scrape_url(url: str) -> dict:
    """Fetch a single URL directly and return its scraped markdown content.

    Result: {"url": str, "title": str, "markdown": str}.
    """
    response = requests.post(
        f"{FIRECRAWL_BASE_URL}/scrape",
        headers=_headers(),
        json={"url": url, "formats": ["markdown"]},
        timeout=30,
    )
    response.raise_for_status()
    result = response.json()["data"]
    return {
        "url": url,
        "title": result.get("metadata", {}).get("title", ""),
        "markdown": result.get("markdown", ""),
    }
