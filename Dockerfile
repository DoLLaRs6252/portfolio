# Node 22 matches .github/workflows/ci.yml and deploy.yml.
# package.json pins next@16.4.6, whose engines field allows Node >=20.9.0.
ARG NODE_VERSION=22-bookworm-slim

FROM node:${NODE_VERSION} AS deps
WORKDIR /app

COPY package.json package-lock.json ./

# Heap cap for the VPS: ~1.4GB is free while Minecraft is up. Node should
# abort itself instead of letting the kernel OOM-killer pick a process.
# This does not cap the Docker build's native memory, only the V8 heap.
ENV NODE_OPTIONS="--max-old-space-size=768"

RUN npm ci --no-audit --no-fund

FROM node:${NODE_VERSION} AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_OPTIONS="--max-old-space-size=768"

# NEXT_PUBLIC_* is inlined into the client bundle by `next build`.
# A runtime env file cannot change it after the image exists.
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}

RUN npm run build

FROM node:${NODE_VERSION} AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
# `node server.js` reads HOSTNAME. This is the standalone equivalent of
# `next start -H 0.0.0.0 -p 3000`. Compose also sets HOSTNAME so Docker's
# injected container hostname does not win.
ENV HOSTNAME=0.0.0.0

COPY --from=builder --chown=node:node /app/public ./public

# The image-optimizer / ISR cache is written here at runtime. `/app` itself
# stays root-owned; only this directory needs to be writable by `node`.
RUN mkdir -p .next && chown node:node .next

COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node

EXPOSE 3000

CMD ["node", "server.js"]
