FROM node:24-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 DOCKER_STANDALONE=true
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG SITE_INDEXABLE=false
ARG SITE_HSTS=false
ARG DIXORA_APP_URL
ARG DIXORA_POS_URL
ARG DIXORA_WIFI_URL
ARG GOOGLE_SITE_VERIFICATION
ARG SITE_ANALYTICS_APPROVED=false
ARG SITE_GA4_ID
RUN npm run build

FROM node:24-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
