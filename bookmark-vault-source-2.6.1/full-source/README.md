# Bookmark Vault 2.0 - Firefox Power Organizer

A local-first Firefox bookmark command center. It uses Firefox's native bookmark database for links and `browser.storage.local` for Vault metadata.

## Included in 2.0

### Core library
- Full-page dashboard, grid/compact/table layouts, live search and sort
- Native bookmark and folder create/edit/move/delete
- Tags, notes, descriptions, favorites, priority and reading-list state
- Recently added, favorites, untagged, duplicate, reading-room and health-issue views
- Bulk move, tag, reading-list and delete actions
- URL inbox that extracts URLs from pasted text and skips normalized duplicates
- Search operators: `tag:`, `domain:`, `folder:`, `after:`, `before:`, `is:favorite`, `is:broken`, `is:reading`, `is:archived`

### Knowledge workspace
- Custom collections with descriptions and bookmark ID membership
- Tag-based relationship graph
- Analytics: totals, domains, tags, favorites, reading queue and duplicate candidates
- Local rule builder: domain/keyword conditions with tag, reading-list or favorite actions
- Rules can be run on demand
- Reading room
- Metadata snapshots and notes

### Maintenance and power tools
- URL normalization (removes common tracking parameters and fragments)
- Duplicate candidate detection using normalized URLs
- Best-effort link health scan (CORS may make some results inconclusive)
- Developer resource detection for GitHub, npm, PyPI, Stack Overflow and MDN
- Recent Firefox history insights (queried only when opened)
- Import Firefox HTML, Vault JSON, CSV and newline-separated URL text
- Export JSON including bookmarks, metadata, collections, automation rules, RSS feed URLs and settings

## Install the Firefox extension (normal users)

**Node.js is not required.** Once published, install Bookmark Vault directly from its Firefox Add-ons Store listing using Firefox's **Add to Firefox** button. The extension runs inside Firefox and stores bookmarks in Firefox's native bookmark database.

For testing before the store listing is available, load the unpacked extension through `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on…** → select `manifest.json`. Temporary developer installs are removed when Firefox restarts.

The ZIP prepared for Mozilla review contains the Firefox extension itself. Mozilla must review/sign the add-on before a public store installation link can be offered; building this package does not publish it automatically.

### Optional MCP integration (advanced; not needed to install or use Vault)

MCP is an optional companion integration for AI clients. Firefox WebExtensions cannot launch a Node.js process or expose an MCP stdio server on their own, so MCP requires a separate companion process or a separately hosted service. The companion is distributed separately from the normal Firefox extension package. Only users who want MCP need Node.js 20+ and the companion package. The Vault dashboard must remain open while the local companion is exchanging live bookmark data with the extension.

The optional companion supports MCP stdio tools and a basic reverse-MCP HTTP JSON-RPC connector. Its reverse connector is not a full general-purpose Streamable HTTP MCP transport; remote compatibility depends on the endpoint. See the companion package's README for setup.

## Privacy and implementation notes
- Bookmark records remain in Firefox's native bookmark database.
- Vault metadata remains in Firefox local storage.
- No account, backend, telemetry or AI service is configured.
- Firefox history is queried only when the History Insights view is opened.
- A link health scan contacts the destination websites. Cross-origin restrictions can prevent status inspection, so results may be inconclusive.
- The archive snapshot currently preserves URL/title/time/notes metadata, not full webpage HTML or images.
- RSS feed URLs can be stored, but feed retrieval/rendering is not implemented.
- Ollama, cloud AI, Wayback API automation, reputation APIs, price tracking, PDF extraction, cross-device sync, and external sharing need separate integrations/services and are not claimed as active.
- The knowledge graph currently visualizes tag frequency/relationships, not a semantic AI graph.
- Automation rules run when the user explicitly clicks **Run rules now**; no background scheduler is enabled.

## Compatibility
Manifest V3, Firefox WebExtensions APIs. The extension requests bookmarks, storage, tabs, history and contextMenus permissions. No context-menu entries are currently registered; that permission is reserved for the next integration pass.

## Selection and bulk moving (2.0.1)

- Turn on **Select** to reveal individual checkboxes in card, compact, and table layouts.
- **Select visible** selects the current view after its active search and filters.
- **Select entire library** selects every bookmark in Firefox, not just the current page/view.
- **Move selected to…** moves the selected bookmarks into a chosen Firefox bookmark folder.
- **Auto-move all** moves every bookmark in the entire Firefox bookmark tree into one chosen destination folder, regardless of its current folder or nesting. Existing folders are left in place (they may become empty); the bookmarks themselves are moved. The operation asks for confirmation before proceeding.


## Folder management and credits

- Create folders and nested folders from the FOLDERS section. When a folder is selected, the new-folder dialog defaults to creating a subfolder inside it.
- Rename folders with the pencil control shown when hovering over a folder.
- Remove folders with the × control. To prevent accidental data loss, removing a folder moves its immediate contents (including nested folders and bookmarks) into its parent folder before removing the now-empty folder.
- The primary **Bookmarks · All** view displays the complete bookmark library. **Recently added** remains a separate view.

**Made by NEUROSYN TECH**  
**A SYNOVA MEDIA CREATION**  
[SYNOVAMEDIA.COM](https://synovamedia.com)  
[CONTACT@LILSYNN.COM](mailto:contact@lilsynn.com)


## Version 2.2.0 update
- Duplicate view now groups only exact canonical URL matches. It preserves paths, query strings, and fragments, avoiding false positives from shared domains, similar titles, or tracking-parameter variants.
- Duplicate groups display the exact URL and copy count. Non-duplicate bookmarks are excluded.
- Publisher credit is displayed in the dashboard header and footer, and in the extension popup.


## Version 2.3.0 additions
- Expanded sorting: recently added/newest created, oldest created, title A–Z/Z–A, domain, folder, URL and priority. Firefox's native `dateAdded` is used as the creation date.
- AI & API settings for OpenAI-compatible chat completion endpoints, Ollama's OpenAI-compatible endpoint, and custom/self-hosted providers.
- Test connection and per-bookmark AI tag/summary suggestions. AI actions are manual; no background AI calls occur.
- Firefox asks for optional host access when connecting to an endpoint.
- Feature Lab includes 75 additional expansion candidates across organization, search, bookmark actions, research, link intelligence, Firefox integration, AI and privacy. These are a roadmap catalog, not falsely presented as implemented.
- API keys are stored in Firefox extension local storage and are not encrypted by this extension.


### Version 2.3.2 duplicate detection correction
Duplicate detection now compares the complete stored HTTP(S) URL string character-for-character. Bookmark titles are never used. Invalid or non-HTTP(S) URLs are excluded, and duplicate analytics uses the same strict algorithm as the Duplicates view.


## Version 2.4.0 reliability and bug-fix release

### Duplicate detection correction
- The Duplicates view now obtains its candidates from the same `Map`-based exact-URL grouping function used by the duplicate report and bulk selection. It no longer uses the legacy object-key counter, which could coerce a `null` duplicate key into the literal key `"null"` and incorrectly group unrelated invalid/non-web URLs.
- Duplicate matching compares the stored URL string exactly (case and whitespace included), after validating it is a valid HTTP(S) URL. Titles, hostnames, and normalized URL variants are never used.
- The report distinguishes duplicate groups, bookmarks inside groups, extra copies beyond one retained copy, and bookmarks outside duplicate groups. Each group displays its exact URL, Firefox bookmark IDs and folder locations.
- Search/tag filters retain complete duplicate groups when any member matches. **Select all duplicates** always selects only the exact duplicate bookmark IDs across the whole library.

### Reliability fixes
- Folder sidebar counts are recursive; opening a folder includes bookmarks in nested subfolders.
- Folder destination menus include Firefox's Bookmarks Toolbar, Bookmarks Menu, Other Bookmarks, Mobile Bookmarks and user folders. New folders default to Other Bookmarks.
- Folder removal catches failures and does not remove the folder unless its children were moved successfully.
- Bulk delete reports partial failures and only removes metadata for bookmarks actually deleted. Bulk move validates selected IDs.
- URL normalization now shows a preview and requires an explicit acknowledgement before changing URLs.
- Save-tab and URL-inbox duplicate checks use exact stored URL strings, not normalized URLs.
- CSV import supports quoted fields and commas/newlines inside quoted values. JSON restore remaps metadata IDs, restores folder paths and accepts Firefox-style bookmark JSON. HTML import reads nested Firefox bookmark folders.
- Export offers full JSON backup, HTML, CSV and Markdown. JSON includes bookmark metadata and folder paths.
- Link health scans process the full library and classify browser/CORS/network failures as inconclusive rather than broken.
- AI note sharing is opt-in per bookmark. AI response parsing tolerates fenced JSON and validates summary/tag types.
- While the dashboard is open, native Firefox bookmark create/change/move/remove events refresh the displayed library.

### Known platform limitations
- Link-health checks are best-effort from the extension page; CORS, DNS, TLS, timeouts, bot protections and sites rejecting HEAD requests can make a live site appear inconclusive. Only HTTP 404 is marked broken by this scan.
- HTML and CSV exports are interchange formats; JSON is the full-fidelity Vault backup. HTML export is a flat link list and does not preserve empty folder structures.
- Firefox local extension storage does not encrypt API keys.
- Full-page web archives, RSS fetching, scheduled background automation, cross-device sync and remote reputation checks remain unavailable unless separately implemented with suitable permissions/services.
- Firefox context-menu actions now save the current page or a clicked link directly to Other Bookmarks, skipping exact URL matches. The Ctrl+Shift+K extension command opens the Vault dashboard.
- The popup's Save current tab action now checks exact URL matches first and reports already-saved pages instead of creating another copy.


### Version 2.5.0 duplicate audit correction
- Duplicate matching compares exact stored URL strings across all valid absolute URL schemes; titles are never considered and URLs are never normalized.
- The action button now selects only EXTRA copies. One deterministic keeper (oldest `dateAdded`, then stable ID) remains unselected in every duplicate group. Unique bookmarks are also excluded.
- Added a full JSON duplicate audit export containing every exact URL, keeper ID, extra-copy IDs, titles, folder paths and saved dates.
- The report distinguishes groups, all bookmarks in groups, extra copies that could be removed, and bookmarks outside duplicate groups.

## Version 2.6.0: MCP + Feature Workbench

### MCP server and reverse MCP client

This package includes `mcp-server.mjs`, a dependency-free Node.js companion implementing MCP JSON-RPC over stdio. It exposes `vault_status`, `search_bookmarks`, `list_bookmarks`, `find_duplicates`, `export_library`, `create_bookmark`, `update_bookmark`, `delete_bookmark`, `move_bookmark`, and `set_bookmark_metadata`.

The companion starts a loopback-only HTTP bridge on `127.0.0.1:37651`. Keep the Firefox dashboard open: it publishes the current bookmark snapshot and polls for queued write operations. The bridge does not expose a public network listener. Run `start-mcp-server.bat` on Windows, then register `mcp-server.mjs` as a stdio MCP server in your MCP host. Node.js 20+ is recommended.

Reverse MCP mode connects outward to a remote MCP endpoint using `--remote URL` and optional `--token TOKEN`. Example:

`node mcp-server.mjs --remote https://your-mcp-host.example/mcp --token YOUR_TOKEN`

Remote discovery is exposed in the dashboard's MCP section. Remote server compatibility depends on its Streamable HTTP JSON-RPC behavior and authentication requirements. The bundled reverse connector is a basic HTTP JSON-RPC client, not a full general-purpose MCP transport implementation.

### Feature Workbench

The former 75-item idea-only display is replaced with an executable workbench. Its 75 entries launch corresponding local workflows across organization, search, bookmark actions, research, link intelligence, Firefox integration, AI/integrations, and backup. A number of concepts depend on external services or Firefox API limitations; those entries open the closest supported workflow or explain the dependency rather than claiming a remote integration is active.

### MCP safety

MCP deletion requires `confirm: true`. MCP write commands require the dashboard to be open and are acknowledged by the extension. The companion only binds to loopback. Treat any remote MCP endpoint and bearer token as sensitive; do not pass credentials to untrusted servers.
