import re
from dataclasses import dataclass
from pathlib import Path

PROMPTS_DIR = Path(__file__).parent / "prompts"

_SYSTEM_RE = re.compile(r"## System\s*\n(.*?)\n## Task Template", re.DOTALL)
_TEMPLATE_RE = re.compile(r"## Task Template\s*\n(.*)", re.DOTALL)


@dataclass
class PromptPair:
    system: str
    template: str


def load_prompt(filename: str) -> PromptPair:
    """Load a prompts/*.md file and split it into (system, template).

    Expects a '## System' section followed by a '## Task Template' section.
    Everything between them -- including any intermediate '##' subsections,
    like scoring.md's '## Rubric' -- is part of the system prompt. A naive
    "stop at the next ##" match would silently drop those subsections instead
    of sending them to the model.
    """
    text = (PROMPTS_DIR / filename).read_text(encoding="utf-8")

    system_match = _SYSTEM_RE.search(text)
    template_match = _TEMPLATE_RE.search(text)

    system = system_match.group(1).strip() if system_match else ""
    template = template_match.group(1).strip() if template_match else text

    return PromptPair(system=system, template=template)


def render(template: str, vars: dict[str, str]) -> str:
    """Fill {{var}} placeholders in a prompt template with the given values."""
    result = template
    for key, value in vars.items():
        result = result.replace(f"{{{{{key}}}}}", value)
    return result
