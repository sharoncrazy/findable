import re
from pathlib import Path

PROMPTS_DIR = Path(__file__).parent.parent / "prompts"


def load_prompt(filename: str) -> tuple[str, str]:
    """Load a prompts/*.md file and split it into (system_prompt, task_template).

    Expects the file to have a '## System' section followed by a
    '## Task Template' section, matching every file in backend/prompts/.
    Everything between '## System' and '## Task Template' — including any
    intermediate '##' subsections, like scoring.md's '## Rubric' — is part
    of the system prompt. A naive "stop at the next ##" match would silently
    drop those subsections instead of sending them to the model.
    """
    text = (PROMPTS_DIR / filename).read_text()
    system_match = re.search(r"## System\s*\n(.*?)\n## Task Template", text, re.DOTALL)
    template_match = re.search(r"## Task Template\s*\n(.*)", text, re.DOTALL)
    system = system_match.group(1).strip() if system_match else ""
    template = template_match.group(1).strip() if template_match else text
    return system, template


def render(template: str, **kwargs: str) -> str:
    """Fill {{var}} placeholders in a prompt template with the given values."""
    for key, value in kwargs.items():
        template = template.replace(f"{{{{{key}}}}}", value)
    return template
