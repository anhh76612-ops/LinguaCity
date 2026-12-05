// Gắn cọ vào trang: chọn công cụ, vẽ bằng chuột trái / một ngón, vòng tròn cọ bám đất, hoàn tác.
import * as THREE from 'three';
import { BRUSH } from '../style/tokens.js';
import { createBrush, pickHeightfield } from './brush.js';

const TOOL_HINT = {
  view: 'Kéo chuột trái: dịch · Kéo chuột phải hoặc Shift + kéo: xoay, ngẩng · Cuộn: zoom · Q/E xoay · R/F ngẩng',
  brush: 'Kéo chuột trái: cọ · Kéo chuột giữa hoặc mũi tên: dịch · Chuột phải: xoay · Cuộn: zoom · Ctrl+Z / Ctrl+Y: hoàn tác / làm lại',
};

export function mountBrushTool({ hf, terrain, view, canvas, scene, onEdit = () => {} }) {
  const brush = createBrush(hf, { undoDepth: BRUSH.undoDepth });
  const tools = [...document.querySelectorAll('[data-tool]')];
  const undoBtn = document.querySelector('#undo'), redoBtn = document.querySelector('#redo');
  const hint = document.querySelector('.hint');
  let tool = 'view';
  let pointer = null; // { x, y } toạ độ màn hình của con trỏ trên canvas
  let painting = false, lastTime = 0;

  // Vòng tròn cọ bám mặt đất
  const ringN = 72;
  const ring = new THREE.LineLoop(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true, opacity: 0.9 }));
  ring.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ringN * 3), 3));
  ring.renderOrder = 10;
  ring.visible = false;
  ring.frustumCulled = false;
  scene.add(ring);

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function hitAt(p) {
    if (!p) return null;
    const r = canvas.getBoundingClientRect();
    ndc.set((p.x - r.left) / r.width * 2 - 1, 1 - (p.y - r.top) / r.height * 2);
    raycaster.setFromCamera(ndc, view.camera);
    const { origin, direction } = raycaster.ray;
    return pickHeightfield(hf, origin.toArray(), direction.toArray());
  }

  function drawRing(hit) {
    ring.visible = !!hit && tool !== 'view';
    if (!ring.visible) return;
    const pos = ring.geometry.attributes.position;
    for (let k = 0; k < ringN; k++) {
      const a = k / ringN * Math.PI * 2;
      const x = hit[0] + Math.cos(a) * BRUSH.radius, z = hit[2] + Math.sin(a) * BRUSH.radius;
      pos.setXYZ(k, x, hf.sample(x, z) + 0.08, z);
    }
    pos.needsUpdate = true;
  }

  function syncButtons() {
    undoBtn.disabled = !brush.canUndo();
    redoBtn.disabled = !brush.canRedo();
  }

  function setTool(name) {
    tool = name;
    for (const b of tools) b.setAttribute('aria-pressed', String(b.dataset.tool === name));
    view.setLeftDrag(name === 'view' ? 'pan' : 'none');
    canvas.style.cursor = name === 'view' ? '' : 'crosshair';
    if (hint) hint.textContent = TOOL_HINT[name === 'view' ? 'view' : 'brush'];
    drawRing(hitAt(pointer));
  }
  for (const b of tools) b.addEventListener('click', () => setTool(b.dataset.tool));

  canvas.addEventListener('pointermove', e => { pointer = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('pointerleave', () => { if (!painting) { pointer = null; ring.visible = false; } });
  canvas.addEventListener('pointerdown', e => {
    pointer = { x: e.clientX, y: e.clientY };
    if (tool === 'view' || e.button !== 0 || e.shiftKey) return;
    const hit = hitAt(pointer);
    if (!hit) return;
    canvas.setPointerCapture(e.pointerId);
    brush.begin(tool, hit[0], hit[2]);
    painting = true;
    lastTime = performance.now();
  });
  const finish = () => {
    if (!painting) return;
    painting = false;
    terrain.rebuild(); // tính nốt trường ép còn hoãn
    if (brush.end()) onEdit();
    syncButtons();
  };
  canvas.addEventListener('pointerup', finish);
  canvas.addEventListener('pointercancel', finish);

  function history(kind) {
    if (painting || !(kind === 'undo' ? brush.undo() : brush.redo())) return;
    terrain.rebuild();
    onEdit();
    syncButtons();
  }
  undoBtn.addEventListener('click', () => history('undo'));
  redoBtn.addEventListener('click', () => history('redo'));
  addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.target.closest?.('input, select, textarea')) return;
    const k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); history('undo'); }
    else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); history('redo'); }
  });

  setTool('view');
  syncButtons();

  return {
    brush,
    setTool,
    /** Gọi mỗi khung hình: áp cọ khi đang vẽ, dựng lại chunk bẩn, cập nhật vòng cọ. */
    frame() {
      const hit = tool === 'view' ? null : hitAt(pointer);
      if (painting && hit) {
        const now = performance.now();
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        brush.apply(hit[0], hit[2], dt, BRUSH);
        terrain.rebuild(null, { lazy: true });
      }
      drawRing(hit);
    },
  };
}
