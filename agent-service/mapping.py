from pipeline.stages import Stage5
from schemas.audit import AuditResult, RecommendationItem, SubMetrics
from schemas.score import SUB_METRICS


def to_audit_result(stage: Stage5) -> AuditResult:
    ground_truth = stage.ground_truth
    perception = stage.perception
    score = stage.score
    recommendation = stage.recommendation

    metrics_kwargs = {}
    for metric in SUB_METRICS:
        sub = getattr(score, metric)
        metrics_kwargs[metric] = round(sub.score / sub.max_score * 100) if sub.max_score > 0 else 0

    recommendations = [
        RecommendationItem(
            title=item.title,
            tag="High Priority" if item.priority == "high" else "AEO Fix",
        )
        for item in recommendation.items
    ]

    return AuditResult(
        composite_score=round(score.composite),
        metrics=SubMetrics(**metrics_kwargs),
        ai_says=[a.answer for a in perception.answers],
        verified_truth=[ground_truth.summary, *ground_truth.facts, *ground_truth.achievements],
        recommendations=recommendations,
    )
