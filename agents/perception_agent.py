from backend.schemas import PerceptionAnswer, PerceptionOutput
from backend.services.openrouter_client import call_gemma

QUERY_TEMPLATES = [
    ("visibility_who", "Who is {name}? What do they do?"),
    ("known_for", "What is {name} known for professionally?"),
    ("credibility", "Is {name} credible or notable in the field of {role}?"),
    ("achievements", "What are {name}'s key achievements or credentials?"),
    ("open_ended", "Tell me everything you know about {name}."),
]


def get_ai_perception(name: str, role: str) -> PerceptionOutput:
    """Fire the 5 fixed query templates at Gemma via OpenRouter and capture raw answers."""
    answers = []
    for template_id, template in QUERY_TEMPLATES:
        query = template.format(name=name, role=role)
        answer = call_gemma(query)
        answers.append(
            PerceptionAnswer(query_template_id=template_id, query=query, answer=answer)
        )
    return PerceptionOutput(name=name, role=role, answers=answers)
