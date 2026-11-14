# Menezes Design OS

## Portal integrado (live)

**https://design.menezesdev.tech** now runs the **compiled catalog workspace** as an integrated five-section platform with semantic hash navigation: Overview, Components, Themes, Intelligence, Architecture.

At build time `scripts/generate-portal-manifest.mjs` reads the actual six workspace package manifests, `packages/tokens`, `design-intelligence/sources.json`, `registry/registry.json`, and `scripts/design-route.mjs` to generate `apps/catalog/src/generated/system.json`. The React portal imports live `@menezes-design/ui` and `@menezes-design/blocks` components, not screenshots. `pnpm check` tests source-bound metadata and package builds.

Production remains the existing VPS static artifact deployment, without public registry, Storybook or repository source access. **Changes to main are not yet auto-deployed**: the reviewed release is built and promoted to VPS manually with `deploy/promote-release.sh`, backed by immutable releases and rollback. See `docs/context/STATE.md` for actual verified release and status.

## Live preview

[design.menezesdev.tech](https://design.menezesdev.tech) — public static catalog hosted on the existing Hostinger VPS. Source registry, Storybook, and repository remain private. Deployment/rollback: [`deploy/README.md`](deploy/README.md). Current verified release: `20261114-acbbb795`.

Private design-system and design-intelligence monorepo. It supplies reusable **owned** React UI, themes, blocks, motion guidelines, a local catalog, and a source registry. It does **not** merge product repositories or deploy to production.

## Architecture
- `packages/tokens`: cross-project semantic theme tokens and CSS variables.
- `packages/ui`: owned, accessible React primitives.
- `packages/motion`: progressive enhancement with reduced-motion support.
- `packages/blocks`: composable owned layouts.
- `apps/catalog`: real Vite/React consumer with a multi-theme preview.
- `apps/storybook`: component stories (local only).
- `registry/registry.json`: source registry for owned code (PRIVATE; no anonymous CLI consumption).
- `design-intelligence/sources.json`: links to upstream specialists; source is NOT vendored.
- `docs/`: implementation, licenses, and rollout gates.

## Run
Node 22+, pnpm 10+:
```sh
corepack enable
pnpm install
pnpm check
pnpm dev
pnpm storybook
```

On-demand reference lookup (no automatic installation):
```sh
pnpm design:route --need strategy
pnpm design:route --need motion --json
```

`pnpm check` runs the source/policy checks, types, and build. No third-party design library is silently installed. External sources are researched and loaded on demand.

## Boundaries
- **Agent control belongs to** [ops-codex-os](https://github.com/menezesx2k26-byte/ops-codex-os), primarily `frontend-director`; no competing director here.
- The brand belongs to the consuming product, not the monorepo. Avoid identical-looking products.
- React Bits, 21st.dev, shadcn, GetDesign.md, UI/UX Pro Max, Emil Kowalski, Impeccable, and Taste are curated **references and candidate integrations**, not dependencies.
- Do not copy upstream components/skills without separate license/security review.
- Start consumer rollout with a private sandbox of Currículo Flow; never change deploys/backends/auth/production during design discovery.

See `docs/ARCHITECTURE.md`, `docs/QUALITY_GATES.md`, and `docs/CONSUMPTION.md`.

