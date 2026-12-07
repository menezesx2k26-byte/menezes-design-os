# Frozen benchmark provenance

The exact evaluated Git commit objects are `current.commit` and `enhanced.commit`. The baseline is the existing Design OS commit `0c12cce881cfb4dfdc27c4948a59a8b8f4de0c6f`. This branch records evidence only. The catalog UI is outside the technical PR.

| Workflow | Evaluated commit | Tree after patch replay |
| --- | --- | --- |
| Current | `a21a89876c0423fb73ea8ec398dfa01b435f0adb` | `d441bdfa129dc3e8da7265ac83484ca63514c7ea` |
| Enhanced | `b50fc14dc6510f6f3a09eaccbcde0dbd5edd3c04` | `9422e0cb269167b266540b9d30d7c6c6f7e29195` |

From a clone of Design OS with the baseline object, set `evidence` to the absolute path to the directory with the archived `run-pilot.mjs`. Replay each patch in a separate, clean detached worktree at the baseline. These commands verify the enhanced case. Substitute `current` for the other replay.

```sh
git apply --index "$evidence/enhanced/candidate.patch"
git write-tree
git hash-object -t commit "$evidence/provenance/enhanced.commit"
(cd "$evidence" && sha256sum -c provenance/browser-evidence.sha256)
```

The tree and commit hashes should match the enhanced row. The commit object contains the same tree and frozen parent. The build hashes come from the retained catalog dist directories. The build logs name the corresponding bundled assets and the saved HTML points at them. The browser JSON did not embed a commit or build digest at capture time. Provenance is supported by the replay, build-to-asset reconciliation, retained captures, and original run receipts.

Both variants put the five destinations in view at 390 px, adding 59 px to the header region. The primary and secondary Overview actions and the Components action remain inside the 900 px viewport. Lower decorative content takes the displacement. The blind score records the hierarchy trade-off. The 16 wider screenshot comparisons (eight per candidate) are byte-identical. This is a fixture-level conclusion. There is no material regression requiring a change to either candidate for this benchmark.
