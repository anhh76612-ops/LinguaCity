// Công trình nhỏ trên địa hình: cầu gỗ qua sông và bậc đá chỗ đường đi cắt qua vách (bậc thang, khối núi).
// Mọi khối là hộp đơn vị trong một InstancedMesh (gỗ) và một InstancedMesh (đá) → 2 draw call.
import * as THREE from 'three';
import { seededRandom, subSeed } from '../data/random.js';
import { linearPalette, mixColor } from '../style/color.js';
import { PALETTE } from '../style/tokens.js';

const P = linearPalette(PALETTE);

/** Hộp: tâm, kích thước, góc quay quanh trục y, góc nghiêng quanh trục x cục bộ. */
const box = (x, y, z, sx, sy, sz, yaw = 0, pitch = 0, tone = 0.5) => ({ x, y, z, sx, sy, sz, yaw, pitch, tone });

/** Các khối của cầu gỗ: ván mặt cầu, hai dầm, cột và tay vịn. */
export function bridgeBoxes(gen, b) {
  const [x0, z0] = b.from, [x1, z1] = b.to;
  const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
  const ux = dx / len, uz = dz / len;
  const yaw = Math.atan2(ux, uz);
  const mid = gen.riverInfo((x0 + x1) / 2, (z0 + z1) / 2);
  const y0 = gen.heightAt(x0, z0) + 0.18, y1 = gen.heightAt(x1, z1) + 0.18;
  const crest = Math.max((y0 + y1) / 2 + 0.45, mid.level + 0.9);
  const yAt = t => y0 + (y1 - y0) * t + (crest - (y0 + y1) / 2) * Math.sin(Math.PI * t);
  const rnd = seededRandom(subSeed(gen.seed, `bridge:${b.id}`));
  const out = [];
  const plank = 0.42;
  const count = Math.ceil(len / plank);
  for (let k = 0; k < count; k++) {
    const t = (k + 0.5) / count;
    const ta = Math.max(0, t - 0.02), tb = Math.min(1, t + 0.02);
    const pitch = -Math.atan2(yAt(tb) - yAt(ta), (tb - ta) * len);
    out.push(box(x0 + dx * t, yAt(t), z0 + dz * t, b.width, 0.12, plank * 0.86, yaw, pitch, rnd()));
  }
  // Dầm hai bên, cột và tay vịn theo từng đoạn.
  const segs = 6;
  for (const side of [-1, 1]) {
    const ox = -uz * side * (b.width / 2 - 0.05), oz = ux * side * (b.width / 2 - 0.05);
    for (let k = 0; k <= segs; k++) {
      const t = k / segs, px = x0 + dx * t + ox, pz = z0 + dz * t + oz, py = yAt(t);
      out.push(box(px, py + 0.45, pz, 0.12, 0.95, 0.12, yaw, 0, 0.2));
      if (k < segs) {
        const t2 = (k + 1) / segs, py2 = yAt(t2);
        const segLen = Math.hypot(len / segs, py2 - py);
        const pitch = -Math.atan2(py2 - py, len / segs);
        const cx = x0 + dx * (t + t2) / 2 + ox, cz = z0 + dz * (t + t2) / 2 + oz;
        out.push(box(cx, (py + py2) / 2 + 0.88, cz, 0.09, 0.09, segLen, yaw, pitch, 0.3));
        out.push(box(cx, (py + py2) / 2 - 0.08, cz, 0.16, 0.18, segLen, yaw, pitch, 0.1));
      }
    }
  }
  return out;
}

/** Bậc đá ở mọi chỗ đường đất tụt độ cao đột ngột (cắt qua vách). */
export function stairBoxes(gen, path) {
  const out = [];
  const step = 0.2;
  const pts = path.points;
  for (let s = 0; s < pts.length - 1; s++) {
    const [ax, az] = pts[s], [bx, bz] = pts[s + 1];
    const len = Math.hypot(bx - ax, bz - az), n = Math.ceil(len / step);
    let prev = gen.heightAt(ax, az);
    for (let k = 1; k <= n; k++) {
      const t = k / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
      const h = gen.heightAt(x, z);
      const jump = h - prev;
      if (Math.abs(jump) > 0.45) {
        // Hướng đi lên (về phía cao) và điểm chân/đỉnh vách.
        const up = jump > 0 ? 1 : -1;
        let ux = (bx - ax) / len * up, uz = (bz - az) / len * up;
        const cx = x - (bx - ax) / len * step / 2, cz = z - (bz - az) / len * step / 2;
        const low = Math.min(h, prev), high = Math.max(h, prev);
        const count = Math.max(2, Math.ceil((high - low) / 0.3));
        const tread = 0.38, rise = (high - low) / count;
        const yaw = Math.atan2(ux, uz);
        for (let i = 0; i < count; i++) {
          // Bậc i (0 = dưới cùng) nằm phía thấp, bậc trên cùng sát vách.
          const back = (count - i - 0.5) * tread;
          const top = low + rise * (i + 1);
          const bottom = low - 0.35;
          out.push(box(cx - ux * back, (top + bottom) / 2, cz - uz * back, path.width * 0.85, top - bottom, tread, yaw, 0, (i * 0.37) % 1));
        }
        ux = uz = 0;
      }
      prev = h;
    }
  }
  return out;
}

function instancedBoxes(name, items, colorOf) {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const mesh = new THREE.InstancedMesh(geometry, new THREE.MeshStandardMaterial({ color: new THREE.Color(1, 1, 1), roughness: 0.9, metalness: 0, flatShading: true }), Math.max(1, items.length));
  mesh.name = name;
  mesh.count = items.length;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), c = new THREE.Color();
  items.forEach((it, k) => {
    e.set(it.pitch, it.yaw, 0, 'YXZ');
    q.setFromEuler(e);
    mesh.setMatrixAt(k, m.compose(p.set(it.x, it.y, it.z), q, s.set(it.sx, it.sy, it.sz)));
    const col = colorOf(it);
    mesh.setColorAt(k, c.setRGB(col[0], col[1], col[2]));
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.computeBoundingSphere();
  return mesh;
}

export function makeProps(gen) {
  const group = new THREE.Group();
  group.name = 'props';
  const wood = (gen.layout.bridges ?? []).flatMap(b => bridgeBoxes(gen, b));
  const stone = (gen.layout.paths ?? []).flatMap(p => stairBoxes(gen, p));
  const tmp = [0, 0, 0];
  if (wood.length) group.add(instancedBoxes('bridges', wood, it => mixColor(P.wood, P.woodDark, it.tone * 0.6, tmp).slice()));
  if (stone.length) group.add(instancedBoxes('stairs', stone, it => mixColor(P.rockLit, P.rockMid, 0.2 + it.tone * 0.5, tmp).slice()));
  group.userData.counts = { bridgeBoxes: wood.length, stairBoxes: stone.length };
  return group;
}
