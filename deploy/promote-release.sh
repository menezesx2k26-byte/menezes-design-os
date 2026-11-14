#!/bin/sh
set -eu

# Scoped, reversible static catalog release promotion on VPS 2135319.
release="${1:?usage: promote-release.sh RELEASE_TAG}"
case "$release" in
    *[!a-zA-Z0-9_.-]*|"") echo "Invalid release ID" >&2; exit 2 ;;
esac
root="/opt/menezes-design-os"
next="$root/releases/$release/dist"
current="$root/current"
compose="/docker/menezes-design-os/docker-compose.yml"

test -f "$next/index.html"
test -f "$next/robots.txt"
test -L "$current"
test -f "$compose"
previous="$(readlink "$current")"
if [ "$previous" = "$next" ]; then
    echo "RELEASE_ALREADY_ACTIVE"
    exit 0
fi
test ! -e "$root/current.next"
ln -s "$next" "$root/current.next"
mv -Tf "$root/current.next" "$current"

recreate() {
    docker compose -p menezes-design-os -f "$compose" up -d --force-recreate --no-deps web >/dev/null
}
rollback() {
    ln -s "$previous" "$root/current.rollback"
    mv -Tf "$root/current.rollback" "$current"
    recreate || true
    echo "RELEASE_ROLLED_BACK_TO=$previous" >&2
}

if ! recreate; then
    rollback
    exit 1
fi

i=0
while [ "$i" -lt 45 ]; do
    state="$(docker inspect design-os-web --format '{{.State.Health.Status}}' 2>/dev/null || true)"
    if [ "$state" = "healthy" ]; then
        if docker exec menezes-mcp-https-https-1 wget -q -O /dev/null http://design-os-web:80/; then
            echo "RELEASE_PROMOTED=$release"
            exit 0
        fi
    fi
    sleep 2
    i=$((i+1))
done
rollback
exit 1
