# LinguaCity — Demo 1: Town Layout and Terrain Experiments

This folder contains the first browser-based 3D prototype for LinguaCity's town environment. It brings together a stylized valley, terrain previews, town-planning experiments, road editing, and interactive building placement.

The prototype is intentionally exploratory: it is used to test visual direction and interaction ideas before deciding what should move into the main `city-web` implementation.

## Open the demos

| Page | Purpose |
|---|---|
| [`index.html`](index.html) | Main town-map prototype |
| [`preview/terrain.html`](preview/terrain.html) | Terrain review, camera presets, terrain and planning views |
| [`preview/terrain.html?dia-hinh=1`](preview/terrain.html?dia-hinh=1) | Inspect the base terrain without the town-planning overlay |
| [`preview/index.html`](preview/index.html) | Building and layout examples |
| [`arrange.html`](arrange.html) | Interactive building placement and interior-transition experiment |

Open the pages in Chrome or Edge with WebGL enabled. When working with generated bundles, rebuild them first using the commands below.

## What this prototype explores

### 1. Stylized terrain and environment

- A valley layout with hills, slopes, river sections, rapids, waterfall, and coastal areas.
- Terrain preview modes and fixed camera viewpoints for reviewing important locations.
- Iterations on the terrain's silhouette, slope transitions, faceted rock forms, vegetation placement, and overall color direction.
- A separate `terrain-v2/` experiment for chunk-based terrain generation and newer mesh/visual approaches.

### 2. Town planning and road editing

The terrain preview includes a planning mode for experimenting with:

- Drawing and erasing road segments.
- Changing road surfaces between dirt, stone, and asphalt.
- Reviewing build zones, grid cells, and pedestrian/vehicle movement layers.
- Inspecting elevation profiles around selected routes and hills.

Bridge and road-layout work is part of the prototype's ongoing planning experiments; not every planned town-layout task is complete.

### 3. Building placement and interior transitions

The `arrange.html` experiment lets you:

- Start by placing a Level 1 house.
- Select the terrain or an existing building.
- Preview placement, rotate a house by 90 degrees, and confirm or cancel placement.
- Enter a selected house, move around its interior, and return to the town.
- Draw or erase road surfaces around the placement area.

The layout is currently session-based; refreshing the page returns the prototype to its initial arrangement.

## Project areas

```text
demo_linguacity/
├── index.html / index.js       Main town-map composition
├── world.js / scene.js         World and scene construction
├── arrange.html / app.js       Building placement and interior interaction
├── preview/
│   ├── terrain.html            Terrain review and planning interface
│   ├── terrain.js              Terrain generation and preview
│   ├── terrain-edit.js         Terrain-editing logic
│   ├── road-drawing.js         Interactive road drawing
│   ├── roads.js                Road network and geometry
│   └── * .test.cjs             Focused logic tests
├── terrain-v2/                 Newer terrain-generation experiment
├── blender/                    Blender-related utilities
├── docs/                       Usage notes and design documentation
└── tasks/                      Plans and implementation checklists
```

## Build

Run commands from the **repository root**. The build scripts reuse dependencies already installed under `city-web/node_modules`.

Rebuild the main town demo and the arrangement demo bundle:

```powershell
node demo_linguacity/build.cjs
```

Rebuild the terrain preview:

```powershell
node demo_linguacity/preview/build.cjs
```

Rebuild the separate terrain-v2 experiment:

```powershell
node demo_linguacity/terrain-v2/build.cjs
```

Serve the repository through a local static HTTP server and open the desired HTML page if your browser does not load the bundled assets correctly from a local file URL.

## Current status

This is an active prototype, not a finished production terrain editor.

- The town/arrangement demo includes interactive placement and road-surface editing experiments.
- Terrain generation, terrain review, road drawing, and terrain editing have supporting code and focused tests.
- The terrain-v2 and stylized-terrain iterations are still being refined.
- Further work remains on town-road integration, visual surface detail, mobile performance, and final visual review.

For the latest task-level status, see [`tasks/todo.md`](tasks/todo.md), [`tasks/todo-terrain-editing.md`](tasks/todo-terrain-editing.md), and [`tasks/plan-v5-stylized.md`](tasks/plan-v5-stylized.md).

## Related project

- [LinguaCity repository](../README.md)
- [Main Three.js city view](../city-web/README.md)
