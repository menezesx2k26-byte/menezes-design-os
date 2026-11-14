import test from "node:test";
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
execFileSync(process.execPath,["scripts/generate-agent-manifest.mjs"],{stdio:"ignore"});
const {data,routeSkill,themeTokens,listAssets,componentSource,qualityAudit,makePlan}=await import("../apps/agent-mcp/src/operations.mjs");
test("Agent tooling reads real monorepo sources, not placeholders",()=>{
  assert.equal(data.components.length,3);
  assert.equal(data.sources.length,8);
  assert.equal(routeSkill("motion","React").lead.name,"Emil Kowalski");
  assert.equal(themeTokens("civic").theme,"civic");
  assert.match(componentSource("design-button").source,/export function DesignButton/);
  assert.equal(listAssets("React Bits").sources.length,1);
  assert.throws(()=>componentSource("../.env"),/Unknown/);
  assert.throws(()=>routeSkill("__proto__"),/Unknown/);
});
test("Design quality gates fail closed without evidence",()=>{
  const absent=qualityAudit({});
  assert.equal(absent.verdict,"BLOCKED");
  assert.equal(absent.summary.unknown,10);
  assert.equal(qualityAudit({mobile:"fail"}).summary.failed,1);
  assert.equal(qualityAudit(Object.fromEntries(data.qualityGates.map(k=>[k,"pass"]))).verdict,"APPROVED");
  assert.throws(()=>qualityAudit({nonexistent:"pass"}),/Unknown/);
});
test("Design plan is bounded, useful and preserves constraints",()=>{
  const plan=makePlan({product:"Curriculo Flow",goal:"Improve form",framework:"React",kind:"application",constraints:["No deploy"]});
  assert.equal(plan.preserve[0],"No deploy");
  assert.equal(plan.quality.verdict,"BLOCKED");
  assert.ok(plan.steps.length>=7);
  assert.throws(()=>makePlan({product:"",goal:"x",constraints:[]}),/non-empty/);
});
