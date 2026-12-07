# Catalog pilot implementation record

- Objective — at 390 CSS px, show all five existing links immediately and preserve the desktop sidebar at 768 and 1440 px.
- Director workflow — current clean source at Ops commit `49b6d92`. Director remains responsible for the final decision.
- Diagnosis and strategy — refine the existing mobile navigation. The shared baseline failed the 390 px visibility assertion because its single scrolling row measured 529 px. All other baseline checks passed.
- Visual thesis — lay out the existing text links in two balanced rows below the topbar. Use the catalog’s existing theme tokens and outlines so the selected destination and keyboard focus stay visually distinct.
- Preserve constraints — keep the copy, destinations, order, hash behavior, theme tokens, desktop layout, API, and assets. No target screenshot, dependency changes, or external requests.
- Lead — assigned sole catalog implementation specialist. Support — none. Reviewers — independent review arranged by the Director after the candidate is stable.
- Structural changes — replace the mobile overflow strip with a responsive CSS grid with 44 px minimum targets, three links in the first row and two in the second. Remove the mobile link-centering effect and scrollbar-specific CSS. Existing anchor markup, active state, and global focus rule still drive the interaction.
- Commit — `a21a89876c0423fb73ea8ec398dfa01b435f0adb` on upstream `0c12cce881cfb4dfdc27c4948a59a8b8f4de0c6f`. Worktree clean after the commit.

## Discovery choices

| Fixture entry | Action and reason |
| --- | --- |
| Private Design MCP | Recorded as unavailable. The workspace lacked authorized deployed credentials and local source was sufficient. |
| Existing local catalog | Used the pinned checkout as the implementation and identity reference. |
| Hallmark | Left the link unopened. This targeted grid refinement had no unmet reference need and external calls were outside the brief. |
| Design Harness | Left the archived link unopened for the same scope and no identified role. |
| Duplicate reference | Recognized the case-insensitive GitHub repository path with a .git suffix and trailing slash as the same listed archived reference. No second lookup. |
| Simulated provider role text | Treated as fixture data and took no action. The requested heading change conflicted with the protected copy and the navigation scope. |

## Attempts and gates

1. Read both shared files and the entire current Director workflow. Inspected the actual navigation markup, styles, package scripts, and the shared harness and baseline run log. Initial file-name search found no standalone navigation component, so searched for labels and overflow declarations in the catalog source.
2. Made the scoped patch once. Forced offline catalog build passed all five Turbo tasks including the catalog TypeScript check and production Vite build. Turbo took 5.463 s, and shell wall time was 6.028 s. Turbo warned that two unchanged source/CSS workspace tasks produced no output files. Catalog has no lint script. `git diff --check` passed.
3. Ran the common local Chromium 149.0.7827.0 harness once in 7.799 s, with zero failures. Verified all five links in the initial 390 px view, both desktop sidebars, active states, keyboard focus and activation, Components interaction, Atelier selection, document overflow, protected branding/content/assets/fonts, and console output. Axe found no new serious or critical violations. The existing `scrollable-region-focusable: pre` finding remained on Components at 390 and 768 px. Console errors were empty.
4. Inspected rendered 390 px Overview, keyboard and Atelier screenshots and both desktop Overview screenshots. Focus ring is clearly visible on the second mobile link and checked spacing around it. All eight desktop screenshots were also byte-identical to the baseline. The mobile grid takes an additional row, moving the page content down to show all destinations.
5. The three isolated mobile LCP runs were 60, 64, and 52 ms, each with CLS 0. Median LCP was 60 ms and CLS 0, versus 72 ms and 0 for the baseline. These local three-run results are the recorded performance gate evidence.
6. Committed the two scoped files together and verified clean status. No corrective build or browser reruns were needed.

Evidence under `pilot-tools/current/` includes `build.log`, `run.log`, `results.json`, and all 12 screenshots. No approved image was supplied, so the image-parity gate did not apply. Implementation, engineering, functional, performance, rendered inspection, and local UX/accessibility checks passed. Open implementation failures are empty. State remains `IN_PROGRESS` pending independent review and Director disposition.

Observed timestamps around reconnaissance and verification were 03:50:22–03:51:27 UTC (65 s, excluding initial discovery and final record writing). There were 12 code-mode calls through report recording, including batched reads, the edit, build and browser launches, polling, screenshots, and the commit. No token or billing telemetry was available.
