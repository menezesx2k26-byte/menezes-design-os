import {serveStdio} from "@modelcontextprotocol/server/stdio";
import {makeMcpServer} from "./factory.mjs";

// stdout is exclusively the MCP JSON-RPC channel.
// Access through the VPS is constrained by a forced-command SSH principal.
serveStdio(makeMcpServer);
