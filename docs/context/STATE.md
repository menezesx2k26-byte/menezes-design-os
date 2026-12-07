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

## Integrated portal promotion — 2026-11-14

User requested integrating the monorepo into the existing `design.menezesdev.tech` domain, replacing the previous simple static showcase with a source-derived platform.

### Verified implementation
- `apps/catalog/src/main.tsx` now has five navigable hash routes: `/#/overview`, `/#/components`, `/#/themes`, `/#/intelligence`, `/#/architecture`.
- Portal uses the **actual** `@menezes-design/ui` and `@menezes-design/blocks` modules; button click counter and UI variant selection are interactive, and theme switching uses `@menezes-design/tokens`.
- `scripts/generate-portal-manifest.mjs` generates `apps/catalog/src/generated/system.json` from real workspace `package.json` files, token definitions, curated links, registry metadata, and the design routing table. `predev`, `prebuild`, and `pretypecheck` regenerate metadata. No private files, binaries or secrets are exported.
- `scripts/portal-manifest.test.mjs` checks real workspace counts and privacy invariants.
- Local `pnpm test`: **9/9 passed**; `pnpm --filter @menezes-design/catalog build`: **passed** (Vite static assets).
- Immutable VPS release `/opt/menezes-design-os/releases/20261114-118ac96b/dist` staged via pinned SSH/SCP; local and remote SHA-256 matched for HTML, CSS and JS.
- `deploy/promote-release.sh` exit 0 returned `RELEASE_PROMOTED=20261114-118ac96b`.
- VPS `current` symlink verified pointing to that release; Docker `design-os-web` **healthy**, Caddy config **valid**; public `https://design.menezesdev.tech` returned HTTP 200 with valid TLS.
- Real remote browser Playwright: portal loaded with Portuguese title, mobile 390px had document width 390px, components navigation worked, button click counter changed to 1, Themes/Civic selection changed `data-design-theme` to `civic`, Intelligence listed UI/UX Pro Max and Taste, Architecture listed workspaces, and browser console had zero errors.
- Existing `https://mcp.menezesdev.tech/` and `https://seo.menezesdev.tech/` remained HTTP 200.

### Scope and constraints
- Only **compiled public portal** is exposed on domain; private repository source, private registry, and Storybook are still **not** exposed, by design.
- The external integrations catalog lists **references**, not installed runtime packages or synchronized third-party source code.
- Continuous deployment from GitHub to VPS is **not configured**. New source commits require an explicit build/promotion. Do not claim automatic sync.
- Previous immutable release `20261114-acbbb795` remains available for rollback.
- Outstanding platform gates: authenticated versioned package distribution, consumer pilot, comprehensive a11y/contrast/visual testing, CI remote confirmation, and global frontend director PR #67 merge/review.

This note is the durable project checkpoint for future work.

## Final integrated portal QA — 2026-11-14

The integrated portal's semantic/mobile UX was hardened after the first promotion:
- Mobile horizontal navigation now scrolls the active tab into view when changing routes inside the app; confirmed `#/architecture` is visible at the right end and returning in-app to `#/overview` resets nav scroll to zero at 390px.
- Skip-to-content link now focuses main content without mutating hash route, avoiding an unintended reset to Overview.
- `EditorialHero` now uses React `useId()` for unique `aria-labelledby` ids and supports `headingLevel=2` in nested demo to avoid duplicate page h1.
- `pnpm check` passed: 9 policy/manifest tests, 10 Turbo typecheck/build dependency tasks, and 6 workspace builds, including Storybook and catalog.
- Final source commits `d07372d1c89ff74a077c126284eb28474fec170b`, `9affff5395eaf4f8d7477ec2236466e7bfcff8ea`, `e6928d5ba4c3f52a68063f4b0d8f684da496729c`, `146ac4116964f10367946c569443393d68168419`.
- Final immutable VPS release `20261114-146ac411` promoted by scoped rollback-capable script, exit 0, with local↔VPS SHA256 matched for HTML, CSS and JS. The prior release remains available.
- External verification: active release symlink `/opt/menezes-design-os/releases/20261114-146ac411/dist`, Docker health `healthy`, Caddy validates, HTTPS portal `200` with TLS verification 0, and unrelated MCP/SEO HTTPS endpoints `200`.
- Real browser mobile width 390 equals document width 390; five route navigation views were exercised; component click counter increments, Civic theme works, eight source references include UI/UX Pro Max and Taste, architecture lists actual packages; no browser console errors.
- Full browser reload may preserve the horizontal scroll position of mobile navigation from previous history; in-app navigation behavior is verified. Future micro-polish can force initial active tab into view after page restoration.

The site remains an intentionally public **compiled portal**, not an editable web IDE, private source browser or anonymous registry. **Automated GitHub → VPS sync is still NOT configured**; GitHub deploy credentials/pipeline are outside this gate. Manual promotion is reproducible through `deploy/`. Keep this statement explicit in subsequent reports.


## Agent-tools mission — live MCP (2026-11-14)

The user's authoritative goal changed from repo showcase to **usable tools for coding agents**. The public catalog is secondary. The Design OS is now an MCP service for agents.

**Live VPS:** Hostinger 2135319 (`179.236.241.135`), domain `https://design.menezesdev.tech/mcp`, discovery `/agent.json`. Dedicated `design-os-agent-mcp` container running Node24 Alpine; TCP 3041 only internal on existing Caddy network. Current verified release `/opt/menezes-design-os/agent/releases/20261114-mcp-v2` via symlink `agent/current`. Previous `20261114-mcp-v1` retained. Static portal separate, no product deployment or DNS cutover.

**Seven actual read-only MCP tools:** `design_route`, `design_tokens`, `design_catalog`, `design_component`, `design_quality_audit`, `design_quality_criteria`, `design_plan`. All source-derived, no foreign library vendoring. HTTP endpoint enforces private bearer stored only on VPS under `/opt/menezes-design-os/private/agent-mcp-token`, Host/Origin checks, timing-safe compare, payload/rate bounds. Caddy stanza exclusively routes `/mcp`, `/agent.json`, `/healthz` and retains static site for other paths. Caddy backup `/docker/menezes-mcp-https/backups/Caddyfile.pre-agent-mcp-20261114`.

**Evidence:** local `pnpm check` passed with 12/12 node tests and seven workspace builds (including MCP and Storybook) before v2 compilation; server and stdio bundles transferred to VPS with matching SHA256, v2 promote script exit 0. VPS container healthy. Remote HTTPS `/agent.json` 200 with tool list, unauthenticated `/mcp` 401, and authenticated real remote `deploy/smoke-agent.mjs` inside container returned PASS with MCP initialize, tools/list, two tools/call, and hostile-origin 403. HTTPS static portal 200 with valid TLS. No secret value committed.

**Codex local integration (Pichau PC):** a restricted `designmcp` Unix SSH principal is locked to `docker exec -i design-os-agent-mcp node /srv/stdio.cjs`; key `~/.ssh/design_os_mcp_limited_20261114` is only a limited forced-command key with pinned VPS host key. `codex mcp add menezes-design-os -- ssh.exe ...` returned success, `codex mcp get` displayed enabled stdio config. End-to-end independent SSH MCP JSON-RPC validation: `INIT=menezes-design-os`, `TOOL_COUNT=7`, real route tool call true, exit 0.

**Antigravity:** config at `~/.gemini/config/mcp_config.json` populated with same restricted SSH args and backed up under `.backup-20261114`. JSON structure confirmed, but **no in-app tool discovery was verified**; do not claim app integration fully operational until validated from within that client.

**GitHub recovery:** source files, service scripts, Docker/Caddy config, tests and documentation committed to private `menezesx2k26-byte/menezes-design-os`. The new MCP workspace required a newer pnpm lockfile. GitHub Actions recovered it from a same-repository temporary draft PR; the generated 87,934-byte lockfile was applied directly to `main` in commit `79210235408213e3708b4459511b0bc7531fa524`, with MCP dependencies verified. Temporary draft PR #1 was closed **unmerged** because it contained a temporary write-permission workflow. Main retained read-only action permission. Remote main CI after that change requires separate verification.

**Remaining/limits:** site is not Git repo viewer or live editing IDE; source code remains private. Agent tools are read-only; agents still implement changes using their own repo tools. Codex verified; Antigravity in-app discovery still pending. GitHub-to-VPS automated CD is not configured. Full independent accessibility testing and a consumer pilot are separate project gates.


### CI clean-runner confirmation — 2026-11-14

GitHub Actions workflow `design-os-ci`, run ID `43654427428`, completed **success** against latest main contents plus a disposable read-only PR diff. Steps `pnpm install --frozen-lockfile` and `pnpm check` both completed **success** on a clean GitHub-hosted runner. The auxiliary `Agent MCP lockfile regeneration` run `43654427417` also completed success. Verification PR #2 was closed **unmerged** after capturing this evidence. The recovered lockfile is already committed on main as `79210235408213e3708b4459511b0bc7531fa524`. Temporary recovery PR #1 was likewise closed unmerged to avoid promoting a workflow with elevated permissions.

Caveat: this proves the tested commit contents via CI, not automatic VPS deployment or live Antigravity UI discovery. The deployed MCP v2 artifact was separately tested on the VPS; GitHub→VPS CD remains manual.

## Frontend Director evolution — 2026-12-07

- Ops Codex OS remains the sole routing authority. The Design OS remains the private read-only design source used by consumer workflows.
- [Source assessment](frontend-source-assessment.md) records six candidates and keeps the eight existing entries. The six route keys, CLI output and MCP output shape stay compatible. Missing or ambiguous routed source names stop manifest generation.
- The focused route suite passed 10 tests and the complete script suite passed 20. A local stdio initialize/list/call passed with seven tools and verified critique parity. No current deployed MCP version or authenticated deployment smoke is established here.
- In this runner, the unmodified uncached full check hit the existing Storybook network-interface denial. The uncached check passed with a scratch-only preload for that denied lookup and telemetry disabled. The unmodified workflow passed on the historical base commit under Node 22.
- The isolated catalog pilot compared the same brief and runtime baseline. Blind review scored 23/24 for the enhanced workflow and 20/24 for the current workflow. Both candidates resolved the 390 px defect with no new severe or critical axe findings and medians of 60 ms LCP and 0 CLS. Existing accessibility findings and the narrow-header height tradeoff remain documented in the [private pilot evidence branch](https://github.com/menezesx2k26-byte/menezes-design-os/tree/evidence/frontend-director-evolution-20261207/docs/evidence/frontend-director-evolution).
- The initial draft checkpoint used `[skip ci]`. Certification supersedes that checkpoint with [direct head and merged-result validation on a hosted runner](frontend-director-storybook-ci.md). The new workflow provides the runs required for certification. Use completed receipts with the verified checkout SHA before representing either target as green. The pilot UI code stays on the evidence branch. **PRODUCTION_NO_GO**.
