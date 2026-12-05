# Road Layers Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the interleaved preview road code with grid, graph, mesh and props modules driven solely by a persistent stroke-command log.

**Architecture:** `road-grid` derives planning cells and validates a stroke; `road-graph` derives vector edges, intersections and traffic lanes; `road-mesh` and `road-props` only consume a graph plus elevation. A thin `RoadSystem` composition layer owns the stroke log and emits `roads:updated`; `planning-preview` remains the UI/controller adapter. Legacy files are removed only after all imports and tests have moved.

**Tech Stack:** ES modules, Node test runner, esbuild test bundling, Three.js.

**Spec:** `docs/superpowers/specs/2026-11-13-road-layers-design.md`

## Global Constraints

- Keep planning, graph and rendering dependencies one-way: grid → graph → mesh/props.
- Cells retain only planning data (`surface`, `width`, `bridgeId`, `edgeIds` and elevation/bridge profile needed by planning); never `roadCurveId`, `roadVisualId` or `overhangBlockedCell`.
- `road-mesh.js` and `road-props.js` must not import `town`, `waterAt`, blockers, `road-grid.js`, or collision helpers.
- Preserve 1–4-cell widths, 60-unit stroke cap, existing bridge clearance/slope rules and lane behavior for walk/car/motorcycle.
- Do not leave any import of `road-shapes.js`, `road-centerline.js`, `road-visual.js`, `roads.js`, or `streets.js` after their migration.
- Persist and undo/redo only semantic commands: `ADD_STROKE`, `REMOVE_STROKE`, `SET_SURFACE`, `TERRAIN_GRADE`, and `SCENERY_EDIT`; grid cells, graph, meshes, props and lanes are rebuilt derived state.

## Review Focus

- A diagonal stroke reversed by the player occupies the same grid footprint and produces a traversable smooth edge.
- A stroke that meets a building or water returns no partially committed graph edge or cell mutation.
- An edge that crosses an existing edge splits both edges at one shared node and produces valid lanes.
- A bridge and its approaches remain unbroken when the mesh samples a sloped terrain surface.
- A three-plus-way node has a filled hub without overlapping ribbon triangles, and renderer imports cannot access collision state.
- Undo, redo and load rebuild the same derived grid/graph, terrain-edit set and scenery-edit set from the retained command log and emit exactly one `roads:updated` event.

---

## File Structure

- Create `preview/roads/road-grid.js`: planning cell map, stroke slicing, collision/cost/bridge/grade validation and A* detours.
- Create `preview/roads/road-graph.js`: RDP, curve sampling, `RoadNode`/`RoadEdge`, intersection splitting, hubs/roundabouts and lane graph.
- Create `preview/roads/road-mesh.js`: pure Three geometry for ribbons, skirts, hubs, decks and retaining faces.
- Create `preview/roads/road-props.js`: lane paint, crossings, signs, signals and cobbles derived from the graph.
- Create `preview/roads/road-system.js`: application-level stroke log, dispatch, rebuild and `roads:updated` event; this is not a road layer.
- Create focused tests beside the modules; retire old source and test fixtures after their behaviors are represented.
- Modify `preview/planning-preview.js`, `preview/planning-traffic.js`, build entries and documentation to compose the new modules.

### Task 0: Restore a bundle-safe legacy shim

**Files:**
- Create: `preview/road-shapes.js`
- Test: `preview/road-shapes.compat.test.cjs`

**Interfaces:**
- Produces the historic named exports needed by legacy preview imports, with empty/safe geometry and no persistent road state.

- [ ] **Step 1: Verify the preview bundle currently fails**

  Run: `node preview/build.cjs`

  Expected: FAIL resolving `./road-shapes`.

- [ ] **Step 2: Create the minimal compatibility shim**

  Export `cellKey`, `simplify`, `sampleFillets`, `curveSamples`, `curveEndpoints`, `roadCurves`, `withoutRoadCurves`, `planContinuousRoad`, and `planRoundedRoad`; only values needed to allow old callers to render an empty/no-op visual are returned.

- [ ] **Step 3: Verify the preview bundle resolves**

  Run: `node preview/build.cjs`

  Expected: PASS with no unresolved road-shapes import.

### Task 1: Establish graph primitives and migrate shape utilities

**Files:**
- Create: `preview/roads/road-graph.js`
- Create: `preview/roads/road-graph.test.cjs`
- Remove: `preview/road-shapes.js` (already absent from working tree; remove remaining reference instead)

**Interfaces:**
- Produces: `simplify(points, tolerance)`, `sampleFillets(points, radius)`, `curveSamples(points)`, `createRoadGraph()`, `addStroke(graph, { centerline, width, surface, bridgeIds })`, `buildLaneGraph(graph, mode)`.
- `addStroke` returns `{ graph, edgeIds, nodes, edges }`; each edge contains `{ id, width, surface, cells, smoothPoints, nodeIds, bridgeId? }`.

- [ ] **Step 1: Write failing graph tests**

  Test RDP retains endpoints, a right-angle edge gets sampled fillet points, and a crossing stroke splits both edges at a shared node. Test the reversed diagonal case yields the same occupied `cells` set and continuous lanes.

- [ ] **Step 2: Run graph tests to verify they fail**

  Run: `node --test preview/roads/road-graph.test.cjs`

  Expected: FAIL because `preview/roads/road-graph.js` is missing.

- [ ] **Step 3: Implement graph primitives and edge ownership**

  Move only pure coordinate helpers from the historic `road-shapes.js` snapshot in `repomix-output.xml`; implement stable node/edge IDs, RDP, quadratic/fillet smoothing and deterministic segment-intersection splitting. Generate walk/car/motorcycle lane nodes from graph edges and hubs, not cells.

- [ ] **Step 4: Run graph tests to verify they pass**

  Run: `node --test preview/roads/road-graph.test.cjs`

- [ ] **Step 5: Commit**

  `git add preview/roads/road-graph.js preview/roads/road-graph.test.cjs && git commit -m "feat: add road vector graph"`

### Task 2: Move all planning and bridge decisions into the grid layer

**Files:**
- Create: `preview/roads/road-grid.js`
- Create: `preview/roads/road-grid.test.cjs`
- Modify: `preview/roads/road-graph.js`
- Retire: `preview/road-drawing.js`, `preview/road-centerline.js`, `preview/road-detour.js`, planning portions of `preview/roads.js`

**Interfaces:**
- Consumes: `simplify` and the graph stroke input shape from Task 1.
- Produces: `createRoadGrid({ surfaceY, waterAt, obstacle, bounds })`, `planStroke(grid, rawPoints, options)`, `applyPlan(grid, plan)`, `eraseCells(grid, cells)`.
- `planStroke` returns `{ error, errorCell, cells, centerline, bridgePlans, gradeEdits, cost, detour? }`; it makes no THREE objects and no graph mutation.

- [ ] **Step 1: Write failing grid tests**

  Port coverage for a blocked continuous prefix, width-checked A* detour, water bridge clearance, reverse bridge profile and 2–4-cell corner footprint. Add assertions that committed cells expose `edgeIds` but none of the removed visual/curve fields.

- [ ] **Step 2: Run grid tests to verify they fail**

  Run: `node --test preview/roads/road-grid.test.cjs`

  Expected: FAIL because `preview/roads/road-grid.js` is missing.

- [ ] **Step 3: Implement the grid planner**

  Move slicing, stroke limits, collision, grade, water, bridge/approach, cost and detour behavior from the legacy planning files. Keep graph creation outside the module; return only a proposed plan and apply it atomically after success.

- [ ] **Step 4: Run grid tests to verify they pass**

  Run: `node --test preview/roads/road-grid.test.cjs`

- [ ] **Step 5: Commit**

  `git add preview/roads/road-grid.js preview/roads/road-grid.test.cjs preview/roads/road-graph.js && git commit -m "feat: isolate road grid planning"`

### Task 3: Build the pure mesh layer

**Files:**
- Create: `preview/roads/road-mesh.js`
- Create: `preview/roads/road-mesh.test.cjs`
- Retire: rendering portions of `preview/road-visual.js`, `preview/streets.js`, `preview/road-structures.js`

**Interfaces:**
- Consumes: `{ nodes, edges }`, `surfaceY(x, z)` and optional bridge profile data already attached to edges.
- Produces: `buildRibbonMesh(edge, surfaceY)`, `buildSkirtMesh(edge, surfaceY)`, `buildHubMesh(node, edges, surfaceY)`, `buildBridgeMesh(edge, surfaceY)`, `rebuildRoadMesh(graph, surfaceY)` returning a `THREE.Group`.

- [ ] **Step 1: Write failing renderer tests**

  Assert a sloped edge creates paired ribbon borders and skirts 0.5m below terrain, a degree-three node produces a non-empty hub, and mesh module source has no forbidden planning imports. Verify bridge mesh only reads the supplied edge profile.

- [ ] **Step 2: Run mesh tests to verify they fail**

  Run: `node --test preview/roads/road-mesh.test.cjs`

  Expected: FAIL because `preview/roads/road-mesh.js` is missing.

- [ ] **Step 3: Implement pure road geometry**

  Extract existing Three primitives into pure builders. Resample long edge segments for elevation, join each ribbon to its local hub boundaries, add side skirts, and create bridge decks from edge bridge data without environmental queries.

- [ ] **Step 4: Run mesh tests to verify they pass**

  Run: `node --test preview/roads/road-mesh.test.cjs`

- [ ] **Step 5: Commit**

  `git add preview/roads/road-mesh.js preview/roads/road-mesh.test.cjs && git commit -m "feat: add pure road mesh renderer"`

### Task 4: Extract graph-based decorations and replace the preview composition root

**Files:**
- Create: `preview/roads/road-props.js`
- Create: `preview/roads/road-props.test.cjs`
- Create: `preview/roads/road-system.js`
- Create: `preview/roads/road-system.test.cjs`
- Modify: `preview/planning-preview.js`, `preview/planning-traffic.js`, `preview/terrain-edit.js`, `preview/build.cjs`
- Remove: `preview/roads.js`, `preview/road-centerline.js`, `preview/road-drawing.js`, `preview/road-detour.js`, `preview/road-visual.js`, `preview/road-structures.js`, `preview/streets.js`, `preview/road-shapes.js`

**Interfaces:**
- Consumes: graph and `surfaceY` from Tasks 1–3.
- Produces: `buildRoadProps(graph, surfaceY, options)` and `createRoadSystem(environment)` with `dispatch(action)`, `subscribe(listener)`, and `snapshot()`. The system replays `ADD_STROKE`, `REMOVE_STROKE`, `SET_SURFACE`, `TERRAIN_GRADE` and `SCENERY_EDIT`; it calls `grid.planStroke`, `graph.addStroke` and `mesh.rebuildRoadMesh` in that order after each accepted command.

- [ ] **Step 1: Write failing integration tests**

  Test a valid `ADD_STROKE` causes exactly one grid commit, graph edge add and `roads:updated`; a rejected stroke performs none. Test `REMOVE_STROKE`, `SET_SURFACE`, `TERRAIN_GRADE`, `SCENERY_EDIT`, `UNDO`, `REDO` and `LOAD_COMMANDS` replay the same derived snapshot from commands only. Test asphalt props are generated from an edge/lane graph and do not need cells or blockers.

- [ ] **Step 2: Run integration tests to verify they fail**

  Run: `node --test preview/roads/road-props.test.cjs`

- [ ] **Step 3: Implement props and rewire the scene**

  Move paint, crossings, signals, signs and cobbles to props. Replace legacy `roads`/`streetMesh`/visual calls in `planning-preview` with the coordinator; persist only strokes, subscribe terrain/mesh/props/traffic to `roads:updated`, and derive all their data from the snapshot.

- [ ] **Step 4: Remove legacy source only after import audit**

  Run: `rg -n 'road-shapes|road-centerline|road-drawing|road-detour|road-visual|road-structures|./roads|./streets' preview -g '*.js'`

  Expected: no imports of retired modules; only migration notes may mention their names.

- [ ] **Step 5: Run integration tests to verify they pass**

  Run: `node --test preview/roads/*.test.cjs`

- [ ] **Step 6: Commit**

  `git add preview && git commit -m "refactor: separate road grid graph and rendering"`

### Task 5: Verify packaged preview and regressions

**Files:**
- Modify: `docs/06-ve-duong-cau-va-san-nen.md`
- Modify: `README.md` if build instructions changed

**Interfaces:**
- Consumes: completed module API and preview composition from Tasks 1–4.
- Produces: reproducible build and documented module boundary.

- [ ] **Step 1: Write a build-smoke test or update the existing build fixture**

  Assert the preview entry bundle resolves the four new modules and contains no missing `road-shapes.js` import.

- [ ] **Step 2: Run smoke test to verify it fails before the build update**

  Run: `node --test preview/roads/*.test.cjs`

- [ ] **Step 3: Update build inputs and road documentation**

  Document the one-way dependencies and the new `planStroke → addStroke → rebuildRoadMesh` sequence; retain the existing user-facing bridge and terrain instructions.

- [ ] **Step 4: Run full verification**

  Run: `node --test preview/*.test.cjs; node preview/build.cjs; node build.cjs`

  Expected: all tests pass and both preview/world bundles build without unresolved imports.

- [ ] **Step 5: Commit**

  `git add README.md docs preview/build.cjs && git commit -m "docs: document layered road architecture"`

## Self-Review

- Spec coverage: Tasks 1–2 cover graph/grid, Task 3 covers ribbon/hub/skirt/bridge, Task 4 covers props and the stated call flow, and Task 5 validates build/documentation.
- Type consistency: grid emits `centerline`, `cells` and bridge profile consumed by graph; graph emits `{ nodes, edges }` consumed by mesh/props; `surfaceY` enters only at mesh/props boundaries.
- Review focus: each listed failure mode is explicitly tested in Tasks 1–4.
- Proportion: tasks specify interfaces and test behavior without prescribing implementation bodies.
