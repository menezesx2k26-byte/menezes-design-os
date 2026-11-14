import test from "node:test";
import assert from "node:assert/strict";
import { routes, resolveRoute } from "./design-route.mjs";
test("routing has all six scenarios and no unresolved external URLs", () => {
  assert.deepEqual(Object.keys(routes), ["strategy", "foundation", "motion", "sections", "critique", "accessibility"]);
  for (const need of Object.keys(routes)) {
    const entries = resolveRoute(need);
    assert.ok(entries.length > 0 && entries.length <= 3);
    for (const entry of entries) assert.match(entry.url, /^https:\/\//);
  }
});
test("design intelligence and upstream candidates are selected on demand", () => {
  assert.deepEqual(resolveRoute("strategy").map(x=>x.name), ["UI/UX Pro Max", "GetDesign.md", "Taste Skill"]);
  assert.deepEqual(resolveRoute("motion").map(x=>x.name), ["Emil Kowalski", "React Bits"]);
  assert.throws(()=>resolveRoute("__proto__"), /Unknown need/);
});
