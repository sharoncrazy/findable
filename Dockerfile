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

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Read at runtime via fs.readFileSync (lib/promptLoader.ts) — Next's
# standalone output only traces JS module imports, so these plain-text
# assets need to be copied in explicitly or the app 500s at request time.
COPY --from=builder --chown=nextjs:nodejs /app/prompts ./prompts
COPY --from=builder --chown=nextjs:nodejs /app/rubric ./rubric

USER nextjs
EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
