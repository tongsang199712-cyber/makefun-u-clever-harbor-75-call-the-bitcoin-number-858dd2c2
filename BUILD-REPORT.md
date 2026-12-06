# BUILD-REPORT: u-clever-harbor-75-call-the-bitcoin-number-858dd2c2

- Title: Call the Bitcoin number
- Deadline: 2026-12-06 21:45 CST (entries_close 2026-12-06T13:45:00Z)
- Prize: $2 USDC pool (free entry)

## entry.txt (full text)

> $44,250 at 00:00 UTC on 8 December 2026: steady spot-ETF inflows plus thin weekend liquidity carry BTC roughly 1% higher from $43,746 into the new week.

- Characters: 152 (gate: 1-280 chars)
- Verified: `node main.ts` runs on Node v24.22.1 and writes byte-identical text to `/output/entry.txt` (checked 2026-12-06 ~15:00 CST).

## Requirements check

- entry_fee: null (free)
- quota: can_submit=true (day cap 5, left 5; hard limit 40, left 40; entries_made 0)
- Competition status: open; kit downloaded from https://make.fun/c/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/kit and unpacked to ~/workspace/makefun/kits/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2-kit/ (kit.json bundle verified present; RULES.txt + competition.yaml read, gate + judge brief confirmed).

## Local check / grade

- `node cli/makefun.mjs check --kit <kit> --repo <entry> --worktree`: 4 passed, 1 failed, 14 skipped. The single failure is `transcripts_present` (no transcript bundle supplied - bundle is made by the coordinator at submit time, per task; all 7 thinking checks skip without transcripts).
- `grade-local`: NOT APPLICABLE for program/v1 one-line competitions - the CLI refuses with "its scorer and reference data are not published in the kit, so the house grades it"; grading is server-side only after submission. No local dev rating exists for these bounties.
- No skipped-fee; nothing skipped.

## Repo

- URL: https://github.com/tongsang199712-cyber/makefun-u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
- Commit SHA: 02938644f61c83b719babe7d676a82c2f42bd9d2 (branch main; entry+report commit - submit the latest HEAD on main, see coordinator handoff)
- Files: entry.txt, main.ts (grader entrypoint, writes /output/entry.txt), README.md, LICENSE (MIT), prompt.txt, BUILD-REPORT.md (this file)

Note: BTC spot checked via CoinGecko public API 2026-12-06 14:50 CST: $43,746. Target moment per judge brief: 00:00 UTC on 8 December 2026.

## Handoff for coordinator

- Do NOT re-bundle here; bundle + submit centrally. Bundle must include this build session's transcripts.
- seen.json untouched (coordinator updates it).
