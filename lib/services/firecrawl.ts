const FIRECRAWL_BASE_URL = "https://api.firecrawl.dev/v1";

export interface ScrapedSource {
  url: string;
  title: string;
  markdown: string;
}

function headers() {
  return {
    Authorization: `Bearer ${process.env.FIRECRAWL_API_KEY}`,
    "Content-Type": "application/json",
  };
}

/** Search the web and return top results with scraped markdown content. */
export async function searchWeb(query: string, limit = 5): Promise<ScrapedSource[]> {
  const response = await fetch(`${FIRECRAWL_BASE_URL}/search`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({
      query,
      limit,
      scrapeOptions: { formats: ["markdown"] },
    }),
  });
  if (!response.ok) {
    throw new Error(`Firecrawl search failed: ${response.status} ${await response.text()}`);
  }
  const { data } = await response.json();
  return (data ?? []).map((item: Record<string, unknown>) => ({
    url: (item.url as string) ?? "",
    title: (item.title as string) ?? "",
    markdown: (item.markdown as string) ?? "",
  }));
}

/** Fetch a single URL directly and return its scraped markdown content. */
export async function scrapeUrl(url: string): Promise<ScrapedSource> {
  const response = await fetch(`${FIRECRAWL_BASE_URL}/scrape`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ url, formats: ["markdown"] }),
  });
  if (!response.ok) {
    throw new Error(`Firecrawl scrape failed: ${response.status} ${await response.text()}`);
  }
  const { data } = await response.json();
  return {
    url,
    title: data?.metadata?.title ?? "",
    markdown: data?.markdown ?? "",
  };
}
