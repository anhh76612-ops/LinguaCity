// Xuất bản đồ hiện tại ra .glb để mở trong Blender. 1 đơn vị = 1 m, trục Y lên (Blender tự đổi sang Z lên).
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

/** objects → ArrayBuffer của file .glb */
export function exportGlb(objects) {
  return new Promise((resolve, reject) => {
    new GLTFExporter().parse(objects, resolve, reject, { binary: true, onlyVisible: true });
  });
}

/** Xuất rồi tải file về máy (trình duyệt). */
export async function downloadGlb(objects, name = 'linguacity-demo2.glb') {
  const buffer = await exportGlb(objects);
  const url = URL.createObjectURL(new Blob([buffer], { type: 'model/gltf-binary' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return buffer.byteLength;
}
