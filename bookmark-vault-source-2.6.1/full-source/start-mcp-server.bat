@echo off
where node >nul 2>nul || (echo Node.js 20+ is required. & pause & exit /b 1)
cd /d "%~dp0"
echo Starting Bookmark Vault MCP companion on localhost:37651
echo Keep this window open while using MCP.
node mcp-server.mjs %*
pause
