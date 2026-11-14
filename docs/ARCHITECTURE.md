# Architecture and responsibility boundaries

- `menezes-design-os` provides **owned design tokens, UI modules, theme contracts, motion CSS, blocks, a private catalog and source registry**.
- `ops-codex-os` remains the only global authority for agent routing. Its `frontend-director` selects specialist skills on demand.
- Product repositories retain ownership of their business rules, design theses, APIs, deployment, data, accessibility tests and final UX acceptance.
- Private registry: shadcn CLI cannot anonymously consume private GitHub source addresses; **do not change repository visibility to public** to solve that. Consume via an authenticated clone/approved release/pack or a separately authenticated registry endpoint after implementation.
- No runtime requirement on UI/UX Pro Max, React Bits, 21st.dev, GetDesign.md, Impeccable, Emil Kowalski, Taste Skill or vendor LLMs; all are optional research/agent paths.
- `apps/catalog` acts as an in-monorepo integration consumer. Its themes show variance, not branding for any specific product.
- Stack checks before integration: React/TSX consumers (Punctum, Currículo Flow) may use UI components after compatibility review. Astro Santa Rita must receive only compatible CSS/tokens or framework-native equivalents; do not introduce React islands merely for shared buttons.

## Change control
No production cutover, no product cross-repo edits, no public registry, no vendor code copy. Require branch/PR review for consumer changes.

