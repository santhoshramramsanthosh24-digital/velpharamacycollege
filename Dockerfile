FROM node:22-alpine

WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build

ENV HOST=0.0.0.0
EXPOSE 4321

CMD ["sh", "-c", "PORT=${PORT:-4321} node ./dist/server/entry.mjs"]
