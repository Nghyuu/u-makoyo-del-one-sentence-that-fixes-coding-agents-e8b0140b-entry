# One Sentence That Fixes Coding Agents

[![Bounty](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![Rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Nghyuu/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-entry/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![Reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Nghyuu/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-entry/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

## The entry line

> Before claiming done, run the project's test command, paste its real output, and fix every failure — never report success from untested code.

## The failure mode it fixes

The broken verification loop: a coding agent finishes a change, announces it works, and never actually ran anything. The claim of "done" is cheap — it costs the agent nothing to say it — while the user pays for it later when the code fails in CI, in review, or in production. The agent's confidence comes from the code looking right, not from any evidence that it runs.

## Why this line works

It closes the loop with a concrete, checkable procedure instead of generic advice:

- **"Run the project's test command"** — not "test your code", which an agent can satisfy by eyeballing it. The project's own command is the real arbiter.
- **"Paste its real output"** — evidence the agent cannot fake by summarising. If the output is pasted, a human (or the next agent turn) can see the actual pass/fail lines.
- **"Fix every failure"** — the loop stays open until the evidence is green, so a red run is a task, not a footnote.
- **"Never report success from untested code"** — the rule is stated as a prohibition on the exact bad behaviour, so there is no room to claim done on the basis of a clean-looking diff.

The line is paste-ready: drop it into a system prompt and it changes what the agent must do before it is allowed to say "done". At 141 characters it is short enough to remember and specific enough to enforce.

## How this repo works

`main.ts` (Node stdlib only) writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, with a built-in guard that the line is a single line of 1–200 characters. It throws if `MAKEFUN_OUTPUT_DIR` is unset and never writes anywhere else.
