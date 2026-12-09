# Multi-stage build for TurboRepo Next.js app
FROM node:18-alpine AS base

# Stage 1: Install dependencies
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* turbo.json ./
COPY apps/web/package.json ./apps/web/
COPY packages/*/package.json ./packages/

# Install dependencies
RUN npm ci

# Stage 2: Build the application
FROM base AS builder
WORKDIR /app

# Copy package files and install dependencies again to ensure workspace links
COPY package.json package-lock.json* turbo.json ./
COPY apps/web/package.json ./apps/web/
COPY packages/*/package.json ./packages/
RUN npm ci

# Copy source code and node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the web app
RUN cd apps/web && npm run build

# Stage 3: Production runtime
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
# ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Create necessary directories
RUN mkdir -p apps/web/.next/cache && \
    chown nextjs:nodejs apps/web/.next/cache

# Copy the entire standalone output to root
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static

# The public directory is often handled by the standalone output.
# If it's missing, this COPY command will fail. It's removed.

USER nextjs

EXPOSE 8080
ENV PORT=8080
ENV HOSTNAME="0.0.0.0"

# The standalone output preserves the npm workspace layout.
CMD ["node", "apps/web/server.js"]
