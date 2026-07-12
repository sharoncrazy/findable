#!/usr/bin/env bash
set -e

# FastAPI/agno agent service — internal only, never published outside the
# container (see Dockerfile: only port 3000 is EXPOSEd).
uvicorn main:app --app-dir /app/agent-service --host 127.0.0.1 --port 8000 &
UVICORN_PID=$!

node server.js &
NODE_PID=$!

term_handler() {
  kill -TERM "$NODE_PID" "$UVICORN_PID" 2>/dev/null || true
  wait "$NODE_PID" "$UVICORN_PID" 2>/dev/null || true
  exit 0
}
trap term_handler TERM INT

# Block until either process exits (normally or via signal), then make sure
# the other one goes down too instead of being left orphaned.
wait -n "$NODE_PID" "$UVICORN_PID"
term_handler
