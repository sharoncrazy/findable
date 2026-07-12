import os

from agno.models.fireworks import Fireworks
from agno.models.openrouter import OpenRouter

FIREWORKS_MODEL_ID = "accounts/fireworks/models/gemma-3-27b-it"
OPENROUTER_MODEL_ID = "nvidia/nemotron-3-ultra-550b-a55b:free"

DEFAULT_TEMPERATURE = 0.2
EXTRACTION_TEMPERATURE = 0.1

FIRECRAWL_API_KEY = os.environ.get("FIRECRAWL_API_KEY", "")
OPENROUTER_API_KEY = os.environ.get("OPENROUTER_API_KEY","")


def make_model(temperature: float) -> Fireworks|OpenRouter:
    # return Fireworks(id=FIREWORKS_MODEL_ID, temperature=temperature)
    return OpenRouter(id=OPENROUTER_MODEL_ID,temperature=DEFAULT_TEMPERATURE)
