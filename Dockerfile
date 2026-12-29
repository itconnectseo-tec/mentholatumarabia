# Mentholatum Arabia website (Next.js 16), production image.
# Build:  docker build -t mentholatumarabia .
# Run:    docker run -p 3000:3000 mentholatumarabia
# The build fetches pages from https://api.mentholatumarabia.com, so it needs internet access.

FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

# 1) Dependencies (postinstall copies src/polyfill-modern.js into next)
FROM base AS deps
COPY package.json package-lock.json ./
COPY src/polyfill-modern.js ./src/polyfill-modern.js
RUN npm ci

# 2) Build
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1 NEXT_OUTPUT=standalone
RUN npm run build

# 3) Run (standalone server only)
FROM base AS runner
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
