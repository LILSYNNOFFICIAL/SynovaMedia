BOOKMARK VAULT - OPTIONAL MCP COMPANION

This is NOT required to install or use the normal Firefox extension.
Firefox WebExtensions cannot launch Node.js processes or expose MCP stdio themselves.

Requirements: Node.js 20+

1. Install the Bookmark Vault Firefox extension (separately).
2. Open the Vault dashboard in Firefox.
3. Run start-mcp-server.bat on Windows.
4. Register mcp-server.mjs as an MCP stdio server in your AI client.
5. Keep the Vault dashboard open while using live bookmark tools.

Reverse MCP (optional):
  node mcp-server.mjs --remote https://REMOTE-ENDPOINT --token YOUR_TOKEN

The reverse connector is a basic HTTP JSON-RPC client, not a full general-purpose
Streamable HTTP MCP transport. Remote endpoint compatibility varies.

Security: the local bridge binds to 127.0.0.1. Treat remote endpoints and bearer
tokens as sensitive. MCP delete operations require explicit confirmation.
