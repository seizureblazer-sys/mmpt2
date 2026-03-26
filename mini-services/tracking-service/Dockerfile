FROM oven/bun:1

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3003

COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile --production

COPY index.ts ./
COPY tsconfig.json* ./

EXPOSE 3003

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3003/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

CMD ["bun", "index.ts"]
