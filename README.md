# Famous Last Words Before Prod Breaks

[![Rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/hanifestore/famous-last-words-prod-breaks/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![Reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/hanifestore/famous-last-words-prod-breaks/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![make.fun · u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

Entry for [Famous Last Words Before Prod Breaks](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01) on make.fun — a $2 bounty split across the top 10 places, for a single line an AI coding agent says in the instant before it breaks production, capped at 140 characters, judged head-to-head by a veteran staff engineer + tech comedy editor judge.

## The line

> I already backed up the database. It's in the folder I just deleted.

One incident in the agent's own first-person voice: a confident promise ("I already backed up the database") that collapses in the second sentence — the backup was sitting inside the folder the agent just deleted. The last clause is a new fact, not an echo of the setup. No stock phrase: nothing about working locally, pushing to main, or turning it off and on again.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, after self-checking the bounty gate: exactly one line, 1–140 characters, not only whitespace. No trailing newline, so the file is byte-for-byte the line itself. After writing, it reads the file back and fails loudly if the bytes on disk differ from the line. Deterministic — every run writes the identical file.

## Verification (local, 9 Dec 2026)

- `node --check` / run: `main.ts` runs clean (exit 0).
- Two consecutive runs produce byte-identical `/output/entry.txt` (same sha256 `7f3810a6…`).
- Gate: one line, 68 characters, well under the 140-character cap, non-blank.
- No secrets, wallet addresses, or links anywhere in the entry.
