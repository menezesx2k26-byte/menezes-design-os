import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sources = JSON.parse(readFileSync(resolve(root, "design-intelligence/sources.json"), "utf8")).sources;
export const routes = Object.freeze({
  strategy: ["UI/UX Pro Max", "GetDesign.md", "Taste Skill"],
  foundation: ["shadcn/ui", "UI/UX Pro Max"],
  motion: ["Emil Kowalski", "React Bits"],
  sections: ["21st.dev", "Taste Skill"],
  critique: ["Impeccable", "UI/UX Pro Max"],
  accessibility: ["Impeccable", "shadcn/ui"],
});
export function resolveRoute(need) {
  if (!Object.hasOwn(routes, need)) throw new Error("Unknown need: " + need);
  return routes[need].map(name => {
    const matches = sources.filter(source => source.name === name);
    if (matches.length === 0) throw new Error("Unresolved source: " + name);
    if (matches.length > 1) throw new Error("Ambiguous source: " + name);
    const [source] = matches;
    return { name, url: source.repo ?? source.url, role: source.role, license: source.license };
  });
}
const invoked = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) {
  const args = process.argv.slice(2);
  const at = args.indexOf("--need");
  const need = at >= 0 ? args[at + 1] : "";
  if (!need || !Object.hasOwn(routes, need)) {
    console.error("Usage: node scripts/design-route.mjs --need " + Object.keys(routes).join("|"));
    process.exitCode = 2;
  } else {
    const result = { need, routing: resolveRoute(need), policy: "reference-only; specialist selected on demand by frontend-director; no installation or redistribution" };
    if (args.includes("--json")) console.log(JSON.stringify(result, null, 2));
    else for (const item of result.routing) console.log(item.name + ": " + item.url + " [" + item.license + "]");
  }
}
