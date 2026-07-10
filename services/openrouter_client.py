import os

import requests

OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions"
DEFAULT_MODEL = "google/gemma-3-27b-it"


def call_gemma(prompt: str, system: str | None = None, temperature: float = 0.2) -> str:
    """Send a single-turn prompt to Gemma via OpenRouter and return the text response."""
    api_key = os.environ["OPENROUTER_API_KEY"]

    messages = []
    if system:
        messages.append({"role": "system", "content": system})
    messages.append({"role": "user", "content": prompt})

    response = requests.post(
        OPENROUTER_API_URL,
        headers={"Authorization": f"Bearer {api_key}"},
        json={
            "model": DEFAULT_MODEL,
            "messages": messages,
            "temperature": temperature,
        },
        timeout=30,
    )
    response.raise_for_status()
    return response.json()["choices"][0]["message"]["content"]
