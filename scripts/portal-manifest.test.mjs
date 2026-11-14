import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
execFileSync(process.execPath,["scripts/generate-portal-manifest.mjs"],{stdio:"ignore"});
const portal = JSON.parse(readFileSync("apps/catalog/src/generated/system.json","utf8"));
test("site derives metadata from six actual workspaces",()=>{
  assert.equal(portal.workspaces.length,6);
  assert.deepEqual(portal.workspaces.map(w=>w.id),["tokens","ui","motion","blocks","catalog","storybook"]);
  assert.equal(portal.themes.length,4);
  assert.equal(portal.sources.length,8);
  assert.ok(portal.registry.length>=1);
});
test("private boundaries never claim source or registry is public",()=>{
  assert.deepEqual(portal.privacy,{catalog:"public",source:"private",registry:"private",storybook:"private"});
  for(const x of portal.sources) assert.ok(x.url.startsWith("https://"));
  for(const x of portal.routes) for(const name of x.specialists) assert.ok(portal.sources.some(s=>s.name===name));
});
