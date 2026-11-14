import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { themes } from "../packages/tokens/src/index.js";
import { routes } from "./design-route.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => JSON.parse(readFileSync(resolve(root, path), "utf8"));
const workspaces = [
  ["tokens", "packages/tokens/package.json", "Cores, espaçamento e variáveis semânticas"],
  ["ui", "packages/ui/package.json", "Primitivos React próprios e acessíveis"],
  ["motion", "packages/motion/package.json", "Movimento com suporte a redução"],
  ["blocks", "packages/blocks/package.json", "Composição e seções reutilizáveis"],
  ["catalog", "apps/catalog/package.json", "Portal público integrado"],
  ["storybook", "apps/storybook/package.json", "Documentação visual de desenvolvimento (privada)"],
];
const sources = read("design-intelligence/sources.json").sources;
const registry = read("registry/registry.json").items;
const output = {
  name: "Menezes Design OS",
  version: read("package.json").version,
  repository: "https://github.com/menezesx2k26-byte/menezes-design-os",
  privacy: {catalog: "public", source: "private", registry: "private", storybook: "private"},
  workspaces: workspaces.map(([id,path,description]) => ({id,name:read(path).name,description})),
  themes: Object.entries(themes).map(([id,data]) => ({id,...data})),
  sources: sources.map(({name,repo,url,role,license}) => ({name,url:repo||url,role,license})),
  registry: registry.map(({name,title,description,type})=>({name,title,description,type})),
  routes: Object.entries(routes).map(([need,specialists])=>({need,specialists})),
};
for (const source of output.sources) if (!source.url.startsWith("https://")) throw Error("Invalid source URL");
const path = resolve(root,"apps/catalog/src/generated/system.json");
mkdirSync(dirname(path),{recursive:true});
writeFileSync(path, JSON.stringify(output,null,2)+"\n", "utf8");
console.log("design-os: generated public manifest", {workspaces:output.workspaces.length,sources:output.sources.length,registry:output.registry.length});
