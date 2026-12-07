import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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
