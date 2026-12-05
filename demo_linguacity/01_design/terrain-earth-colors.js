import * as THREE from 'three';

const smooth = THREE.MathUtils.smoothstep;

// ── Bảng màu Bước 2: Cỏ xanh tự nhiên, Đất nâu đậm ấm, Đá xám đậm (chỉ ở vùng cao + dốc) ──

// 1. Thảm cỏ (Flat / gentle ground)
const meadowGreen   = new THREE.Color('#5f8728');  // cỏ xanh tự nhiên
const oliveGreen    = new THREE.Color('#749832');  // cỏ sáng đón nắng
const warmGrass     = new THREE.Color('#80a138');  // mảng cỏ vàng nắng nhẹ
const darkGreen     = new THREE.Color('#3c611b');  // cỏ rậm / vùng ẩm ven suối

// 2. Lớp Đất Nâu (Bờ suối ẩm & Sườn dốc thấp/vừa)
const wetBank       = new THREE.Color('#5c4936');  // đất bùn/cát ẩm nâu sẫm sát mép nước
const dirtDark      = new THREE.Color('#543c2a');  // đất nâu sẫm
const dirtBrown     = new THREE.Color('#7a583b');  // đất nâu ấm trung tính
const dirtLight     = new THREE.Color('#8c6848');  // đất nâu sáng đón nắng

// 3. Lớp Đá Xám Đậm (Chỉ lộ ở vùng vừa CAO vừa DỐC)
const rockLight     = new THREE.Color('#5b5f63');  // đá xám đậm mặt đón nắng
const rockGray      = new THREE.Color('#474b4e');  // đá xám đậm trung tính
const rockDark      = new THREE.Color('#282b2e');  // khe nứt sâu

// 4. Đáy suối & Bãi cát biển
const riverbed      = new THREE.Color('#3b5a5e');  // lòng suối xanh rêu-ngọc
const beach         = new THREE.Color('#b89b6e');  // cát vàng nâu dịu ở vịnh biển (không chói trắng)

export function colorEarthGround(geometry, riverOffset, inland) {
  const { position, normal, color } = geometry.attributes;
  const tint = new THREE.Color();
  const layer = new THREE.Color();

  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const bank = riverOffset(x, z), coast = inland(x, z);
    const nx = normal.getX(i), ny = Math.max(.01, normal.getY(i)), nz = normal.getZ(i);
    const slope = Math.hypot(nx, nz) / ny;

    const noise1 = Math.sin(x * .23 + z * .16) * Math.cos(z * .31 - x * .11);
    const noise2 = Math.sin(x * .41 + z * .29) * Math.sin(z * .19 - x * .37);
    const strata = Math.sin(y * 6.5 + .8 * Math.sin(x * .36 + z * .21));

    // 1. Thảm cỏ đồng bằng & đỉnh gò
    tint.copy(meadowGreen).lerp(oliveGreen, .35 + .22 * noise1);
    const sunlitPatch = smooth(noise1, -.15, .65) * (1 - smooth(slope, .12, .35));
    tint.lerp(warmGrass, sunlitPatch * .40);

    // Cỏ xanh đậm hơn ở vùng ẩm ven suối
    const nearWater = 1 - smooth(bank, .6, 5.0);
    tint.lerp(darkGreen, nearWater * .35 * (1 - smooth(slope, .25, .65)));

    // 2. Sườn dốc thấp & vừa -> Lộ lớp ĐẤT NÂU đậm ấm
    const dirtMask = smooth(slope, .22, .65);
    layer.copy(dirtDark).lerp(dirtBrown, .45 + .25 * noise1);
    layer.lerp(dirtLight, smooth(noise2, -.2, .6) * .35);
    tint.lerp(layer, dirtMask * .88);

    // 3. Lớp ĐÁ XÁM ĐẬM — Chỉ xuất hiện khi vừa CAO (y > 1.8) VÀ DỐC (slope > 0.72)
    const highEnough = smooth(y, 1.6, 3.4);
    const steepEnough = smooth(slope, .68, 1.25);
    const rockMask = highEnough * steepEnough;
    if (rockMask > .01) {
      layer.copy(rockGray).lerp(rockLight, .28 + .25 * smooth(strata, -.3, .6));
      layer.lerp(rockDark, (1 - smooth(strata, -.2, .45)) * .35);
      tint.lerp(layer, rockMask * .92);
    }

    // 4. Bờ suối (đất nâu ẩm, KHÔNG dùng màu trắng/cát sáng ở ven suối)
    const riverBankMask = 1 - smooth(bank, .05, 1.35);
    tint.lerp(dirtBrown, riverBankMask * .55);
    tint.lerp(wetBank, (1 - smooth(bank, -.05, .62)) * .88);

    // 5. Bãi cát vịnh biển & Lòng suối
    tint.lerp(beach, (1 - smooth(coast, 0.9, 3.6)) * .85);
    tint.lerp(wetBank, (1 - smooth(coast, -.15, .95)) * .65);
    tint.lerp(riverbed, Math.max(1 - smooth(bank, -.35, .02), 1 - smooth(coast, -.75, .05)));

    color.setXYZ(i, tint.r, tint.g, tint.b);
  }
}
