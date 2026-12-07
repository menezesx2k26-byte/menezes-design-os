# Final certification · benchmark and mobile review

## Evidence chain

An independent read-only audit reused the frozen T4 browser run. The remote commit [`ea77a0e1a1fd8adcc969041010c5607ed5260f34`](https://github.com/menezesx2k26-byte/menezes-design-os/commit/ea77a0e1a1fd8adcc969041010c5607ed5260f34) and local evidence commit `37360de86a6f140c88402b2ed4c8121bd7958911` resolve to the same tree `620e7a3f878aac99e59953ae627d945f78a5fac3`, on the same upstream parent.

| Variant | Exact commit | Verified source tree | Browser exit | LCP samples → median | CLS median |
| --- | --- | --- | ---: | --- | ---: |
| Baseline | `0c12cce881cfb4dfdc27c4948a59a8b8f4de0c6f` | `ee5fe23759f7cb79a7e8851cd02c144498fe3f2b` | 1 | 76, 68, 72 → 72 ms | 0 |
| Current | `a21a89876c0423fb73ea8ec398dfa01b435f0adb` | `d441bdfa129dc3e8da7265ac83484ca63514c7ea` | 0 | 60, 64, 52 → 60 ms | 0 |
| Enhanced | `b50fc14dc6510f6f3a09eaccbcde0dbd5edd3c04` | `9422e0cb269167b266540b9d30d7c6c6f7e29195` | 0 | 76, 56, 60 → 60 ms | 0 |

Both candidate commits have `0c12cce…` as their exact direct parent. A fresh temporary Git index loaded with that baseline, followed by `git apply --cached <saved-patch>` and `git write-tree`, reproduced both committed trees. Both patches are limited to `apps/catalog/src/main.tsx` and `apps/catalog/src/portal.css`. The current workflow used Ops source `49b6d929158e776d724a51e7ebb772d59edd6496`. The enhanced workflow used Ops source `4fa3763a2aa64af07f49e99c4387a3dae98e378d`. Subsequent Ops reconciliation and Design CI certification heads are separate from these frozen benchmark inputs.

The SHA-256 digests of the published browser results are `3b95fd14448d6c820e3f1520999b608d34842ee53928f4725822941aa1762774` (baseline), `567c6bcc9f7144906c5fb63f5a89fcf78e640a62f6c567531467f76e04fe7cfe` (current), and `bffcd1505ea98688b2ff3d3665801d0781d8a73f341d26e313db98e87e4df3bb` (enhanced). Each matches the raw saved result byte-for-byte. Run logs and all 37 saved captures match their raw counterparts, including the enhanced inspection capture outside the blind set. All 36 blind-set PNGs matched their mapped source variant. Both candidate sets match all eight wide baseline images byte-for-byte, for 16 pairwise comparisons. The build logs match the originals after whitespace normalization. Each lists five successful tasks and the same three files found in its own `dist`. The emitted HTML references the listed JS and CSS.

| Variant | Emitted catalog JS | Emitted catalog CSS |
| --- | --- | --- |
| Baseline | `index-Bq4mfVKL.js` | `index-msPnTYYU.css` |
| Current | `index-DFKdStqj.js` | `index-MZRksZSL.css` |
| Enhanced | `index-DypSoXje.js` | `index-CgLy7BNv.css` |

Build and browser evidence is correlated through worktree/trace receipts, exact source trees, asset names and saved files. The original browser harness writes results without recording the Git commit or hashes of served assets in the JSON itself. This is an auditable evidence chain, with no claim of signed run attestation.

## Mobile materiality

At the agreed 390 × 900 CSS-px viewport, an independent pixel alignment of the four retained mobile states found the best content alignment at +59 px for both candidates. The aligned Components content was pixel-identical in the overlap. At 768 and 1440 px all saved screenshots remained byte-identical. The 390 px increase comes from adding a visible navigation row. The baseline clipped the fourth destination and had the fifth entirely outside the initial visible area. Both candidates expose all five destinations immediately, retain a visible keyboard focus outline and keep the actionable Overview and Components controls in the first viewport. The decorative Overview art and subsequent sections sit closer to or below the fold. The blind review captures that cost in hierarchy (baseline 4, current 3, enhanced 3), while the enhanced variant scores 23/24 against 20/24 for current. No new serious or critical axe issue or console error was recorded. The pre-existing Components code-sample issue persists at 390 and 768 px.

**Disposition** · The 59 px is a measurable tradeoff and is within the frozen brief. The materiality decision applies to the tested fixture. It does not justify a UI correction, a fresh benchmark run or a production readiness claim. `PRODUCTION_NO_GO` remains.
