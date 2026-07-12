from fastapi import FastAPI, HTTPException

from mapping import to_audit_result
from pipeline.workflow import run_pipeline
from schemas.audit import AuditRequest, AuditResult

app = FastAPI()


@app.post("/audit", response_model=AuditResult)
async def audit(req: AuditRequest) -> AuditResult:
    urls = [req.url.strip()] if req.url and req.url.strip() else None
    try:
        stage5 = await run_pipeline(req.full_name, req.role, urls)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc

    return to_audit_result(stage5)
