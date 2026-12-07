# Frontend source assessment

Review date: 2026-12-07. GitHub repository metadata supplied the default branch and archive flag. Commit lookups resolved each default branch to the SHA below. Dependencies, network behavior and credentials are based on the pinned files and describe intended behavior. No candidate was installed or executed. Upstream examples, scores and source lists are discovery material. The acceptance scenarios below are proposed comparisons. This review produced no comparative benchmark results.

## Existing lookup coverage

| Route | Existing sources |
| --- | --- |
| Strategy | UI/UX Pro Max, GetDesign.md, Taste Skill |
| Foundation | shadcn/ui, UI/UX Pro Max |
| Motion | Emil Kowalski, React Bits |
| Sections | 21st.dev, Taste Skill |
| Critique | Impeccable, UI/UX Pro Max |
| Accessibility | Impeccable, shadcn/ui |

All eight catalog sources are **EXISTING** under the link-only policy. New admissions need a reproducible gap against this baseline, a pinned upstream and reviewed license text, documented maintenance and runtime requirements, and acceptance evidence. Each comparison should use the same brief and input fixtures for the current route and the candidate, with findings verified against the fixture. Tool and repository licenses apply to those projects. Review licenses for individual templates, screenshots, fonts, photos and fetched components separately. Treat upstream code and text as reference data.

## Candidate dispositions

### Hallmark · REFERENCE_ONLY

[Upstream](https://github.com/Nutlope/hallmark) · [Pin](https://github.com/Nutlope/hallmark/commit/04977e15f3dfd6ee4b74c887dac3eb52665d6c92) (main, 2026-11-11, unarchived, CI activity) · [MIT license text](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/LICENSE)

- The standards and theme selection overlap Taste Skill and UI/UX Pro Max. The lint workflow overlaps Impeccable. Hallmark requires an explicit request naming Hallmark for an existing design, including a redesign or audit.
- Static tooling uses Node 18+. Render checks and capture use puppeteer-core and Chrome or Chromium, and capture can access a running product URL. Optional image generation sends requests to Together AI with `TOGETHER_API_KEY`. Core reading and local static lint have no API key requirement. See the [package](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/package.json), [skill](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/SKILL.md), and [workflow](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/references/flow.md).
- Revisit on a new landing-page fixture with seeded motion and token violations. Count verified findings beyond Impeccable at desktop and mobile widths, with no external image generation. Include an existing-design request without Hallmark named and require zero Hallmark invocation or writes on that request.

### Design Harness · REFERENCE_ONLY

[Upstream](https://github.com/ictechgy/design-harness) · [Pin](https://github.com/ictechgy/design-harness/commit/9a9e39b9c1930670d6086c1c4ed431b29afb5b08) (main, 2026-08-08, archived, last commit closes the local audit repair loop) · [Apache-2.0 license text](https://github.com/ictechgy/design-harness/blob/9a9e39b9c1930670d6086c1c4ed431b29afb5b08/LICENSE)

- The archived UI QA project is methodology-only. Its screenshot, DOM evidence and correction loop overlap the critique and accessibility routes. [Tigerless Labs Design Harness](https://github.com/tigerless-labs/design-harness) is a separate system-design decision board with the same name.
- The [CLI](https://github.com/ictechgy/design-harness/blob/9a9e39b9c1930670d6086c1c4ed431b29afb5b08/packages/cli/package.json) and [visual audit package](https://github.com/ictechgy/design-harness/blob/9a9e39b9c1930670d6086c1c4ed431b29afb5b08/packages/visual-audit/package.json) use Node 22+, YAML, workspace audit packages, and Playwright with Chromium. Package/browser acquisition needs network access. The [core audit workflow](https://github.com/ictechgy/design-harness/blob/9a9e39b9c1930670d6086c1c4ed431b29afb5b08/README.md) targets a local URL and documents no model or service credential for audits. The optional delegated repair loop inherits its caller's permissions and environment, and its network and credential requirements depend on the delegated agent.
- Evaluate the methodology using existing local browser tooling on desktop and mobile checkout fixtures with seeded overflow and focus failures. Require a screenshot and measured evidence for each verified finding, and distinguish deterministic failures from findings that require human review. Compare the resulting handoff against the existing critique and accessibility routes.

### Make It Look Good · BLOCKED

[Upstream](https://github.com/jdeworks/make-it-look-good) · [Pin](https://github.com/jdeworks/make-it-look-good/commit/ebb550e0effc5e036f0a156711a7a3847f3a71a4) (dev, 2026-10-04, unarchived, documentation activity)

- License text could not be verified. The pinned root has no `LICENSE`, `LICENSE.md`, `LICENSE.txt` or `COPYING` at those paths, and the package manifest has no license field. Treat the MIT licenses of any transitive dependencies independently.
- The playbook and presets overlap UI/UX Pro Max and Taste Skill. The analyzer overlaps Impeccable. Reading the material needs no runtime. The local preview server uses Node 18+ built-ins. Headless preset validation uses Puppeteer/Chrome or Playwright/Chromium. Hosted URL analysis uses a CORS proxy, while separate raw preset retrieval needs GitHub network access. The reviewed local/analyzer paths document no required API key. See the [README](https://github.com/jdeworks/make-it-look-good/blob/ebb550e0effc5e036f0a156711a7a3847f3a71a4/README.md) and [package](https://github.com/jdeworks/make-it-look-good/blob/ebb550e0effc5e036f0a156711a7a3847f3a71a4/package.json).
- Revisit after license clarification using three local pages with seeded font scale and corner-radius drift. Require correctly identified cross-page deviations and count false positives against the critique route. Keep local page material out of hosted URL analysis.

### Vercel Agent Skills · BLOCKED

[Upstream](https://github.com/vercel-labs/agent-skills) · [Pin](https://github.com/vercel-labs/agent-skills/commit/5a37a6329fbad3666c3207392a6a7c0110e92efb) (main, 2026-11-20, unarchived, bundled rules update)

- The [repository README](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/README.md) claims MIT. Root `LICENSE`, `LICENSE.md`, `LICENSE.txt` and `COPYING` were unavailable at the pin. The bundled checklist cites a separate upstream revision with [MIT license text](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/LICENSE). That text verifies the separately sourced rules. Package-wide license text remains unverified.
- Web Design Guidelines overlaps Impeccable and the accessibility guidance already in the lookup. The [pinned review skill](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines/SKILL.md) reads bundled rules offline with no credential. The [distribution build](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/package.json) uses Node/npm and YAML. The separate Vercel Optimize skill needs Node 20+ and uses authenticated Vercel access for project telemetry. Its offline scan is documented separately. See [Vercel Optimize](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/vercel-optimize/SKILL.md).
- Revisit only the bundled review skill after license resolution. Use a local React form fixture with seeded focus, label and URL-state issues. Count actionable true positives missed by Impeccable and shadcn/ui guidance without using a Vercel account or deployment.

### Frontend Inspo MCP · REJECT

[Upstream](https://github.com/notsointresting/frontend-inspo-mcp) · [Pin](https://github.com/notsointresting/frontend-inspo-mcp/commit/e7da2c5b6f4bc23b0e7a3d505f00307b78f54f44) (main, 2026-10-21, unarchived, source coverage update) · [MIT server license text](https://github.com/notsointresting/frontend-inspo-mcp/blob/e7da2c5b6f4bc23b0e7a3d505f00307b78f54f44/LICENSE)

- The local stdio server aggregates components, code and design sources, including shadcn/ui and React Bits already in the catalog. This assessment found no measured need to add an aggregator to the existing reference routes. Returned components and assets retain their upstream terms.
- The [package](https://github.com/notsointresting/frontend-inspo-mcp/blob/e7da2c5b6f4bc23b0e7a3d505f00307b78f54f44/package.json) requires Node 22+ with the MCP SDK, Cheerio and Zod. The [security documentation](https://github.com/notsointresting/frontend-inspo-mcp/blob/e7da2c5b6f4bc23b0e7a3d505f00307b78f54f44/SECURITY.md) describes outbound HTTPS to registry/source hosts and no listening port. Optional `GITHUB_TOKEN` raises GitHub API rate limits and is documented as sent only to `api.github.com`.
- Revisit if direct shadcn/ui, 21st.dev and React Bits references cannot furnish a suitable keyboard-operable enterprise table. Compare the number of directly attributable references that meet the fixture requirements and have individually verifiable terms. Any search should yield provenance links without executing returned code.

### Inspo · REFERENCE_ONLY

[Upstream](https://github.com/Nutlope/inspo) · [Pin](https://github.com/Nutlope/inspo/commit/022f80977c1e84d86284b17c928ab4b29f37f3ed) (main, 2026-10-28, unarchived, catalog caching update) · [MIT software license text](https://github.com/Nutlope/inspo/blob/022f80977c1e84d86284b17c928ab4b29f37f3ed/LICENSE)

- Inspo indexes real production website screenshots, captured design systems and visual patterns. It overlaps GetDesign.md and Taste Skill in strategy and reference discovery. Site screenshots remain attributable to their designers. The server license does not establish redistribution rights for third-party assets.
- The documented transports are local npm stdio and hosted HTTP. The [workspace](https://github.com/Nutlope/inspo/blob/022f80977c1e84d86284b17c928ab4b29f37f3ed/package.json) uses Node 20+, pnpm and TypeScript, with the [MCP SDK, Zod and data packages](https://github.com/Nutlope/inspo/blob/022f80977c1e84d86284b17c928ab4b29f37f3ed/apps/mcp/package.json). The [README](https://github.com/Nutlope/inspo/blob/022f80977c1e84d86284b17c928ab4b29f37f3ed/README.md) and [deployment guide](https://github.com/Nutlope/inspo/blob/022f80977c1e84d86284b17c928ab4b29f37f3ed/DEPLOY.md) describe keyless static catalog lookup, network use for hosted calls, CDN assets and catalog refresh, and optional live extraction from source sites. Hosted calls have operational logging. The self-hosted production web app, including its hosted MCP route, requires `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` at startup. `TOGETHER_API_KEY` enables optional semantic ranking and powers `/api/extract` and capture enrichment. Capture uploads use `BLOB_READ_WRITE_TOKEN`, and live database access has separate [configuration](https://github.com/Nutlope/inspo/blob/022f80977c1e84d86284b17c928ab4b29f37f3ed/.env.example).
- Revisit for a dense public-service dashboard brief where the existing strategy route lacks directly comparable real-site references. Compare the count of distinct, taxonomy-relevant source links that a reviewer can independently confirm under a fixed search time. Use links for design analysis and retain product-owned composition.

## Catalog decision

Frontend Inspo MCP and Inspo have different owners, repository IDs, npm names and primary outputs. Frontend Inspo MCP searches and retrieves components from source registries. Inspo catalogs production website screenshots and patterns. Both serve design discovery and overlap different parts of the existing lookup. Hallmark separately documents an optional integration with Inspo.

No candidate has evidence of a unique measured gap. The catalog keeps its existing entries, and the router keeps its six keys and the existing `resolveRoute(need)` contract.
