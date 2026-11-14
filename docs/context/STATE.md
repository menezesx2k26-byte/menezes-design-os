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
