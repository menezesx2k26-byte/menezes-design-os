# Agent MCP CI verification

This temporary draft PR triggers the repository's normal GitHub Actions with the new pnpm lockfile. Its sole purpose is to verify `pnpm install --frozen-lockfile`, tests, typecheck, and build on a clean runner. It makes no VPS changes. Close it after recording results.
