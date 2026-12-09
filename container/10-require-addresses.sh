#!/bin/sh
# The developer docs print production's addresses, and nginx replaces them with these three (default.conf.template),
# so staging's docs name staging. Without them a staging reader would be sent to production, so the container does
# not start.
set -eu
for name in HYPERSONA_APP_URL HYPERSONA_DOCS_URL HYPERSONA_SITE_URL; do
  eval "value=\${$name:-}"
  case "$value" in
    https://*/*) echo "$name must be an origin with no path or trailing slash, such as https://app.hypersona.org" >&2; exit 1 ;;
    https://?*) ;;
    *) echo "$name must be set to an https:// origin, such as https://app.hypersona.org" >&2; exit 1 ;;
  esac
done
