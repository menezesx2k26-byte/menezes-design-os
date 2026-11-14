import {createServer} from "node:http";
import {createHash, timingSafeEqual} from "node:crypto";
import {readFileSync} from "node:fs";
import {createMcpHandler} from "@modelcontextprotocol/server";
import {toNodeHandler} from "@modelcontextprotocol/node";
import {makeMcpServer,toolNames} from "./factory.mjs";

const tokenPath=process.env.DESIGN_OS_TOKEN_FILE;
if(!tokenPath)throw Error("DESIGN_OS_TOKEN_FILE is required");
const secret=readFileSync(tokenPath,"utf8").trim();
if(secret.length<48||secret.length>128)throw Error("Token file has invalid length");
const expected=createHash("sha256").update(secret).digest();
const port=Number(process.env.PORT??3041);
if(!Number.isInteger(port)||port<1||port>65535)throw Error("Invalid PORT");
const hostname=process.env.DESIGN_OS_PUBLIC_HOST??"design.menezesdev.tech";
const origins=new Set(["https://"+hostname]);
const allowedHosts=new Set([hostname,"127.0.0.1","localhost"]);
const handler=createMcpHandler(makeMcpServer,{responseMode:"json"});
const nodeHandler=toNodeHandler(handler);
const counters=new Map();
function allowRequest(){
  const now=Math.floor(Date.now()/60000);
  for(const key of counters.keys())if(key<now-1)counters.delete(key);
  const count=counters.get(now)??0;
  if(count>=120)return false;
  counters.set(now,count+1);
  return true;
}
function authorized(req){
  const header=req.headers.authorization;
  if(typeof header!=="string"||!/^Bearer [A-Za-z0-9_-]{48,128}$/.test(header))return false;
  const candidate=createHash("sha256").update(header.slice(7)).digest();
  return timingSafeEqual(candidate,expected);
}
function json(res,status,body){
  res.writeHead(status,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});
  res.end(JSON.stringify(body));
}
const http=createServer({maxHeaderSize:8192},(req,res)=>{
  const url=new URL(req.url??"/","http://localhost");
  const host=String(req.headers.host??"").split(":")[0].toLowerCase();
  const origin=req.headers.origin;
  if(!allowedHosts.has(host)||(typeof origin==="string"&&!origins.has(origin))){
    json(res,403,{error:"forbidden"});return;
  }
  if(url.pathname==="/healthz"&&req.method==="GET"){
    json(res,200,{status:"ok",service:"menezes-design-os-agent-mcp"});return;
  }
  if(url.pathname==="/agent.json"&&req.method==="GET"){
    json(res,200,{name:"Menezes Design OS Agent Tools",mcpUrl:"https://"+hostname+"/mcp",
      protocol:"MCP Streamable HTTP",authorization:"Bearer token required",tools:toolNames,
      capabilities:"Read-only, deterministic design operations; no repository mutation or third-party installation"});return;
  }
  if(url.pathname!=="/mcp"||!["GET","POST","DELETE"].includes(req.method??"")){
    json(res,404,{error:"not_found"});return;
  }
  if(!authorized(req)){
    res.setHeader("WWW-Authenticate",'Bearer realm="menezes-design-os"');
    json(res,401,{error:"unauthorized"});return;
  }
  if(!allowRequest()){
    res.setHeader("Retry-After","60");
    json(res,429,{error:"rate_limited"});return;
  }
  const len=Number(req.headers["content-length"]??0);
  if(!Number.isFinite(len)||len>262144){json(res,413,{error:"payload_too_large"});return;}
  res.setHeader("Cache-Control","no-store");
  void nodeHandler(req,res);
});
http.requestTimeout=15000;
http.headersTimeout=10000;
http.listen(port,"0.0.0.0",()=>console.log("Design OS MCP listening on "+port));
const shutdown=()=>{http.close();void handler.close();};
process.once("SIGINT",shutdown);
process.once("SIGTERM",shutdown);
