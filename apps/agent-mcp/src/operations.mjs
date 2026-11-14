import manifest from "./generated/data.json" with { type:"json" };

export const data=manifest;
export const qualityDefinitions=Object.freeze({
  functional:"Preserve real navigation, states, APIs, and business contracts; verify with repeatable tests",
  desktop:"Inspect actual rendered screen at 1280px or larger; no clipped content or unintentional horizontal overflow",
  mobile:"Inspect 360px and 390px viewports; touch targets, overflow and responsive composition",
  keyboard:"Keyboard-only Tab/Shift+Tab/Enter/Escape, visible focus, labels and semantic headings",
  contrast:"Measured text and non-text contrast against WCAG AA where applicable; never infer from palette alone",
  reduced_motion:"Reduced-motion media query honored, animations convey purpose and never block functionality",
  performance:"Measured bundle, runtime behavior, hydration and animation impact when changed; document budgets",
  visual_regression:"Compare real screenshots with accepted baseline at desktop and mobile widths",
  license_provenance:"Confirm source origin and license for each adopted asset; never copy restricted upstream libraries",
  rollback:"Versioned reproducible release and evidence that previous build can be restored"
});
function assertNonempty(value,label,max=1500){
  if(typeof value!=="string"||!value.trim()||value.length>max)throw Error(label+" must be a non-empty bounded string");
  return value.trim();
}
function assertKey(list,key,label){if(!Object.hasOwn(list,key))throw Error("Unknown "+label+": "+String(key));}
export function routeSkill(need,framework=""){
  assertKey(data.routes,need,"route");
  const sources=data.routes[need].map(name=>{
    const s=data.sources.find(x=>x.name===name);
    if(!s)throw Error("Unresolved catalog source "+name);
    return s;
  });
  return {
    kind:"skill_route",need,framework:String(framework).slice(0,80),director:data.authority,
    lead:sources[0],support:sources.slice(1),
    constraints:["Inspect existing code and visual identity first","Sources are links, not installed packages","Verify actual license and framework compatibility","Use at most one lead plus two specialists","Require rendered plus functional evidence"]
  };
}
export function themeTokens(theme){
  assertKey(data.themes,theme,"theme");
  return {kind:"design_tokens",theme,attributes:data.themes[theme],css:data.themeCss,
    usage:'Set data-design-theme="'+theme+'" on a containing element; import @menezes-design/tokens/themes.css',
    warning:"Theme metadata is not contrast certification; measure in the target UI"};
}
export function listAssets(query=""){
  const q=String(query).slice(0,100).toLowerCase();
  return {kind:"asset_catalog",version:data.version,
    components:data.components.map(({name,description,usage})=>({name,description,usage})).filter(x=>(x.name+" "+x.description).toLowerCase().includes(q)),
    themes:Object.keys(data.themes),
    sources:data.sources.filter(x=>(x.name+" "+x.role).toLowerCase().includes(q)),
    provenance:"Owned components only; external sources are reference links"};
}
export function componentSource(name){
  const item=data.components.find(x=>x.name===name);
  if(!item)throw Error("Unknown owned component: "+String(name));
  const css=name==="editorial-hero"?data.blocksCss:data.uiCss;
  return {kind:"owned_component",name:item.name,description:item.description,usage:item.usage,
    source:item.source,styles:css,themeCss:data.themeCss,
    provenance:"Menezes Design OS owned source",distribution:"For authorized agent integration only; release consumers require versioned package and compatibility checks"};
}
export function qualityAudit(checks){
  if(checks===null||typeof checks!=="object"||Array.isArray(checks))throw Error("checks must be a mapping");
  for(const [key,val] of Object.entries(checks)){
    assertKey(qualityDefinitions,key,"quality gate");
    if(!["pass","fail","unknown"].includes(val))throw Error("Invalid gate result for "+key);
  }
  const gates=Object.entries(qualityDefinitions).map(([id,criterion])=>({
    id,criterion,status:checks[id]??"unknown"
  }));
  const failed=gates.filter(x=>x.status==="fail");
  const unknown=gates.filter(x=>x.status==="unknown");
  return {kind:"quality_gate",verdict:failed.length||unknown.length?"BLOCKED":"APPROVED",
    summary:{passed:gates.length-failed.length-unknown.length,failed:failed.length,unknown:unknown.length,total:gates.length},
    gates,actions:[...failed,...unknown].map(x=>({gate:x.id,action:x.criterion})),
    warning:"Client-supplied checks are claims, not independently measured evidence. Collect logs/screenshots."};
}
const playbooks={
  application:["Map user journeys and existing components","Use semantic tokens, reusable form states and accessibility-first navigation","Validate business-critical interactions and empty/loading/error states"],
  dashboard:["Identify high-signal tasks and chart semantics","Design density, filters and meaningful status, not dashboard decoration","Verify keyboard data controls and small-screen prioritization"],
  landing:["Identify real audience, message and conversion path","Compose responsive narrative using semantic HTML and authentic evidence","Measure LCP/CLS and contrast without gratuitous shader effects"],
  editorial:["Protect photographs/content and reading hierarchy","Use responsive image/layout and minimal purposeful motion","Check media dimensions, crop, accessibility and provenance"],
  mobile:["Inspect mobile-first constraints and touch targets","Use progressive feedback and reduced-motion-safe interaction","Validate 360/390px, offline/loading/notification states"]
};
export function makePlan({product,goal,framework="unspecified",kind="application",constraints=[]}){
  assertNonempty(product,"product",100);assertNonempty(goal,"goal",1500);
  assertKey(playbooks,kind,"project kind");
  const cleanConstraints=constraints.map(x=>assertNonempty(x,"constraint",240)).slice(0,12);
  const lead=kind==="editorial"?"strategy":kind==="landing"?"sections":kind==="mobile"?"motion":"foundation";
  return {kind:"implementation_plan",product,goal,framework,projectKind:kind,director:data.authority,
    recommended:routeSkill(lead,framework),
    steps:["Inspect current repository and running product before writing code","Define one unique design thesis and preserve existing brand",
      ...playbooks[kind],"Reuse owned primitives if stack-compatible, never transplant blindly",
      "Run typecheck/build/unit, rendered desktop/mobile, keyboard/contrast and regression checks",
      "Record evidence, commit in isolated branch and prepare rollback"],
    preserve:cleanConstraints,quality:qualityAudit({}),publication:"Do not deploy or modify private products without project-specific gates"};
}
export function qualityCriteria(){return {kind:"quality_definition",criteria:qualityDefinitions};}
