import {McpServer} from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import {data,routeSkill,themeTokens,listAssets,componentSource,qualityAudit,makePlan,qualityCriteria} from "./operations.mjs";

const respond=value=>({content:[{type:"text",text:JSON.stringify(value)}],structuredContent:value});
export const toolNames=["design_route","design_tokens","design_catalog","design_component","design_quality_audit","design_quality_criteria","design_plan"];

export function makeMcpServer(){
  const server=new McpServer({name:"menezes-design-os",version:data.version},{capabilities:{tools:{}}});
  server.registerTool("design_route",{description:"Choose relevant UI/UX specialist sources for a specific design need, respecting existing frontend-director and license constraints",inputSchema:z.object({
    need:z.enum(["strategy","foundation","motion","sections","critique","accessibility"]),
    framework:z.string().max(80).optional()
  }),annotations:{readOnlyHint:true}},async ({need,framework})=>respond(routeSkill(need,framework)));
  server.registerTool("design_tokens",{description:"Return real semantic CSS tokens and a product-independent named theme from the Design OS monorepo",inputSchema:z.object({
    theme:z.enum(["orbit","atelier","civic","ritual"])
  }),annotations:{readOnlyHint:true}},async ({theme})=>respond(themeTokens(theme)));
  server.registerTool("design_catalog",{description:"Search available owned primitives and curated third-party references without installing or redistributing them",inputSchema:z.object({
    query:z.string().max(100).optional()
  }),annotations:{readOnlyHint:true}},async ({query})=>respond(listAssets(query)));
  server.registerTool("design_component",{description:"Retrieve allowlisted ORIGINAL source and CSS of one owned Design OS React primitive for authorized agent integration",inputSchema:z.object({
    name:z.enum(["design-button","design-panel","editorial-hero"])
  }),annotations:{readOnlyHint:true}},async ({name})=>respond(componentSource(name)));
  server.registerTool("design_quality_audit",{description:"Evaluate supplied test evidence using fail-closed functional, visual, accessibility, performance, provenance and rollback gates. Unknown gates block approval",inputSchema:z.object({
    checks:z.object({
      functional:z.enum(["pass","fail","unknown"]).optional(),
      desktop:z.enum(["pass","fail","unknown"]).optional(),
      mobile:z.enum(["pass","fail","unknown"]).optional(),
      keyboard:z.enum(["pass","fail","unknown"]).optional(),
      contrast:z.enum(["pass","fail","unknown"]).optional(),
      reduced_motion:z.enum(["pass","fail","unknown"]).optional(),
      performance:z.enum(["pass","fail","unknown"]).optional(),
      visual_regression:z.enum(["pass","fail","unknown"]).optional(),
      license_provenance:z.enum(["pass","fail","unknown"]).optional(),
      rollback:z.enum(["pass","fail","unknown"]).optional()
    }).strict()
  }),annotations:{readOnlyHint:true}},async ({checks})=>respond(qualityAudit(checks)));
  server.registerTool("design_quality_criteria",{description:"Get actionable design engineering gates that agents should test instead of claiming visual conformance without evidence",annotations:{readOnlyHint:true}},async ()=>respond(qualityCriteria()));
  server.registerTool("design_plan",{description:"Create a bounded, stack-aware UI implementation checklist and specialist recommendation while preserving project-specific constraints",inputSchema:z.object({
    product:z.string().min(1).max(100),
    goal:z.string().min(1).max(1500),
    framework:z.string().max(80).optional(),
    kind:z.enum(["application","dashboard","landing","editorial","mobile"]).optional(),
    constraints:z.array(z.string().min(1).max(240)).max(12).optional()
  }),annotations:{readOnlyHint:true}},async args=>respond(makePlan({...args,constraints:args.constraints??[]})));
  return server;
}
