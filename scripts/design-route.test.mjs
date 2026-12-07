import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { routes, resolveRoute } from "./design-route.mjs";
const { sources } = JSON.parse(
  readFileSync(new URL("../design-intelligence/sources.json", import.meta.url), "utf8"),
);

function canonicalSourceUrl(reference) {
  const url = new URL(reference);
  url.pathname = url.pathname.replace(/\/+$/, "");
  if (url.hostname === "github.com") {
    const [, owner, repo, ...rest] = url.pathname.split("/");
    if (owner && repo) {
      url.pathname = ["", owner.toLowerCase(), repo.toLowerCase().replace(/\.git$/, ""), ...rest].join("/");
    }
  }
  return url.href;
}

test("GitHub repository URL aliases have the same canonical form", () => {
  const canonical = "https://github.com/example/project";
  assert.equal(canonicalSourceUrl("https://GitHub.com/Example/Project.GIT/"), canonical);
  assert.equal(canonicalSourceUrl("https://github.com/example/project/"), canonical);
  assert.equal(canonicalSourceUrl(canonical), canonical);
  assert.equal(canonicalSourceUrl("https://example.com/Path/"), "https://example.com/Path");
});

test("catalog references use HTTPS and each source URL is unique", () => {
  const seen = new Map();
  for (const source of sources) {
    const references = [source.repo, source.url].filter(reference => reference !== undefined);
    assert.ok(references.length > 0, `${source.name} has no reference`);
    for (const reference of references) {
      assert.equal(new URL(reference).protocol, "https:", source.name);
      const canonical = canonicalSourceUrl(reference);
      assert.ok(!seen.has(canonical), `${source.name} and ${seen.get(canonical)} share ${canonical}`);
      seen.set(canonical, source.name);
    }
  }
});

test("all six scenarios resolve each routed source name exactly once", () => {
  assert.deepEqual(Object.keys(routes), ["strategy", "foundation", "motion", "sections", "critique", "accessibility"]);
  for (const need of Object.keys(routes)) {
    const entries = resolveRoute(need);
    assert.ok(entries.length > 0 && entries.length <= 3);
    for (const name of routes[need]) {
      assert.equal(sources.filter(source => source.name === name).length, 1, name);
    }
    assert.deepEqual(entries.map(entry => entry.name), routes[need]);
    assert.equal(new Set(entries.map(entry => entry.name)).size, entries.length, need);
    for (const entry of entries) assert.equal(new URL(entry.url).protocol, "https:", entry.name);
  }
});
test("design intelligence and upstream candidates are selected on demand", () => {
  assert.deepEqual(resolveRoute("strategy").map(x=>x.name), ["UI/UX Pro Max", "GetDesign.md", "Taste Skill"]);
  assert.deepEqual(resolveRoute("motion").map(x=>x.name), ["Emil Kowalski", "React Bits"]);
  assert.throws(()=>resolveRoute("__proto__"), /Unknown need/);
});

function createRouteFixture(t, fixtureSources) {
  const root = mkdtempSync(join(tmpdir(), "design-route-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const files = [
    "scripts/design-route.mjs",
    "scripts/generate-agent-manifest.mjs",
    "apps/agent-mcp/src/operations.mjs",
    "package.json",
    "registry/registry.json",
    "packages/tokens/package.json",
    "packages/tokens/src/index.js",
    "packages/tokens/src/themes.css",
    "packages/motion/src/motion.css",
    "packages/ui/src/DesignButton.tsx",
    "packages/ui/src/DesignPanel.tsx",
    "packages/ui/src/styles.css",
    "packages/blocks/src/EditorialHero.tsx",
    "packages/blocks/src/styles.css",
  ];
  for (const file of files) {
    const destination = join(root, file);
    mkdirSync(dirname(destination), { recursive: true });
    copyFileSync(new URL("../" + file, import.meta.url), destination);
  }
  mkdirSync(join(root, "design-intelligence"));
  writeFileSync(join(root, "design-intelligence/sources.json"), JSON.stringify({ sources: fixtureSources }));
  return root;
}

test("unknown needs fail in the resolver and produce CLI usage with exit 2", () => {
  for (const need of ["missing", "constructor", "__proto__"]) {
    assert.throws(() => resolveRoute(need), /Unknown need/);
    const cli = spawnSync(process.execPath, [
      fileURLToPath(new URL("./design-route.mjs", import.meta.url)), "--need", need, "--json",
    ], { encoding: "utf8" });
    assert.equal(cli.status, 2);
    assert.equal(cli.stdout, "");
    assert.match(cli.stderr, /^Usage:/);
  }
});

test("CLI, generated manifest and design_route resolve the same ordered local metadata", async t => {
  const inertText = 'throw new Error("this is catalog text");';
  const fixtureSources = sources.map(source => source.name === "Impeccable"
    ? { ...source, role: inertText, credential: "fixture-secret" }
    : source);
  const root = createRouteFixture(t, fixtureSources);
  execFileSync(process.execPath, ["scripts/generate-agent-manifest.mjs"], { cwd: root });
  const { data, routeSkill } = await import(pathToFileURL(join(root, "apps/agent-mcp/src/operations.mjs")));
  const expectedOrder = {
    strategy: ["UI/UX Pro Max", "GetDesign.md", "Taste Skill"],
    foundation: ["shadcn/ui", "UI/UX Pro Max"],
    motion: ["Emil Kowalski", "React Bits"],
    sections: ["21st.dev", "Taste Skill"],
    critique: ["Impeccable", "UI/UX Pro Max"],
    accessibility: ["Impeccable", "shadcn/ui"],
  };
  assert.deepEqual(data.routes, expectedOrder);
  assert.throws(() => routeSkill("missing"), /Unknown route/);

  const framework = "React";
  for (const [need, names] of Object.entries(expectedOrder)) {
    const cli = JSON.parse(execFileSync(process.execPath, ["scripts/design-route.mjs", "--need", need, "--json"], {
      cwd: root,
      encoding: "utf8",
    }));
    const tool = routeSkill(need, framework);
    const expected = names.map(name => {
      const source = fixtureSources.find(source => source.name === name);
      return { name, url: source.repo ?? source.url, role: source.role, license: source.license };
    });
    assert.deepEqual(Object.keys(cli).sort(), ["need", "policy", "routing"]);
    assert.equal(cli.need, need);
    assert.match(cli.policy, /^reference-only/);
    assert.deepEqual(cli.routing, expected);
    assert.deepEqual(data.routes[need].map(name => data.sources.find(source => source.name === name)), expected);
    assert.deepEqual(Object.keys(tool).sort(), ["constraints", "director", "framework", "kind", "lead", "need", "support"]);
    assert.equal(tool.kind, "skill_route");
    assert.equal(tool.need, need);
    assert.equal(tool.framework, framework);
    assert.equal(tool.director, data.authority);
    assert.deepEqual([tool.lead, ...tool.support], expected);
  }
});

for (const [problem, fixtureSources, error] of [
  ["missing", sources.filter(source => source.name !== "Impeccable"), /Unresolved source: Impeccable/],
  ["duplicate", [...sources, sources.find(source => source.name === "Impeccable")], /Ambiguous source: Impeccable/],
]) {
  test("CLI rejects a " + problem + " routed source", t => {
    const cwd = createRouteFixture(t, fixtureSources);
    const cli = spawnSync(process.execPath, ["scripts/design-route.mjs", "--need", "critique", "--json"], {
      cwd,
      encoding: "utf8",
    });
    assert.equal(cli.status, 1);
    assert.equal(cli.stdout, "");
    assert.match(cli.stderr, error);
  });

  test("manifest generation rejects a " + problem + " routed source", t => {
    const cwd = createRouteFixture(t, fixtureSources);
    const generator = spawnSync(process.execPath, ["scripts/generate-agent-manifest.mjs"], { cwd, encoding: "utf8" });
    assert.equal(generator.status, 1);
    assert.match(generator.stderr, error);
    assert.equal(existsSync(join(cwd, "apps/agent-mcp/src/generated/data.json")), false);
  });
}
