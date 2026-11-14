# VPS deployment — design.menezesdev.tech

Use the **existing** Hostinger VPS 2135319, not a new paid VPS. Publicly serve only `apps/catalog/dist`; the private GitHub source, registry and Storybook are not made public.

- Domain: `design.menezesdev.tech`, A record to `179.236.241.135`, TTL 300 (Hostinger DNS account actually owning that domain).
- Static releases: `/opt/menezes-design-os/releases/<immutable-tag>/dist`; `current` symlink points to the active release.
- Compose project: `menezes-design-os` using `deploy/compose.yaml`; isolated `nginx:1.28-alpine` serving read-only built assets, with no public host port and shared proxy network `menezes-mcp-hub_default`.
- Existing Caddy proxy: container `menezes-mcp-https-https-1`, existing host config `/docker/menezes-mcp-https/Caddyfile`. The scoped additive snippet in `deploy/Caddyfile.design` routes the host to `design-os-web:80`. Activation script preserves an immutable pre-change backup and validates before reload.
- A bot-exclusion `robots.txt` is added to the deployment and `X-Robots-Tag: noindex, nofollow` is served by the proxy. This is not access control.
- Roll back only the Design OS release by switching `current` to previous verified release, then verify local and public responses. Do not reset shared Caddy config or delete volumes; if the proxy route must be removed, perform a scoped validated removal after inspecting concurrency and restoring ONLY the intended stanza.

Never embed Hostinger credentials or other secrets in the git repository. Follow the product CI gates before changing public releases.
