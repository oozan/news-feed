FROM node:18-alpine AS builder

USER root
WORKDIR /app

ENV NODE_ENV development

COPY . .

RUN npm ci --quiet
RUN npm run build
RUN npm ci --omit=dev --ignore-scripts
RUN chown -R root:root .

FROM node:18-alpine AS production

USER node

WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next ./.next
COPY --from=builder --chown=node:node /app/package.json ./package.json
COPY --from=builder --chown=node:node /app/next.config.js ./next.config.js

EXPOSE 3000

CMD ["npm", "start"]
