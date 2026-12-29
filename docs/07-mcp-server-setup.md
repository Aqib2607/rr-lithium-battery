# 07. Wire Up an MCP Server — Development-Time Tooling Only

> **Critical Architectural Decision:** **RR Lithium Battery's production runtime does NOT need an MCP server.** Customers and admins interact over standard REST HTTPS (`/api/v1/*`). MCP is evaluated strictly as an optional **local developer-assistant workflow** inside Antigravity IDE / VS Code.

---

## 1. Official / Well-Maintained Existing Servers (Verify Exact Package Names & Versions Before Installing)

Do **not** scaffold a custom MCP server unless an official server cannot cover the job. Evaluate these maintained options before installing (confirm current npm/GitHub versions at `A0` — zero unverified versions invented here):

| MCP Need | Official / Maintained Source | Scope / Should We Enable? |
| :--- | :--- | :--- |
| **Browser / E2E Inspection** | Microsoft **Playwright MCP** (`@playwright/mcp` — verify current release on GitHub `microsoft/playwright-mcp`) | **Optional (Recommended in Week 4)** — inspecting responsive layouts, EN/BN conjunct rendering, and verifying unhappy-path flows visually |
| **GitHub PR / Issues / CI** | Official **GitHub MCP Server** (`github/github-mcp-server`) | **Optional** — read PR checks and CI logs via `GITHUB_PERSONAL_ACCESS_TOKEN` |
| **Local Read-Only DB Inspection** | Community MySQL read-only MCP *(verify maintenance & CVE status first)* | **Optional / Caution** — strictly read-only dev/local user (`SELECT` only on `rrlb_dev`), **NEVER connected to production DB** |
| **Filesystem** | Official `@modelcontextprotocol/server-filesystem` *(verify)* | **Usually redundant** — Antigravity IDE / VS Code agents already inspect workspace files natively |
| **Custom RR MCP Server** | None needed | **Not Applicable in Phase 1** (defer to Phase 2 only if building an internal AI support/case-study ops agent) |

## 2. Scoped Project Config Template (`.mcp.json` — Add Secrets via ENV VARS Only)

Commit **only** `.mcp.example.json` (or ensure `.mcp.json` is `.gitignore`d if it holds any machine-specific paths). **Never hardcode tokens, passwords, or DSNs.**

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest", "--headless"],
      "env": {}
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "${GITHUB_PAT_SCOPED_READ}"
      }
    }
  }
}
```

> **Note:** Check the exact current package name/command format inside each official repository's README right before installation (`@modelcontextprotocol/server-github` vs Go/Docker `github-mcp-server`) because MCP ecosystem packaging evolves rapidly.

## 3. Minimal Tool Allowlist (Least Privilege)

Enable **only** the tools actually needed:
- **Playwright MCP:** `browser_navigate`, `browser_snapshot`, `browser_click`, `browser_type`, `browser_take_screenshot`, `browser_console_messages`. *(Disable arbitrary file downloads outside repo scratch dir.)*
- **GitHub MCP:** Read-only repo/PR/workflow-run inspection (`get_file_contents`, `list_pull_requests`, `get_pull_request_status`) — avoid destructive merge/delete tools.
- **MySQL MCP (if ever added):** Strictly `query_read_only` connected to a dedicated `rrlb_ro@127.0.0.1` user granted `SELECT` only on `rrlb_dev`.

## 4. Environment Variables Required (Names Only — Never Commit Values)

- `GITHUB_PAT_SCOPED_READ` — fine-grained GitHub PAT, scoped exclusively to the RR Lithium Battery repository (read-only metadata/actions/PRs).
- `MCP_DEV_DB_HOST`, `MCP_DEV_DB_PORT`, `MCP_DEV_DB_NAME`, `MCP_DEV_DB_USER`, `MCP_DEV_DB_PASSWORD` — local dev read-only credentials only *(if MySQL MCP enabled)*.

## 5. End-to-End Verification Checklist

1. Confirm MCP server connects in Antigravity IDE / VS Code MCP panel with zero auth errors.
2. Call **one** safe read-only tool end to end (e.g., Playwright `browser_navigate` to `http://localhost:5173/bn` → `browser_snapshot`, verify console shows zero errors).
3. Run `git status` and confirm zero secrets were written into tracked JSON/config files.
4. Record the verified tool list and output snippet in `docs/memory.md`.

## 6. One-Line Tool Index (For Future Agent Sessions)

- `playwright.browser_navigate` — Open local dev/staging route (`localhost:5173`) to inspect real DOM and console state.
- `playwright.browser_snapshot` — Read accessibility tree (roles/labels) to verify WCAG 2.2 AA and pick Playwright selectors.
- `playwright.browser_take_screenshot` — Capture visual evidence of EN/BN typography, Sunvane spacing, and mobile breakpoints.
- `playwright.browser_console_messages` — Check runtime JS/CORS/CSRF errors after wiring API calls.
- `github.list_pull_requests` — Check open PR status on `agent/rr-lithium-battery`.
- `github.get_pull_request_status` — Confirm CI lint/test/E2E checks before requesting merge approval.
