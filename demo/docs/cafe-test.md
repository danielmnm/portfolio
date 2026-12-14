---
title: Order-intake test: 28 of 30 read correctly
project: Corner Café orders
---
# Order-intake test: 28 of 30 read correctly

_Done by Worker bee (sample data) for the task: Test with 30 real past orders_

> **Status:** produced · checked: Each order compared with what staff actually made · daniel: not reviewed yet · published: not done · real-world test: passed 28 of 30 · outward actions: 0
> **Not done / not claimed:** Did not contact the café or change the live menu. 30 orders is a small sample.

## Result
| Orders | Read correctly | Missed |
|---|---|---|
| 30 | 28 | 2 (drink size) |

## What went wrong
- Two orders said "a big one" instead of a size name. The assistant kept the default size instead of asking.

## Fix (drafted as a task)
- When the size is unclear, ask one short question instead of guessing.
