import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";
import { themes, isTheme, themeNames } from "../packages/tokens/src/index.js";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFileSync(resolve(root, path), "utf8");

test("four distinct named themes, immutable lookup", () => {
  assert.deepEqual(themeNames, ["orbit", "atelier", "civic", "ritual"]);
  assert.equal(new Set(Object.values(themes).map(t => t.accent)).size, 4);
  assert.equal(isTheme("orbit"), true);
  assert.equal(isTheme("__proto__"), false);
  assert.equal(isTheme("bogus"), false);
});
test("design variables include focus and reduced motion", () => {
  const t = read("packages/tokens/src/themes.css");
  for(const name of themeNames) assert.match(t, new RegExp('data-design-theme="' + name + '"'));
  for(const k of ["bg","panel","fg","muted","border","accent","on-accent","focus"]) assert.ok(t.includes("--ds-" + k));
  assert.match(read("packages/ui/src/styles.css"), /focus-visible/);
  assert.match(read("packages/motion/src/motion.css"), /prefers-reduced-motion/);
});
test("source registry only includes local owned files", () => {
  const r = JSON.parse(read("registry/registry.json"));
  assert.equal(r.name, "menezes-design-os");
  for(const item of r.items) for(const file of item.files) assert.ok(existsSync(resolve(root, file.path)), file.path);
});
test("external catalog has all eight sources, link-only policy", () => {
  const s = JSON.parse(read("design-intelligence/sources.json"));
  assert.equal(s.sources.length, 8);
  assert.match(s.policy, /link-only/);
  for(const source of s.sources) assert.ok(source.repo?.startsWith("https://") || source.url?.startsWith("https://"));
});
test("independent products are not nested in the design monorepo", () => {
  const ws = read("pnpm-workspace.yaml");
  assert.match(ws, /apps\/\*/);
  assert.match(ws, /packages\/\*/);
  assert.ok(!existsSync(resolve(root, "apps/punctum")));
  assert.ok(!existsSync(resolve(root, "apps/curriculo-flow")));
});


test("hosted verification covers the PR head and merged result with telemetry disabled", () => {
  const workflow = read(".github/workflows/ci.yml");
  const storybook = JSON.parse(read("apps/storybook/package.json"));
  assert.match(workflow, /checkout:\s*\$\{\{ fromJSON\(github\.event_name == 'pull_request' && '\["default","head"\]' \|\| '\["default"\]'\) \}\}/);
  assert.match(workflow, /matrix\.checkout == 'head' && github\.event\.pull_request\.head\.sha \|\| github\.sha/);
  assert.match(workflow, /run: pnpm install --frozen-lockfile/);
  assert.match(workflow, /run: pnpm check/);
  assert.match(workflow, /TURBO_TELEMETRY_DISABLED: '1'/);
  assert.match(storybook.scripts.build, /^storybook build --disable-telemetry -o storybook-static$/);
});
