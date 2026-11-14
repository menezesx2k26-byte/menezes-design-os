# Private consumption contract

`apps/catalog` is the first real workspace consumer.

For independent products, **do not publish this private source registry on raw GitHub or make it public just to satisfy shadcn CLI**. Adopt a tested versioned tarball or authenticated GitHub package only after verifying credentials, access limits, dependency graph, and rollback. A `file:`-link into another repo is not a portable distribution strategy.

Pilot sequence: review Currículo Flow main and active branches; open a dedicated branch; copy at most one owned primitive plus theme tokens into a sandbox; run its existing tests; screenshot desktop/mobile; revert if semantics/branding regress. Hold deployments and cross-product rollouts until evidence is collected.

For Astro, prefer portable CSS tokens and Astro-native components. No React runtime assumption.

