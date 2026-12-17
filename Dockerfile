FROM node:24-slim

WORKDIR /app

COPY package.json package-lock.json ./
COPY src/dataconnect-generated ./src/dataconnect-generated
RUN npm ci --omit=dev

COPY server/server.js ./server/server.js
COPY src/data/watches.json ./src/data/watches.json

ENV HOST=0.0.0.0

CMD ["node", "server/server.js"]