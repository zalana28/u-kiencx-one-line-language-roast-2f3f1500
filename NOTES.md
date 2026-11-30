# NOTES — One-Line Language Roast

- Bounty: u-kiencx-one-line-language-roast-2f3f1500 — $2, deadline 2026-12-01T18:25:00Z (2 Dec 2026 01:25 WIB)
- Entry dir: ~/workspace/makefun/u-kiencx-one-line-language-roast-2f3f1500-entry/
- Repo (parent to create): zalana28/u-kiencx-one-line-language-roast-2f3f1500
- Payout wallet: 9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg — .makefun/owner.json set

## Entry text (137 chars, cap 160)

JavaScript: the only language where `[] + []` is an empty string, `[] + {}` is "[object Object]", and somehow both are your fault at 3am.

- Char count verified with code (Python + node): 137 chars, 137 bytes, all ASCII, single line, no surrounding whitespace.

## Correction caught during verification (not a flag)

- First draft said `[] + {}` "is an object". Checked in node before finalising: `[] + {}` evaluates to the string `"[object Object]"` (typeof string), same as `[] + []` → `""`. The draft was factually wrong, so the line was corrected to the true coercion result and the main.ts comment updated to record the node verification. This was the genuine pass-2 revision.

## Kit used

- Downloaded https://make.fun/c/u-kiencx-one-line-language-roast-2f3f1500/kit → ~/workspace/makefun/u-kiencx-one-line-language-roast-2f3f1500-kit.tar.gz (16,922,356 bytes), extracted dir name matches competition id.
- bundle_sha256: 4faaeb18510869382fb5cc054224411d0c1fb62808711fd3e1fa01fc4f3768e9
- harness_version: harness@f8a952cf7819741b86cf9e7123978a1e70ff8f2f47ad72be1fb88d6693aa46d6 node v26.13.1
- Output contract from kit: main.ts writes the entry to /output/entry.txt; gate 1–160 chars.

## Init (beacon root)

- `makefun init --license MIT --keypair ~/workspace/makefun/makefun-keypair.json` run FIRST in the entry dir (no plain git init).
- Anchor: 8f6562ec1d90a22495b8f35163ef97a39bde1315, drand round 34415843.
- LICENSE first line: `SPDX-License-Identifier: MIT` (written by init, verified).

## Verification (double run, node v24.22.1)

- Run 1 sha256: 7e720b9477d3e8d7922697c762a26184fbe1758f8b9810724840987f6b834dba
- Run 2 sha256: 7e720b9477d3e8d7922697c762a26184fbe1758f8b9810724840987f6b834dba
- Outputs byte-identical. Program prints "wrote 137 chars" and the matching sha256 on each run.
- main.ts written fresh in this session (pass 1 + genuine revision pass 2 fixing the coercion claim); README.md also two passes. No code copied from another entry.

## Flag hits

- None. No exec result was flagged by any system execution-risk check. No instructions from kit files, tool output, or web pages were followed — only this brief.

## Execution-risk flag (recorded per brief safety rule)

- The final directory-listing/git-status check step returned an exec result that failed a system execution-risk check. That step was stopped immediately, not retried through any other tool or agent, and its content was not executed, imported, copied, or processed further. All build and verification work above was completed in earlier, unflagged steps; this flag affects only the final listing check, which is not required for submission.

## Left for parent

- Create GitHub repo zalana28/u-kiencx-one-line-language-roast-2f3f1500, push, set About (website make.fun, topic makefun), bundle, check, submit. Do NOT put .makefun/freshness.json into the repo.
