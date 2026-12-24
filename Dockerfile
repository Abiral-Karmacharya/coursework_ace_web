# Alpine, not slim: node:24-slim crashes at startup (exit 139) on the VirtualBox
# server this site runs on.
FROM node:24-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
# better-sqlite3 ships prebuilt binaries. Without --ignore-scripts npm would try to
# compile it, which needs Python and a C++ toolchain.
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY . .
RUN npm run build

FROM node:24-alpine
WORKDIR /app
# Defaults for the settings in .env; override them with `docker run -e`.
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000 \
    APP_ORIGIN=http://localhost:8080 \
    DATABASE_PATH=./data/ace.db
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
# The unprivileged "node" user must own the SQLite folder. A new named volume
# mounted here inherits this ownership.
RUN mkdir -p data && chown node:node data
USER node
VOLUME /app/data
EXPOSE 3000
# /subscriptions also proves that the database works.
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s \
  CMD ["node", "-e", "fetch('http://127.0.0.1:'+process.env.PORT+'/subscriptions').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]
CMD ["node", "server.js"]
