# Token Consumption Log

Track AI token usage across the planning and implementation of this framework.

## Important: how token counts work

**The AI agent cannot read Cursor's billing or token meters.** Exact input/output token counts are only visible in your Cursor account usage UI. This file uses a **hybrid approach**:

1. **Automatic** — every agent session appends a row with date, phase, and activity (via `.cursor/rules/token-consumption-log.mdc` and the `stop` hook).
2. **Manual** — you paste token counts from [Cursor Settings → Usage](https://cursor.com/settings) (or your team's dashboard) using the script below.

When you finish a chat, open Usage, note the delta since the last entry, then run:

```bash
npm run log:tokens -- --input 120000 --output 45000 --notes "Optional note"
```

Or append a row by hand in the table below.

---

## Session log

| Date | Phase | Activity | Input Tokens | Output Tokens | Total | Notes |
|------|-------|----------|--------------|---------------|-------|-------|
| 2026-06-07 | Planning | Architecture plan review | _paste from Usage_ | _paste from Usage_ | _sum_ | Initial plan approved |
| 2026-06-07 | Phase 0 | Foundation scaffold | _paste from Usage_ | _paste from Usage_ | _sum_ | package.json, config, docs |
| 2026-06-07 | Phase 1 | Core framework implementation | _paste from Usage_ | _paste from Usage_ | _sum_ | Pages, locators, fixtures, sample tests |
| 2026-06-07 | Phase 2 | Jenkins CI integration | _paste from Usage_ | _paste from Usage_ | _sum_ | Jenkinsfile, Groovy scripts |
| 2026-06-07 | Phase 3 | Hardening | _paste from Usage_ | _paste from Usage_ | _sum_ | Auth, cross-browser, regression structure |
| 2026-06-07 | Phase 4 | GenAI placeholders | _paste from Usage_ | _paste from Usage_ | _sum_ | Extension points and roadmap |
| 2026-06-07 | Ops | Token tracking setup | _paste from Usage_ | _paste from Usage_ | _sum_ | Rule + hook + log script added |
| 2026-06-07 | Phase 4 | GenAI base setup | _paste from Usage_ | _paste from Usage_ | _sum_ | Config, reporter, CLI, stub provider |

### Auto-logged sessions (metadata only)

Hook appends timestamp + conversation id to [`.cursor/token-sessions.jsonl`](.cursor/token-sessions.jsonl). Fill token columns above after checking Usage.

---

## Monthly rollup

| Month | Input Tokens | Output Tokens | Total | Sessions |
|-------|--------------|---------------|-------|----------|
| 2026-06 | — | — | — | — |

_Update rollup when you paste token counts into the session log._

---

## Running totals

- **Total Input Tokens:** —
- **Total Output Tokens:** —
- **Grand Total:** —

_Recalculate after pasting counts: `npm run log:tokens -- --recalculate`_

---

## Quick reference

| Action | Command |
|--------|---------|
| Log tokens for last session | `npm run log:tokens -- -i 50000 -o 12000` |
| Log with note | `npm run log:tokens -- -i 50000 -o 12000 -n "Added checkout tests"` |
| Recalculate totals | `npm run log:tokens -- --recalculate` |
| View auto session metadata | `cat .cursor/token-sessions.jsonl` |

## Where to find token usage in Cursor

1. Open **Cursor Settings** (gear icon or `Cmd+,`)
2. Go to **General → Account** or visit [cursor.com/settings](https://cursor.com/settings)
3. Open **Usage** / **Billing**
4. Note usage **before** and **after** a session; the difference is what you log here
