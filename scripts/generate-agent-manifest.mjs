import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { themes } from "../packages/tokens/src/index.js";
import { resolveRoute, routes } from "./design-route.mjs";

for (const need of Object.keys(routes)) resolveRoute(need);

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const read=(path)=>readFileSync(resolve(root,path),"utf8");
const json=(path)=>JSON.parse(read(path));
const registry=json("registry/registry.json");
const sources=json("design-intelligence/sources.json").sources;
const components=[
  {name:"design-button",path:"packages/ui/src/DesignButton.tsx",description:"Owned accessible React button",usage:'import { DesignButton } from "@menezes-design/ui";'},
  {name:"design-panel",path:"packages/ui/src/DesignPanel.tsx",description:"Owned semantic surface wrapper",usage:'import { DesignPanel } from "@menezes-design/ui";'},
  {name:"editorial-hero",path:"packages/blocks/src/EditorialHero.tsx",description:"Owned composition block",usage:'import { EditorialHero } from "@menezes-design/blocks";'}
];
for(const item of components){
  item.source=read(item.path);
  if(item.source.length>18000)throw Error("Component exceeds safe source size: "+item.name);
  if(!item.source.includes("export"))throw Error("Component without export: "+item.path);
}
const manifest={
  schemaVersion:1,
  name:"menezes-design-os",
  version:json("package.json").version,
  authority:"ops-codex-os/frontend-director",
  policy:"Private source exposed to authenticated callers only; external libraries are references, not vendored or installed",
  themes,
  themeCss:read("packages/tokens/src/themes.css"),
  motionCss:read("packages/motion/src/motion.css"),
  uiCss:read("packages/ui/src/styles.css"),
  blocksCss:read("packages/blocks/src/styles.css"),
  components,
  sources:sources.map(s=>({name:s.name,url:s.repo??s.url,role:s.role,license:s.license})),
  routes,
  registry:registry.items.map(({name,type,title,description})=>({name,type,title,description})),
  qualityGates:["functional","desktop","mobile","keyboard","contrast","reduced_motion","performance","visual_regression","license_provenance","rollback"]
};
const out=resolve(root,"apps/agent-mcp/src/generated/data.json");
mkdirSync(dirname(out),{recursive:true});
writeFileSync(out,JSON.stringify(manifest,null,2)+"\n","utf8");
console.log("Agent manifest generated",{components:components.length,sources:sources.length,types:Object.keys(themes).length});
