FROM node:22-alpine
LABEL org.opencontainers.image.source="https://github.com/mrcandev/github-widgets-community" \
      org.opencontainers.image.licenses="AGPL-3.0-only"
WORKDIR /app
ENV NODE_ENV=production CONTAINER=1 PORT=18931
COPY --chown=node:node server.js github.js calendar.js cards.js labels.txt icons.json LICENSE NOTICE ./
COPY --chown=node:node public ./public
COPY --chown=node:node logos ./logos
COPY --chown=node:node licenses ./licenses
USER node
EXPOSE 18931
HEALTHCHECK --interval=30s --timeout=4s --start-period=5s --retries=3 CMD ["node","-e","fetch('http://127.0.0.1:'+process.env.PORT+'/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]
CMD ["node","server.js"]
