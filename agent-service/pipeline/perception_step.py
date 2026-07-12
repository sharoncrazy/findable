import asyncio

from agno.agent import Agent

from config import DEFAULT_TEMPERATURE, make_model
from schemas.perception import PerceptionAnswer, PerceptionOutput

from .stages import Stage1, Stage2

# Fixed query set -- keep wording stable across people so Consistency
# scoring is meaningful. Mirrors prompts/perception_queries.md.
QUERY_TEMPLATES: list[tuple[str, str]] = [
    ("visibility_who", "Who is {name}? What do they do?"),
    ("known_for", "What is {name} known for professionally?"),
    ("credibility", "Is {name} credible or notable in the field of {role}?"),
    ("achievements", "What are {name}'s key achievements or credentials?"),
    ("open_ended", "Tell me everything you know about {name}."),
]

# Deliberately no system message at all -- this must reflect what a real
# answer engine says, cold, unbiased by any "you are evaluating someone"
# framing. build_context=False stops the Agent from assembling its usual
# default system message (datetime, markdown instructions, etc.) when no
# system_message is given.
_agent = Agent(
    model=make_model(DEFAULT_TEMPERATURE),
    build_context=False,
)


async def _ask(template_id: str, template: str, name: str, role: str) -> PerceptionAnswer:
    query = template.replace("{name}", name).replace("{role}", role)
    response = await _agent.arun(query)
    return PerceptionAnswer(query_template_id=template_id, query=query, answer=response.content)


async def get_ai_perception(name: str, role: str) -> PerceptionOutput:
    """Fire the 5 fixed query templates at Gemma and capture raw answers verbatim, in parallel."""
    answers = await asyncio.gather(
        *(_ask(template_id, template, name, role) for template_id, template in QUERY_TEMPLATES)
    )
    return PerceptionOutput(name=name, role=role, answers=list(answers))


async def perception_step(stage1: Stage1) -> Stage2:
    perception = await get_ai_perception(stage1.name, stage1.role)
    return Stage2(**stage1.model_dump(), perception=perception)
