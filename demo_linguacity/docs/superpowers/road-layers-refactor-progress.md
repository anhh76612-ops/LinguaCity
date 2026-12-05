# SDD ledger — plan: docs/superpowers/plans/2026-11-13-road-layers-refactor.md

Pre-flight: Task 1 produces graph API consumed by Tasks 2–4; its `edgeIds`, `nodes`, `edges`, and lane graph remain the shared vocabulary. Task 2 produces planning cells and centerlines for Task 4; Task 3 and Task 4 both consume graph plus `surfaceY`.

Ruling: no Git metadata and the available Bash launcher cannot run, so the mandated isolated SDD workspace/commit helpers are unavailable — use this tracked ledger and direct Node test commands — cost if wrong: progress is not represented in Git commits, but source and test evidence remain in the workspace.

Task 1: complete (tests: `node --test preview/roads/road-graph.test.cjs` → 2/2 pass)
Task 2: in progress
Task 2: complete (tests: `node --test preview/roads/road-grid.test.cjs` → 3/3 pass)
Task 3: in progress
Task 3: complete (tests: `node --test preview/roads/road-mesh.test.cjs` → 2/2 pass)
Task 0: complete (verification: `node preview/build.cjs` → pass after compatibility shim)
Task 4: in progress
