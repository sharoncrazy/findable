import json
import re


def parse_json_response(raw: str) -> dict:
    """Parse an LLM's text response as JSON, stripping ```json fences if present.

    Models are told not to wrap output in code fences but do it anyway often
    enough that every agent parsing structured LLM output needs this.
    """
    cleaned = re.sub(r"^```(?:json)?|```$", "", raw.strip(), flags=re.MULTILINE).strip()
    return json.loads(cleaned)
