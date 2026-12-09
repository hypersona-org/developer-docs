# The developer site as a small static image, served at https://developer.hypersona.org
# (and at https://developer.staging.hypersona.org on staging).
# Build the site first: `npm ci --ignore-scripts --prefix ../packages/sdk && npm ci --ignore-scripts && npm run build`
# puts it in dist/. One image runs on staging and in production: the pages print production's addresses, and it starts
# with the three addresses of its environment, which nginx puts in their place (container/default.conf.template):
#   HYPERSONA_APP_URL   the service, such as https://app.hypersona.org
#   HYPERSONA_DOCS_URL  these docs, such as https://developer.hypersona.org
#   HYPERSONA_SITE_URL  the website, such as https://hypersona.org
# It does not start without them (container/10-require-addresses.sh).
FROM nginxinc/nginx-unprivileged:1.31-alpine

COPY --chmod=0755 container/10-require-addresses.sh /docker-entrypoint.d/10-require-addresses.sh
COPY container/default.conf.template /etc/nginx/templates/default.conf.template
COPY container/security-headers.conf /etc/nginx/security-headers.conf
COPY dist /usr/share/nginx/html

EXPOSE 8080
