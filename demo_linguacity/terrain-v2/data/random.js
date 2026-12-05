// Ngẫu nhiên tất định theo seed (không dùng Math.random).

/** mulberry32: trả về hàm () => số trong [0, 1). */
export function seededRandom(seed) {
  let a = (seed >>> 0) || 0x9e3779b9;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Băm một chuỗi/tên thành seed con, để mỗi thành phần có dãy ngẫu nhiên riêng mà vẫn tất định. */
export function subSeed(seed, name) {
  let h = (seed >>> 0) ^ 0x811c9dc5;
  for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 0x01000193);
  return h >>> 0;
}
