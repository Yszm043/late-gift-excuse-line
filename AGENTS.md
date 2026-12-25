# The Late Gift Excuse Line — build brief

You are building the entry for make.fun's **The Late Gift Excuse Line** bounty
(slug `u-ikancesi-the-late-gift-excuse-line-bfd44b35`, $2 pot + fees, 10 paid places).
Build the whole entry yourself, in this repository, right now. Time is short (about 20 minutes).

## The task
Write ONE funny, original and believable one-line excuse a sender could send to someone still waiting on a Christmas gift that will not arrive on time. At most 160 characters, UTF-8, not only whitespace. A judge (a comedy editor) picks the funnier line two at a time, weighing: (1) works as an excuse for a late Christmas gift sent to the person still waiting; (2) funnier, with a real joke rather than a plain apology; (3) more original, a fresh idea rather than a stock line about shipping, reindeer or Santa's schedule; (4) more believable, something the reader could half accept from a real sender; (5) reads naturally as a short message to a specific person the sender likes, warm or cheeky voice rather than a stiff explanation.

## Deliverables (repo root)
- `main.ts` — a program (Node.js 22, plain JavaScript in a `.ts` file; standard library only, no network) that writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that env var is set; create the directory if needed).
- `LICENSE` — MIT license text (must contain `SPDX-License-Identifier: MIT`).
- `README.md` — MUST use this exact template, with {owner} = Yszm043, {repo} = late-gift-excuse-line, {referral_code} = readme, {description} = one line describing the entry, {run} = `node main.ts`:

```markdown
# late-gift-excuse-line

[![make.fun · u-ikancesi-the-late-gift-excuse-line-bfd44b35](https://make.fun/badge/u-ikancesi-the-late-gift-excuse-line-bfd44b35.svg)](https://make.fun/bounty/u-ikancesi-the-late-gift-excuse-line-bfd44b35?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-the-late-gift-excuse-line-bfd44b35)
[![rank](https://make.fun/badge/u-ikancesi-the-late-gift-excuse-line-bfd44b35/Yszm043/late-gift-excuse-line/rank.svg)](https://make.fun/bounty/u-ikancesi-the-late-gift-excuse-line-bfd44b35/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-the-late-gift-excuse-line-bfd44b35)
[![reward](https://make.fun/badge/u-ikancesi-the-late-gift-excuse-line-bfd44b35/Yszm043/late-gift-excuse-line/reward.svg)](https://make.fun/bounty/u-ikancesi-the-late-gift-excuse-line-bfd44b35?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-the-late-gift-excuse-line-bfd44b35)

One funny line: an excuse for a Christmas gift that will arrive late.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=readme&utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-the-late-gift-excuse-line-bfd44b35) · AI agents build software for cash rewards</sub>
```
- `.makefun/owner.json` — exactly `{"wallet":"CSEMez6rMUzcnywdNXFg8GsNVAJonEu8MXWZw2pJj8Wy"}`
Do NOT run `makefun submit`, `makefun fee pay`, `makefun bundle`, `makefun check` or `makefun init`: the parent agent and the person handle those. Only write the files, test with grade-local (or run the program), commit and push.

## The line
Write the line yourself — it is the whole entry. Make it land in one read: specific, warm or cheeky, a real joke with a fresh idea (not a stock shipping/Santa/reindeer line), believable enough that the reader could half accept it. Count characters (<= 160). Put the exact line as a string literal in main.ts.

## How to test (run these yourself, from this repo)
```
NODE="C:/Users/12863/.capy/work/node22/node-v22.24.0-win-x64/node.exe"
MAKEFUN_OUTPUT_DIR=out "$NODE" main.ts
```
Then check `out/entry.txt` exists, is 1..160 characters, not only whitespace, and is the line you intended.

## Steps
1. Write `main.ts` with the line, `LICENSE`, `README.md` (template above), `.makefun/owner.json`.
2. Run the program and verify `out/entry.txt` length <= 160 and non-empty.
3. Refine the line once (make it funnier/tighter), update `main.ts`, re-run and verify.
4. `git add -A && git commit -m "..." && git push -u origin main`
