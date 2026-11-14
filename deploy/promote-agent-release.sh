#!/bin/sh
set -eu
release="${1:?usage: promote-agent-release.sh RELEASE_TAG}"
case "$release" in *[!a-zA-Z0-9_.-]*|"") echo "Invalid release" >&2;exit 2;;esac
root=/opt/menezes-design-os/agent
compose=/opt/menezes-design-os/deploy/compose-agent.yaml
next="$root/releases/$release"
current="$root/current"
test -f "$next/server.cjs" && test -f "$next/stdio.cjs"
test -L "$current" && test -f "$compose"
previous="$(readlink "$current")"
if [ "$previous" = "$next" ];then echo ALREADY_ACTIVE;exit 0;fi
test ! -e "$root/current.next"
ln -s "$next" "$root/current.next"
mv -Tf "$root/current.next" "$current"
recreate(){ docker compose -p menezes-design-agents -f "$compose" up -d --force-recreate --no-deps mcp >/dev/null; }
rollback(){
  ln -s "$previous" "$root/current.rollback"
  mv -Tf "$root/current.rollback" "$current"
  recreate || true
  echo "AGENT_ROLLBACK=$previous" >&2
}
if ! recreate;then rollback;exit 1;fi
i=0
while [ "$i" -lt 45 ];do
  state="$(docker inspect design-os-agent-mcp --format '{{.State.Health.Status}}' 2>/dev/null || true)"
  if [ "$state" = healthy ];then echo "AGENT_RELEASE_PROMOTED=$release";exit 0;fi
  sleep 2
  i=$((i+1))
done
rollback
exit 1
