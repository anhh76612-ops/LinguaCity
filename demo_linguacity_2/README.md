# LinguaCity — Demo 2: Stylized Terrain Editor

A second-generation browser prototype for building a stylized 3D valley from a shared heightfield. The experiment focuses on a connected terrain mesh, readable slope transitions, editable terrain, and a procedural way to form steep slopes into earth or rock walls.

The goal of this version is to explore terrain geometry and editing mechanics independently from the older town prototype. It is not yet integrated into `city-web`.

> **Status — 2026-12-06:** Task log records T1–T8 as implemented. T9–T17 and the final owner review are still open. Treat this as an active prototype, not a completed V1 editor.

## Preview

Open [`index.html`](index.html) in a browser with WebGL support. For reliable asset loading, serve the repository root through a local static HTTP server and open `/demo_linguacity_2/index.html`.

Useful query parameters:

| URL parameter | Purpose |
|---|---|
| `?tune=1` | Open the terrain parameter panel |
| `?view=slope` | Inspect terrain classification by slope type |
| `?view=cliff` | Inspect wall geometry without its final colors |
| `?debug=1` | Show rendering/debug information such as FPS, draw calls, and chunks |
| `?capture=<point>` | Capture a multi-angle review sheet for a named camera point |

The toolbar also provides camera presets, view controls, and terrain-editing tools.

## Current implementation

The following items are marked complete in [`tasks/todo.md`](tasks/todo.md):

### Terrain foundation

- Orthographic camera with orbit, pan, zoom, and touch gestures.
- A 128 × 128 m map represented by a 257 × 257 heightfield at 0.5 m spacing.
- 16 m terrain chunks (8 × 8 across the map).
- Chunk-based terrain mesh generation with shared boundary positions.
- Multi-angle capture support for visual inspection.
- GLB export for opening the current web terrain in Blender.

### Terrain classification and editing

- Slope classification and a debug view for inspecting terrain categories.
- A parameter panel for adjusting the initial slope and grass/facet settings.
- Four brush operations: raise, lower, flatten, and smooth.
- Undo/redo history for brush edits.
- Rebuilding only affected chunks after edits.
- A slope-pressing experiment that reshapes steep slope bands into wall-like geometry.
- Four intended surface categories: grass, dirt slope, earth wall, and rock wall.

The task log records automated checks at successive milestones (17/17, 35/35, and 43/43 for the corresponding stages). The final manual review of the full terrain and the owner's visual approval are still marked as pending.

## Work still in progress

The following work remains open in the task list:

- Rock-wall folds with the specified angle constraints, plus strata, grassy caps, and wall-foot shaping.
- Final dirt-slope, earth-wall, and rock-wall color transitions.
- River, sea, shoreline, foam, and waterfall refinement.
- MegaKit vegetation/rock/flower placement and re-placement after terrain edits.
- Lighting, fog, shadows, and mobile-quality performance work.
- Blender-to-web heightmap import. The current implemented Blender direction is web-to-GLB export for inspection; the reverse editing workflow is a planned task.

The V1 prototype is also not yet integrated into the main `city-web` application, and it does not persist edited terrain to a server.

## Technical approach

### Heightfield and chunked mesh

The map starts from one heightfield. Terrain chunks are generated from this shared data, so adjacent chunks can calculate identical boundary positions. The current design uses:

- Map size: 128 × 128 m.
- Heightfield spacing: 0.5 m.
- Chunk size: 16 × 16 m.
- Chunk count: 64.

### Procedural slope treatment

The terrain is classified using slope information. Steep connected bands can be pressed into wall-like forms by displacing vertices horizontally while keeping the underlying heightfield as the source data. This separates the gameplay/editing height data from the displayed wall geometry.

### Parameter-driven iteration

Terrain parameters are centralized in `style/tokens.js` and exposed through the tuning panel. This makes it possible to compare changes without scattering visual constants through the mesh code.

### Testing and visual validation

Pure geometry/data functions have automated tests run with Node's built-in test runner. Visual review uses fixed camera presets, multi-angle capture sheets, and a pink background mode to help reveal holes in the terrain mesh.

## Technology

- Three.js (reused from `city-web/node_modules`)
- JavaScript ES modules
- esbuild
- Node.js built-in test runner (`node:test`)
- Blender for inspecting exported GLB files

## Build and test

Run these commands from the **LinguaCity repository root**:

```powershell
node demo_linguacity_2/build.cjs
node --test "demo_linguacity_2/tests/*.test.cjs"
```

The build script reuses the Three.js and esbuild packages installed under `city-web/node_modules`.

## Project structure

```text
demo_linguacity_2/
├── index.html / styles.css / main.js
├── build.cjs
├── data/             Heightfield and initial map layout
├── mesh/             Terrain chunks, slope classification, wall geometry
├── edit/             Brush editing and history
├── view/             Camera and lighting
├── style/            Palette and adjustable parameters
├── tools/            Parameter panel and multi-angle capture
├── blender/          GLB inspection and heightmap utilities
├── tests/            Automated tests
├── baseline/         Visual baselines by development stage
├── spec/             V1 specification
└── tasks/            Implementation plan and checklist
```

## Related experiments

- [Demo 1 — Town layout and terrain experiments](../demo_linguacity/README.md)
- [Main LinguaCity repository](../README.md)
- [Main Three.js city view](../city-web/README.md)
