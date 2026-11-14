import {readFileSync} from "node:fs";
import assert from "node:assert/strict";

const url=process.env.DESIGN_OS_SMOKE_URL??"https://design.menezesdev.tech/mcp";
const secret=readFileSync(process.env.DESIGN_OS_TOKEN_FILE??"/run/secrets/design-token","utf8").trim();
if(secret.length<48)throw Error("Invalid test credential");
const headers={"Authorization":"Bearer "+secret,"Content-Type":"application/json","Accept":"application/json, text/event-stream"};
async function post(method,params,id=1,extra={}){
  const response=await fetch(url,{method:"POST",headers:{...headers,...extra},
    body:JSON.stringify({jsonrpc:"2.0",id,method,...(params?{params}:{})}),signal:AbortSignal.timeout(10000)});
  const body=await response.text();
  if(response.status===200){
    const parts=body.split("\n").filter(line=>line.startsWith("data: ")).map(line=>line.slice(6));
    return {status:response.status,payload:JSON.parse(parts[0]??body)};
  }
  return {status:response.status,body:body.slice(0,140)};
}
const handshake=await post("initialize",{protocolVersion:"2025-11-25",capabilities:{},clientInfo:{name:"deployment-smoke",version:"1.0.0"}});
assert.equal(handshake.status,200);
assert.equal(handshake.payload.result.serverInfo.name,"menezes-design-os");
const tools=await post("tools/list",undefined,2);
assert.equal(tools.status,200);
assert.ok(tools.payload.result.tools.length>=7);
const route=await post("tools/call",{name:"design_route",arguments:{need:"motion",framework:"React"}},3);
assert.equal(route.status,200);
assert.match(JSON.stringify(route.payload),/Emil Kowalski/);
const gate=await post("tools/call",{name:"design_quality_audit",arguments:{checks:{mobile:"fail"}}},4);
assert.equal(gate.status,200);
assert.match(JSON.stringify(gate.payload),/BLOCKED/);
const badOrigin=await post("initialize",{protocolVersion:"2025-11-25",capabilities:{},clientInfo:{name:"bad",version:"1"}},5,{"Origin":"https://untrusted.invalid"});
assert.equal(badOrigin.status,403);
console.log(JSON.stringify({result:"PASS",transport:"MCP Streamable HTTP",server:"menezes-design-os",tools:tools.payload.result.tools.length,remoteHttps:true,authenticatedHandshake:true,realToolCalls:2,foreignOriginDenied:true}));
