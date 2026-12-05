// Vật liệu đá cho vách (Stylized 3D, theo video tham chiếu): texture tấm đá vẽ tay CC0 (assets/textures/rock_02*)
// chiếu triplanar theo toạ độ thế giới → mặt vách chia tấm lớn có vết nứt, không cần UV, không lộ đường nối.
// - Màu: vertex color (bảng màu dự án + bóng khe đã bake) × độ sáng tương đối của texture (texture chỉ tạo vân).
// - Normal map triplanar (tắt ở mobile cho nhẹ).
// - Thuộc tính rockMask (0..1): chỗ = 0 (thảm cỏ ở mép trên, gờ cỏ) không nhận texture đá.
// - Mặt hướng lên của đá được phủ thêm rêu cỏ theo pháp tuyến thế giới.
import * as THREE from 'three';
import { linearPalette } from '../style/color.js';
import { PALETTE, SHADING, WALL } from '../style/tokens.js';

const P = linearPalette(PALETTE);
const BASE = 'assets/textures/';

function loadTexture(url, srgb) {
  const t = new THREE.TextureLoader().load(url);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 4;
  return t;
}

/**
 * @param {{tier?: 'mobile'|'desktop'}} opt
 */
export function makeRockMaterial({ tier = 'desktop' } = {}) {
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: SHADING.roughnessGround, metalness: 0,
    side: THREE.DoubleSide, shadowSide: THREE.BackSide,
  });
  const useNormal = tier !== 'mobile';
  const uniforms = {
    rockMap: { value: loadTexture(BASE + 'rock_02.png', true) },
    rockNorm: { value: useNormal ? loadTexture(BASE + 'rock_02_norm.png', false) : null },
    texScale: { value: 1 / WALL.texScale },
    texMean: { value: WALL.texMean },
    mossColor: { value: new THREE.Color(P.grassLip[0], P.grassLip[1], P.grassLip[2]) },
  };
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
attribute float rockMask;
varying float vRock;
varying vec3 vWPos;
varying vec3 vWNrm;`)
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
vRock = rockMask;
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNrm = normalize(mat3(modelMatrix) * objectNormal);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D rockMap;
${useNormal ? 'uniform sampler2D rockNorm;' : ''}
uniform float texScale;
uniform float texMean;
uniform vec3 mossColor;
varying float vRock;
varying vec3 vWPos;
varying vec3 vWNrm;
vec3 triW(vec3 n) { vec3 w = pow(abs(n), vec3(4.0)); return w / (w.x + w.y + w.z); }
vec3 triSample(sampler2D t, vec3 p, vec3 w) {
  return texture2D(t, p.zy).rgb * w.x + texture2D(t, p.xz).rgb * w.y + texture2D(t, p.xy).rgb * w.z;
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
vec3 tw = triW(normalize(vWNrm));
vec3 tp = vWPos * texScale;
vec3 rockTex = triSample(rockMap, tp, tw);
// Texture chỉ tạo vân (sáng/tối tương đối), giữ màu bảng của dự án; tăng nhẹ tương phản vết nứt.
float lum = dot(rockTex, vec3(0.3, 0.55, 0.15)) / texMean;
vec3 rockCol = diffuseColor.rgb * mix(vec3(0.35 + 0.65 * lum), rockTex / texMean, 0.25) * 1.12;
rockCol *= mix(0.78, 1.05, smoothstep(0.3, 0.8, lum));
// Rêu cỏ trên mặt đá hướng lên.
float moss = smoothstep(0.55, 0.8, normalize(vWNrm).y) * 0.8;
rockCol = mix(rockCol, mossColor * (0.8 + 0.4 * lum), moss);
diffuseColor.rgb = mix(diffuseColor.rgb, rockCol, vRock);`);
    if (useNormal) {
      shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{
  // Normal map triplanar (whiteout blend) trong không gian thế giới → đổi sang không gian view.
  vec3 wn = normalize(vWNrm);
  vec3 nx = texture2D(rockNorm, tp.zy).xyz * 2.0 - 1.0;
  vec3 ny = texture2D(rockNorm, tp.xz).xyz * 2.0 - 1.0;
  vec3 nz = texture2D(rockNorm, tp.xy).xyz * 2.0 - 1.0;
  nx = vec3(nx.xy + wn.zy, abs(nx.z) * wn.x);
  ny = vec3(ny.xy + wn.xz, abs(ny.z) * wn.y);
  nz = vec3(nz.xy + wn.xy, abs(nz.z) * wn.z);
  vec3 bent = normalize(nx.zyx * tw.x + ny.xzy * tw.y + nz.xyz * tw.z);
  vec3 viewBent = normalize((viewMatrix * vec4(bent, 0.0)).xyz);
  normal = normalize(mix(normal, viewBent, 0.75 * vRock));
}`);
    }
  };
  material.customProgramCacheKey = () => `rock-${useNormal}`;
  return material;
}
