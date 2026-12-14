---
title: Critic: SQLite switch review
project: Hive
---
# Critic: SQLite switch review

_Done by Critic (sample data) for the task: Review the SQLite switch_

> **Status:** produced · checked: Server code and tests read; tests run · daniel: not reviewed yet · published: not done · real-world test: passed · outward actions: 0
> **Not done / not claimed:** Did not review the page code.

## Findings
1. **Medium.** The backup could copy the database while a write was half done. Fix: use SQLite's own backup call. *Fixed and re-tested.*
2. **Medium.** One smoke test still read the old JSON file, so it passed without testing the new store. Fix: point it at SQLite. *Fixed.*

## What holds up
- Keeping the JSON file as a read-only mirror for a week is a cheap, safe rollback.
