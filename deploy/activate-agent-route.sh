#!/bin/sh
set -eu
cfg=/docker/menezes-mcp-https/Caddyfile
replacement=/opt/menezes-design-os/deploy/Caddyfile.design-agents
original=/opt/menezes-design-os/deploy/Caddyfile.design
backup=/docker/menezes-mcp-https/backups/Caddyfile.pre-agent-mcp-20261114
proxy=menezes-mcp-https-https-1
test -s "$replacement" && test -s "$original" && test -s "$cfg"
test ! -e "$backup"
docker inspect design-os-agent-mcp --format '{{.State.Health.Status}}' | grep -qx healthy
cp -p "$cfg" "$backup"
if ! python3 - "$cfg" "$original" "$replacement" <<'PY'
import pathlib,sys
cfg,old,new=(pathlib.Path(s) for s in sys.argv[1:])
source=cfg.read_text()
before=old.read_text().strip()
after=new.read_text().strip()
if source.count(before)!=1:
    raise SystemExit("SCOPED_STANZA_NOT_UNIQUE")
cfg.write_text(source.replace(before,after,1))
PY
then
    cp -p "$backup" "$cfg"
    exit 1
fi
if ! docker exec "$proxy" caddy validate --config /etc/caddy/Caddyfile;then
    cp -p "$backup" "$cfg"
    echo "CONFIG_INVALID_RESTORED" >&2
    exit 1
fi
if ! docker exec "$proxy" caddy reload --config /etc/caddy/Caddyfile;then
    cp -p "$backup" "$cfg"
    docker exec "$proxy" caddy reload --config /etc/caddy/Caddyfile >/dev/null 2>&1 || true
    echo "RELOAD_FAILED_RESTORED" >&2
    exit 1
fi
echo "DESIGN_AGENT_ROUTE_ACTIVE"
