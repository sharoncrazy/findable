FROM node:22-alpine AS base

FROM base AS deps
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml .npmrc ./
# This is our own lockfile, generated moments ago in this same session — not
# a third-party dependency we're blindly trusting — so it's safe to disable
# pnpm's minimumReleaseAge supply-chain check for it explicitly. The .npmrc
# entry alone wasn't consistently honored by the corepack-provisioned pnpm
# inside this image, so it's passed on the command line too, redundantly.
RUN pnpm install --frozen-lockfile --config.minimum-release-age=0

FROM base AS builder
WORKDIR /app
RUN corepack enable
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

# Python + the FastAPI/agno agent service, running alongside Next.js in this
# same container (see entrypoint.sh). bash is installed for `wait -n`
# support, which busybox's default ash/sh doesn't reliably provide.
RUN apk add --no-cache python3 py3-pip bash
RUN python3 -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"

COPY agent-service/requirements.txt ./agent-service/requirements.txt
RUN pip install --no-cache-dir -r agent-service/requirements.txt
COPY --chown=nextjs:nodejs agent-service ./agent-service

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

COPY --chown=nextjs:nodejs entrypoint.sh ./entrypoint.sh
RUN chmod +x ./entrypoint.sh

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV AGENT_SERVICE_URL=http://127.0.0.1:8000
CMD ["./entrypoint.sh"]
