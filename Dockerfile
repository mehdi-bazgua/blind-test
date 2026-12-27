FROM node:26.15.1-slim AS base
WORKDIR /app
RUN npm install -g pnpm@12.31.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY client/package.json client/
COPY server/package.json server/

FROM base AS client
RUN pnpm install --frozen-lockfile --filter client
COPY client client
COPY tsconfig.json ./
RUN pnpm --filter client build

FROM base AS server
RUN pnpm install --frozen-lockfile --prod --filter server

FROM node:26.15.1-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3100
COPY --from=server /app/node_modules node_modules
COPY --from=server /app/server server
COPY server/src server/src
COPY --from=client /app/client/dist client/dist
USER node
EXPOSE 3100
HEALTHCHECK --interval=10s --timeout=5s --start-period=10s CMD ["node", "-e", "fetch('http://127.0.0.1:3100/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "server/src/index.ts"]
