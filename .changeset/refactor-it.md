---
"equip-it": minor
---

Add `refactor-it` for a large refactoring in one sweep: it first checks that the tests can prove behavior survived and that the work happens where a broken state in between harms no one, then rebuilds the structure across everything it reaches without a gate on each step, and runs the full verification and one review at the end.
