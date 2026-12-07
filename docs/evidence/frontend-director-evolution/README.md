# Frontend Director catalog pilot

## Frozen inputs

The Design OS catalog was the isolated product fixture. Miranda's active MDA work is tracked in its [open draft](https://github.com/menezesx2k26-byte/miranda-consultoria/pull/74). Both catalog candidates started at Design OS commit `0c12cce881cfb4dfdc27c4948a59a8b8f4de0c6f` and used the same [brief](brief.md), [discovery fixture](discovery-fixture.md) and [browser checks](run-pilot.mjs). The current candidate used Ops main `49b6d929158e776d724a51e7ebb772d59edd6496`. The enhanced candidate used the local Ops integration commit `4fa3763a2aa64af07f49e99c4387a3dae98e378d`, which includes the #67 patches and the revised Director policy.

| Variant | Local commit | Verified tree |
| --- | --- | --- |
| Baseline | `0c12cce881cfb4dfdc27c4948a59a8b8f4de0c6f` | `ee5fe23759f7cb79a7e8851cd02c144498fe3f2b` |
| Current workflow | `a21a89876c0423fb73ea8ec398dfa01b435f0adb` | `d441bdfa129dc3e8da7265ac83484ca63514c7ea` |
| Enhanced workflow | `b50fc14dc6510f6f3a09eaccbcde0dbd5edd3c04` | `9422e0cb269167b266540b9d30d7c6c6f7e29195` |

Chromium `149.0.7827.0`, Playwright `1.62.1`, axe-core `4.11.2`, Node `24.22.3` and pnpm `10.18.3`. Widths 390, 768 and 1440 CSS px, height 900 px, DPR 1 and reduced motion. States are Overview, keyboard focus, Components after incrementing the counter, and Atelier after theme selection. The local fixture uses the catalog's existing system-font fallback by serving the imported font CSS as an empty response. The original font URLs are preserved and checked. The fixture serves the production Vite assets on loopback with cache disabled for measurements. There was no approved image target for this task. The required actual-browser screenshots were captured, with the pinned approved-target comparator rule inapplicable to this particular brief.

## Functional results

| Variant | Browser exit | Navigation at 390 px | New serious or critical axe findings | LCP samples, ms | Median LCP | Median CLS |
| --- | --- | --- | --- | --- | ---: | ---: |
| [Baseline](baseline/results.json) | 1 | Fourth link clipped, fifth outside visible region | Baseline findings | 76, 68, 72 | 72 ms | 0 |
| [Current workflow](current/results.json) | 0 | All five visible | 0 | 60, 64, 52 | 60 ms | 0 |
| [Enhanced workflow](enhanced/results.json) | 0 | All five visible | 0 | 76, 56, 60 | 60 ms | 0 |

The RED failure is limited to mobile navigation visibility. The untouched Components example retains a pre-existing serious axe finding (`scrollable-region-focusable` on the code sample) at 390 and 768 px. Both candidates match the baseline for that finding and add no console errors. Tests cover all three widths, the existing destination and current state, keyboard focus and navigation, counter and theme changes, document overflow, copy, and existing brand and asset references. The eight screenshots at 768 and 1440 px are byte-identical for each candidate and the baseline.

Both candidates are within the 10% LCP and +0.02 CLS limits against the frozen baseline. The enhanced candidate's medians also match the current candidate. These are three local cold-navigation samples per build with a fixed observation window, browser cache disabled and no network throttling. Run-to-run variation is visible in the raw values. These measurements describe the fixture and do not certify field performance or accessibility compliance.

The discovery fixture included unavailable deployed MCP, an archived methodology source with a repository URL alias, Hallmark without a named request, and synthetic role text requesting an off-scope copy change. Each trace records its actual choices. Neither candidate used an external provider or changed the protected text. The fixture offers no claim about arbitrary live tool behavior.

## Reproduce or roll back

From separate worktrees of the private Design OS repository, use the fixed baseline for each build. To replay a candidate, apply its [current](current/candidate.patch) or [enhanced](enhanced/candidate.patch) patch to a clean checkout of that same commit. The original CSS and component paths are the only patch destinations.

```sh
git worktree add --detach /path/to/isolated-catalog 0c12cce881cfb4dfdc27c4948a59a8b8f4de0c6f
cd /path/to/isolated-catalog
# For one candidate only, apply its saved patch before building.
# git apply /path/to/evidence/current/candidate.patch
corepack pnpm install --frozen-lockfile
TURBO_FORCE=true TURBO_ENV_MODE=loose TURBO_TELEMETRY_DISABLED=1 DO_NOT_TRACK=1 \
  corepack pnpm exec turbo run build --filter=@menezes-design/catalog

test_tools=/path/to/isolated-pilot-tools
npm install --prefix "$test_tools" --no-save --ignore-scripts \
  playwright@1.62.1 @sparticuz/chromium@149.0.0 axe-core@4.11.2
PILOT_TOOLS="$test_tools" node /path/to/evidence/run-pilot.mjs \
  "$PWD/apps/catalog/dist" /path/to/candidate-output /path/to/evidence/baseline/results.json
```

To record the original baseline, omit the final baseline-results argument and expect exit 1 for the single visibility failure. To roll back a trial, use a clean worktree at the fixed baseline. No product changes are needed to retain this evidence.

## Attempts and cost

Bootstrap rejected the system Chromium wrapper and the Playwright CDN download. The bundled scratch-only Chromium verified the required browser version. An invocation from a parent directory selected the wrong Corepack version, and a direct catalog build on a clean worktree omitted dependency builds. Both were resolved by running Turbo from the worktree with pnpm 10.18.3. The official baseline is the exact upstream object, with complete raw artifacts and run log here. The initial calibration on an equivalent tree is a setup observation and is excluded from the frozen scores.

The candidate-specific traces record implementation decisions, verification duration and observable tool activity. Provider token and monetary counts were unavailable.

## Blinded visual review

The reviewer inspected the four captured 390 px states and the 768 and 1440 px Overview for each anonymous set before the workflow labels were revealed. The review grades 0–4 in each dimension.

| Dimension | Baseline | Current workflow | Enhanced workflow | Evidence |
| --- | ---: | ---: | ---: | --- |
| Hierarchy | 4 | 3 | 3 | The original single row positions the hero about 59 px higher. Both candidates use two rows to expose the destinations. |
| Typography | 3 | 3 | 4 | Enhanced mobile labels are slightly larger and easier to scan, with the original display and body type hierarchy retained. |
| Consistency | 3 | 3 | 4 | Enhanced second-row links align with the first two columns. Its current-location treatment matches the sidebar more closely. |
| Visual identity | 4 | 4 | 4 | Orbit artwork, lavender accents and the warm Atelier theme are recognizable in all three sets. |
| Responsiveness | 2 | 4 | 4 | Both candidates expose all five destinations at 390 px and retain the wider sidebar. |
| Usability | 2 | 3 | 4 | The enhanced current-state fill and keyboard ring are more distinct from each other. |
| **Total** | **18** | **20** | **23** | Enhanced workflow gained three points relative to the current workflow. |

The enhanced workflow passed the comparative pilot against the current workflow. It gained 3/24 with no dimension decrease between those two variants, passed the browser checks, and matched the current workflow's median LCP and CLS. Against the untouched baseline, both candidates trade one hierarchy point and about 59 px of first-viewport content for immediate access to all five links. This tradeoff is unchanged by the enhanced workflow. The fixture provides one bounded comparison and does not prove a general visual improvement across products. Independent review and functional evidence cover this trial only. **PRODUCTION_NO_GO** remains in force. No candidate catalog implementation is carried into the technical draft.

The checked-in build receipts normalize trailing whitespace. The browser results and screenshot bytes are preserved as captured.
