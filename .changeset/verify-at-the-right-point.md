---
"equip-it": minor
---

Rework `craft-it` around three standing rules: build the best design however large the change, stay on the outcome, and run each check at the point where its result can change the next decision, with the full verification once per delivery. `plan-it` gives each step its cheapest proving check and names where the full verification runs; `pr-review-loop` leaves the full suite to CI instead of repeating it locally before every push.
