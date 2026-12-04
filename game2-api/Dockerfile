FROM node:24-slim
WORKDIR /app
COPY --chown=node:node server.mjs answers.json answer-vectors.json ./
USER node
CMD ["node", "server.mjs"]
