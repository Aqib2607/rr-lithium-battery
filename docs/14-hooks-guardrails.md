# 14. Hooks as Guardrails — AI IDE & Git Safety Automation

**Stack:** React + TypeScript + Vite (`npm`) in `frontend/` · Laravel 12 (`composer` / PHP) in `backend/`.  
**Design Rule:** Every hook script is **under 20 lines**, exits **non-zero** with a clear actionable message, and runs fast. Verify exact hook configuration keys against the active version of your IDE / agent harness before enabling.

---

## 1. Hook Inventory

| Event | Purpose | Protected / Checked Targets |
| :--- | :--- | :--- |
| **`PreToolUse`** | Block accidental edits to protected paths | `.env*` (except `.env.example`), committed `backend/database/migrations/*`, `frontend/public/_headers`, `wrangler.toml`, `node_modules/`, `vendor/`, `.git/`, `dist/`, `build/` |
| **`PostToolUse`** | Fast lint + typecheck feedback after every edit | `.ts/.tsx` → `tsc --noEmit` + `eslint`; `.php` → `php -l` + `pint --test` |
| **`Stop`** | Run fast test suite before ending agent session | `npm run test` + `php artisan test` |
| **`Notification`** | Alert developer when agent needs sign-off/input | Terminal bell / desktop toast or optional `$SLACK_WEBHOOK_URL` *(env var only — never hardcoded!)* |

---

## 2. Hook Scripts (Each < 20 Lines — Save Under `.AI/hooks/`)

### `.AI/hooks/pre-protect-paths.sh` (16 lines)
```bash
#!/usr/bin/env bash
set -euo pipefail
TARGET="${1:-}"
BLOCKED='(^|/)\.env(\.[^e]|$)|node_modules/|vendor/|\.git/|(^|/)dist/|(^|/)build/|wrangler\.toml|public/_headers'
if [[ "$TARGET" =~ $BLOCKED ]]; then
  echo "BLOCKED: '$TARGET' is a protected path. Request explicit owner sign-off first." >&2
  exit 2
fi
if [[ "$TARGET" == *database/migrations/* ]] && git ls-files --error-unmatch "$TARGET" >/dev/null 2>&1; then
  echo "BLOCKED: '$TARGET' is a committed migration. Create a new forward migration instead." >&2
  exit 2
fi
exit 0
```

### `.AI/hooks/post-lint-typecheck.sh` (17 lines)
```bash
#!/usr/bin/env bash
set -euo pipefail
FILE="${1:-}"
if [[ "$FILE" == frontend/*.ts || "$FILE" == frontend/*.tsx ]]; then
  (cd frontend && npx eslint "$FILE" --max-warnings=0 && npx tsc --noEmit) || {
    echo "FIX REQUIRED: Frontend lint or TypeScript check failed on $FILE." >&2
    exit 1
  }
elif [[ "$FILE" == backend/*.php ]]; then
  php -l "$FILE" && (cd backend && ./vendor/bin/pint --test "$FILE") || {
    echo "FIX REQUIRED: PHP syntax or Pint style failed on $FILE." >&2
    exit 1
  }
fi
exit 0
```

### `.AI/hooks/stop-run-tests.sh` (14 lines)
```bash
#!/usr/bin/env bash
set -euo pipefail
FAIL=0
if [ -d frontend ] && [ -f frontend/package.json ]; then
  (cd frontend && npm run test -- --run) || { echo "FAIL: frontend unit tests" >&2; FAIL=1; }
fi
if [ -d backend ] && [ -f backend/artisan ]; then
  (cd backend && php artisan test) || { echo "FAIL: backend feature/unit tests" >&2; FAIL=1; }
fi
exit $FAIL
```

### `.AI/hooks/notify-input.sh` (12 lines)
```bash
#!/usr/bin/env bash
set -euo pipefail
MSG="${1:-RR Lithium Battery agent needs your review/approval.}"
printf ''
echo "[NOTIFICATION] $MSG"
if [ -n "${SLACK_WEBHOOK_URL:-}" ]; then
  curl -sS -X POST -H 'Content-type: application/json'     --data "$(printf '{"text":"%s"}' "${MSG//"/'}")" "$SLACK_WEBHOOK_URL" >/dev/null || true
fi
exit 0
```

*(Windows / PowerShell note: Since dev workstations may run Windows, run these scripts via Git Bash / WSL or create equivalent concise `.ps1` wrappers matching identical exit codes.)*

---

## 3. Settings Template (`.AI/settings.json` / Adapt to Active Agent Tool Schema)

```json
{
  "hooks": {
    "PreToolUse": [{ "matcher": "Write|Edit", "command": "bash .AI/hooks/pre-protect-paths.sh "$TOOL_FILE_PATH"" }],
    "PostToolUse": [{ "matcher": "Write|Edit", "command": "bash .AI/hooks/post-lint-typecheck.sh "$TOOL_FILE_PATH"" }],
    "Stop": [{ "command": "bash .AI/hooks/stop-run-tests.sh" }],
    "Notification": [{ "command": "bash .AI/hooks/notify-input.sh "$NOTIFICATION_MESSAGE"" }]
  }
}
```

## 4. Mandatory Purposeful-Trigger Verification (Run on Step A0 After Wiring)

1. Attempt a dummy edit targeting `.env.example` (**allowed** — exit `0`) vs `.env` (**blocked** — exit `2` with message).
2. Introduce a deliberate TypeScript error in a temp scratch file and save → verify `PostToolUse` fires non-zero and prints exact compiler line. Revert scratch file.
3. Run `bash .AI/hooks/stop-run-tests.sh` manually → confirm both test suites run and report real exit code.
4. Run `bash .AI/hooks/notify-input.sh "Test ping"` → confirm audible bell/output without error when `SLACK_WEBHOOK_URL` is unset.
5. Paste actual terminal output into `docs/memory.md`.

*(Also pair with Git `pre-commit` hook running `gitleaks`/secret pattern scan + staged lint so manual commits obey the same rules.)*
