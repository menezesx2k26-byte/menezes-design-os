# State — 2026-11-14

## Verified baseline
- Repository: private `menezesx2k26-byte/menezes-design-os`, default branch `main`.
- Bootstrap code commit: `bb0a82bba3ec6a9e2fd4cdae88323d511db526b6`.
- Local path used for validation: `C:\ttk-dungeon-qa\menezes-design-os` (ephemeral validation checkout, **not** authoritative Git clone).
- `pnpm install --frozen-lockfile --offline --store-dir D:\pnpm-store-design-os` succeeded using the checked-in lockfile.
- `pnpm check` exit 0: five Node policy tests; Turbo six package builds and six typechecks; Vite catalog and Storybook both built.
- Desktop browser served from Vite at `127.0.0.1:5173`: semantic headings and buttons observed; selecting Atelier changed `main[data-design-theme]` to `atelier`, with corresponding selected `aria-pressed` button.
- `registry/registry.json` points to original local-owned button only. No external source code vendored.
- Source visibility verified as `private` via GitHub connector.

## Integration with global agents
- Draft PR `menezesx2k26-byte/ops-codex-os#67` on branch `feat/menezes-design-os-router-20261114` is open.
- PR adds a subordinate source route to `frontend-director` and `docs/integrations/menezes-design-os.md`; **not merged**.

## Remaining gates
1. Verify GitHub Actions **remote run** on new repository; no remote success claim yet.
2. Browser review at narrow/mobile sizes, a11y keyboard/contrast/axe review, visual regression baselines and performance budgets.
3. Private, authenticated distribution/channel for independent repo consumers (the shadcn GitHub source-registry path is not anonymously available for private repos).
4. Independent product pilot in an isolated Currículo Flow branch with no deploy, plus rollback evidence.
5. Review/merge global router PR after confirmation.

## Invariants
- No product deployment, no Cloudflare/Hostinger/DNS modifications.
- No dependency or third-party license bypass; React Bits' redistribution restrictions require special review.
- No forced brand identity; products retain design ownership.
- Do not label AA conformance, visual QA, mobile behavior, remote CI or pilot integration as verified until independently tested.


## Post-bootstrap enhancement
- Added deterministic on-demand `scripts/design-route.mjs` for six needs (strategy, foundation, motion, sections, critique, accessibility); UI/UX Pro Max is the first strategy route. Neither installation nor vendoring occurs automatically.
- `node --test scripts/*.test.mjs` verified locally after change: **7 passed, 0 failed**; `node scripts/design-route.mjs --need strategy --json` and `--need motion` returned the expected source links.
- Previous full `pnpm check` remains valid for the compiled UI package inputs; the new CLI/script change was verified with Node tests, not a new full build after local dependency cleanup.


## VPS rollout — 2026-11-14 (independent deployment)

**Live public preview**: https://design.menezesdev.tech

Evidence:
- User-authorized Hostinger VPS `2135319` (`179.236.241.135`) running; no new paid infrastructure.
- Hostinger hPanel account owning `menezesdev.tech` has DNS `A design -> 179.236.241.135`, TTL 300; record observed in UI and resolved by `1.1.1.1`. At check time `8.8.8.8` still returned negative DNS response (propagation/cache pending).
- Local build `pnpm check` exit 0: 7 policy/router tests, 10 typecheck/build prereq tasks and 6 build tasks, including catalog and Storybook.
- Only `apps/catalog/dist` published to `/opt/menezes-design-os/releases/20261114-bcc3788c/dist`; files staged over pinned SSH/SCP. SHA-256 of HTML, CSS, and JS matched between local and VPS:
  - `index.html`: `7772007eeed70387b224086532f252353a34c077a0be5fa5c56bd1210a6c2b0e`
  - `assets/index-CaDbDMiQ.css`: `13e720fd4393979faca582364e3f456d925a62de94772730435a0dc16d5b307c`
  - `assets/index-OY4hJ1P2.js`: `285ea023a93e65e01b810de696b1ff1ab52f13b225f1bc77b8a59fdd7246a571`
- Hostinger Docker project `menezes-design-os` runs `nginx:1.28-alpine` as `design-os-web`, **healthy**, read-only static mount, no published host port. Joined existing Caddy shared network `menezes-mcp-hub_default`.
- Scoped host `design.menezesdev.tech` appended to existing Caddyfile, prior file backed up at `/docker/menezes-mcp-https/backups/Caddyfile.pre-design-20261114`. Caddy validation succeeded, reload succeeded; other host routes were not replaced.
- External `curl --resolve` to HTTPS returned **200**, TLS verification **0**, Caddy via nginx, static JS **200** (`227967` bytes), `X-Robots-Tag: noindex, nofollow`, `robots.txt` disallows indexing. HTTP redirects 308 to HTTPS.
- Existing `https://mcp.menezesdev.tech/` still returned **HTTP 200**.
- The GitHub repository, registry contents and Storybook remain PRIVATE/not web served. The preview is PUBLIC; no authentication was added. No production products were modified.

Files for reproducibility: `deploy/compose.yaml`, `deploy/Caddyfile.design`, `deploy/activate-caddy.sh`, `deploy/README.md`.

Remaining before platform maturity DoD: check DNS convergence from multiple resolvers, real browser/mobile visual and accessibility review, independent versioned private distribution plan, candidate consumer pilot and global router PR #67 review/merge. The web preview being live does not mean these gates passed.


## Final promotion — 2026-11-14

The first public preview release `20261114-bcc3788c` was upgraded with a mobile layout correction. A 390px Playwright viewport initially exposed document width 634px due to decorative hero overflow. Fixed `apps/catalog/src/site.css` with `.site-shell{overflow-x:clip}`; verified the document width is now **390px at 390px viewport**, and theme change to `civic` works.

Source commits:
- `3585a8d193ab628ace6cb068593ab57a75805e51` — header label reflects public preview;
- `acbbb79571a6d8bda7d44f9de287fc4912649a6d` — overflow correction;
- `058627eb28b9ab2237fdb802972d8ce59596bb97` — robust scoped release promotion script.

The first attempted promotion reverted automatically because the healthcheck interval was longer than the 24-second readiness window; the previous release stayed live. The promotion script was corrected to allow up to 90 seconds. Second attempt returned `RELEASE_PROMOTED=20261114-acbbb795`, exit 0.

**Current production preview release:** `/opt/menezes-design-os/releases/20261114-acbbb795/dist`, verified as the actual `current` symlink. Container `design-os-web` **healthy**; Caddy configuration **valid**. External HTTPS `200` with certificate validation result `0`; new JS returns `200`, 227963 bytes. Existing `mcp.menezesdev.tech` still returns `200`. Both `1.1.1.1` and `8.8.8.8` DNS resolvers now return `179.236.241.135`. Public Playwright browser loaded the site, changed the theme, and showed zero console errors.

Rollback source release `20261114-bcc3788c` was retained. No other product deploy or Caddy route was replaced. Registry and Storybook remain private.
