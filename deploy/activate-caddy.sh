#!/bin/sh
set -eu

proxy="menezes-mcp-https-https-1"
cfg="/docker/menezes-mcp-https/Caddyfile"
snippet="/opt/menezes-design-os/deploy/Caddyfile.design"
backup="/docker/menezes-mcp-https/backups/Caddyfile.pre-design-20261114"

test -f "$cfg"
test -f "$snippet"
docker exec "$proxy" wget -q -O /dev/null http://design-os-web:80/

if grep -Fq 'design.menezesdev.tech' "$cfg"; then
  echo "CADDY_ROUTE_ALREADY_PRESENT"
  exit 0
fi

if test -e "$backup"; then
  echo "BACKUP_PATH_ALREADY_EXISTS; refusing overwrite" >&2
  exit 1
fi
cp -p "$cfg" "$backup"
printf '\n' >> "$cfg"
cat "$snippet" >> "$cfg"
if ! docker exec "$proxy" caddy validate --config /etc/caddy/Caddyfile >/dev/null 2>&1; then
  cp -p "$backup" "$cfg"
  echo "CADDY_VALIDATE_FAIL_ROLLED_BACK" >&2
  exit 1
fi
if ! docker exec "$proxy" caddy reload --config /etc/caddy/Caddyfile >/dev/null 2>&1; then
  cp -p "$backup" "$cfg"
  docker exec "$proxy" caddy reload --config /etc/caddy/Caddyfile >/dev/null 2>&1 || true
  echo "CADDY_RELOAD_FAIL_ROLLED_BACK" >&2
  exit 1
fi
echo "CADDY_ROUTE_ACTIVE"
