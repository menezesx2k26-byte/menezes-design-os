#!/bin/sh
set -eu
pub=/opt/menezes-design-os/private/designmcp-public-key
user=designmcp
entry=/usr/local/libexec/designmcp-stdio
sudoers=/etc/sudoers.d/designmcp
test -s "$pub"
test -x /usr/bin/docker
test -x /usr/bin/sudo
test -x /usr/sbin/visudo
test -f /opt/menezes-design-os/agent/current/stdio.cjs
if id "$user" >/dev/null 2>&1;then echo "USER_EXISTS_REVIEW_REQUIRED" >&2;exit 1;fi
if test -e "$entry" || test -e "$sudoers";then echo "RESTRICTED_FILES_EXIST_REVIEW_REQUIRED" >&2;exit 1;fi
ssh-keygen -lf "$pub" >/dev/null
useradd -m -s /bin/sh "$user"
passwd -l "$user" >/dev/null
install -d -m 0755 /usr/local/libexec
cat > "$entry" <<'EOF'
#!/bin/sh
exec /usr/bin/sudo -n /usr/bin/docker exec -i design-os-agent-mcp node /srv/stdio.cjs
EOF
chown root:root "$entry"
chmod 0755 "$entry"
tmp="$(mktemp)"
printf '%s\n' 'designmcp ALL=(root) NOPASSWD: /usr/bin/docker exec -i design-os-agent-mcp node /srv/stdio.cjs' > "$tmp"
chmod 0440 "$tmp"
if ! visudo -cf "$tmp" >/dev/null;then rm -f "$tmp";echo "SUDOERS_INVALID" >&2;exit 1;fi
install -o root -g root -m 0440 "$tmp" "$sudoers"
rm -f "$tmp"
install -d -o "$user" -g "$user" -m 0700 "/home/$user/.ssh"
printf 'restrict,command="%s" %s\n' "$entry" "$(cat "$pub")" > "/home/$user/.ssh/authorized_keys"
chown "$user:$user" "/home/$user/.ssh/authorized_keys"
chmod 0600 "/home/$user/.ssh/authorized_keys"
rm -f "$pub"
echo "RESTRICTED_STDIO_ACCOUNT_READY"
