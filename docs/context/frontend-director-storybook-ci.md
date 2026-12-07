# Frontend Director hosted build verification

## Storybook prerequisite

The Linux execution environment denied local interface enumeration before Storybook loaded workspace configuration. The locked Storybook `10.6.7` imports `getHostValidationMiddleware` in `dist/core-server/index.js`. Its module-level `os.networkInterfaces()` call at line 8281 matches the unmodified build stack. Node `24.22.3` with libuv `1.52.1` reproduced `uv_interface_addresses`, errno `1`, with no workspace imports.

On the same environment, libc `getifaddrs()` returned `-1` with `EPERM`. Opening an `AF_NETLINK` routing socket returned `EPERM` while opening a TCP socket succeeded. Seccomp was active. These observations locate the failure in the execution environment's interface-enumeration boundary. They do not identify the particular host filter rule.

Run the same prerequisite used by CI with Node 22 and pnpm 10.18.3 on a Linux runner that permits enumerating its local interfaces:

```sh
node -e 'require("node:os").networkInterfaces()'
pnpm install --frozen-lockfile
TURBO_TELEMETRY_DISABLED=1 pnpm check
```

The published Storybook CLI documents `--disable-telemetry` for build commands. The installed `10.6.7` CLI registers it alongside the existing `-o` output flag. The `storybook-static` output remains the build artifact.

## Hosted receipt

The original Design OS draft head `69072aeb7ce9eaf4d32caa1ccda5159d93e07cc8` used `[skip ci]`. The certification workflow retains frozen installation and the complete `pnpm check` sequence. Its `validate` job exercises the event revision, including the synthetic merge on pull requests. Its additional `validate (head)` job exercises the actual draft head. Both print and verify the checkout SHA before running the prerequisite and build. `validate` remains the status name for the existing check.

Use the job receipt for each checkout SHA and verify the install, test, typecheck and build steps before certifying. A failure of the prerequisite on this local execution environment remains an environment failure. The historical preload is excluded from certification. **PRODUCTION_NO_GO**.
