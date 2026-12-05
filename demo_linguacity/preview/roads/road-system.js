import { applyPlan, attachEdgeIds, createRoadGrid, planStroke } from './road-grid.js';
import { addStroke, buildLaneGraph, createRoadGraph } from './road-graph.js';

const copyStroke = stroke => ({ ...stroke, points: stroke.points.map(point => [...point]) });
const copyLog = strokes => Object.freeze(strokes.map(copyStroke));

function validateStroke(stroke) {
  if (!stroke?.id || !Array.isArray(stroke.points) || stroke.points.length < 2 || !Number.isInteger(stroke.width)) {
    return 'Lệnh nét vẽ không hợp lệ.';
  }
  return '';
}

function derive(strokes, environment) {
  let grid = createRoadGrid(environment), graph = createRoadGraph();
  for (const stroke of strokes) {
    const plan = planStroke(grid, stroke.points, { width: stroke.width, surface: stroke.surface });
    if (plan.error) return { error: plan.error, errorCell: plan.errorCell, grid, graph };
    grid = applyPlan(grid, plan);
    const added = addStroke(graph, {
      centerline: plan.centerline, width: stroke.width, surface: stroke.surface, cells: plan.cells,
      bridgeId: plan.bridgePlans[0]?.id ?? null,
    });
    graph = added.graph;
    grid = attachEdgeIds(grid, plan, added.edgeIds);
  }
  return { error: '', grid, graph, lanes: {
    walk: buildLaneGraph(graph, 'walk'), car: buildLaneGraph(graph, 'car'), motorcycle: buildLaneGraph(graph, 'motorcycle'),
  } };
}

export function createRoadSystem(environment) {
  let strokes = [], redo = [];
  let derived = derive(strokes, environment);
  const listeners = new Set();
  const snapshot = () => Object.freeze({ strokes: copyLog(strokes), grid: derived.grid, graph: derived.graph,
    lanes: derived.lanes ?? { walk: new Map(), car: new Map(), motorcycle: new Map() } });
  const publish = () => {
    const detail = snapshot();
    const event = Object.freeze({ type: 'roads:updated', detail });
    for (const listener of listeners) listener(event);
    return detail;
  };
  const commit = candidate => {
    const next = derive(candidate, environment);
    if (next.error) return { accepted: false, error: next.error, errorCell: next.errorCell, snapshot: snapshot() };
    strokes = candidate.map(copyStroke);
    derived = next;
    return { accepted: true, snapshot: publish() };
  };

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    snapshot,
    dispatch(action) {
      switch (action?.type) {
        case 'ADD_STROKE': {
          const error = validateStroke(action.stroke);
          if (error) return { accepted: false, error, snapshot: snapshot() };
          const response = commit([...strokes, copyStroke(action.stroke)]);
          if (response.accepted) redo = [];
          return response;
        }
        case 'REMOVE_STROKE': {
          const next = strokes.filter(stroke => stroke.id !== action.id);
          if (next.length === strokes.length) return { accepted: false, error: 'Không tìm thấy nét vẽ.', snapshot: snapshot() };
          const response = commit(next);
          if (response.accepted) redo = [];
          return response;
        }
        case 'UNDO': {
          if (!strokes.length) return { accepted: false, error: 'Không còn nét để hoàn tác.', snapshot: snapshot() };
          const removed = strokes.at(-1), response = commit(strokes.slice(0, -1));
          if (response.accepted) redo = [copyStroke(removed), ...redo];
          return response;
        }
        case 'REDO': {
          if (!redo.length) return { accepted: false, error: 'Không còn nét để làm lại.', snapshot: snapshot() };
          const restored = redo[0], response = commit([...strokes, restored]);
          if (response.accepted) redo = redo.slice(1);
          return response;
        }
        case 'LOAD_STROKES': {
          if (!Array.isArray(action.strokes) || action.strokes.some(validateStroke)) {
            return { accepted: false, error: 'Dữ liệu nét vẽ đã lưu không hợp lệ.', snapshot: snapshot() };
          }
          const response = commit(action.strokes);
          if (response.accepted) redo = [];
          return response;
        }
        default:
          return { accepted: false, error: 'Lệnh đường không được hỗ trợ.', snapshot: snapshot() };
      }
    },
  };
}
