from pydantic import BaseModel


class PerceptionAnswer(BaseModel):
    query_template_id: str
    query: str
    answer: str


class PerceptionOutput(BaseModel):
    name: str
    role: str
    answers: list[PerceptionAnswer]
