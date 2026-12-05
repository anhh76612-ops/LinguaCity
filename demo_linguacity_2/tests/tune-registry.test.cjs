// T6: sổ đăng ký thông số của bảng chỉnh.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { createRegistry } = load('tools/tune-registry.js');

function setup() {
  const SLOPE = { grassMax: 28, cliffMin: 40 };
  const LIGHT = { sunColor: '#ffebc8', sunIntensity: 2.1 };
  const reg = createRegistry();
  reg.group({ id: 'c1', title: 'C1. Phân loại', token: 'SLOPE', target: SLOPE, params: [
    { key: 'grassMax', label: 'Ngưỡng cỏ', min: 0, max: 60, step: 1 },
    { key: 'cliffMin', label: 'Ngưỡng vách', min: 5, max: 80, step: 1 },
  ] });
  reg.group({ id: 'c8', title: 'C8. Ánh sáng', token: 'LIGHT', target: LIGHT, params: [
    { key: 'sunIntensity', label: 'Nắng', min: 0, max: 5, step: 0.05, kind: 'live' },
  ] });
  return { reg, SLOPE, LIGHT };
}

test('set kẹp trong khoảng, làm tròn theo bước và sửa thẳng vào tokens', () => {
  const { reg, SLOPE, LIGHT } = setup();
  assert.equal(reg.set('c1', 'grassMax', 99).key, 'grassMax');
  assert.equal(SLOPE.grassMax, 60);
  reg.set('c1', 'cliffMin', 33.6);
  assert.equal(SLOPE.cliffMin, 34);
  assert.equal(reg.set('c8', 'sunIntensity', 1.234).kind, 'live');
  assert.equal(LIGHT.sunIntensity, 1.25);
  assert.equal(reg.set('c1', 'khong-co', 1), null);
  assert.equal(reg.set('c1', 'grassMax', 'abc'), null);
});

test('snapshot chỉ chứa giá trị đã đổi; load khôi phục đúng; reset về mặc định', () => {
  const a = setup();
  a.reg.set('c1', 'cliffMin', 50);
  a.reg.set('c8', 'sunIntensity', 3);
  const snap = a.reg.snapshot();
  assert.deepEqual(snap, { c1: { cliffMin: 50 }, c8: { sunIntensity: 3 } });
  const b = setup();
  b.reg.load(JSON.parse(JSON.stringify(snap)));
  assert.deepEqual(b.SLOPE, { grassMax: 28, cliffMin: 50 });
  assert.equal(b.LIGHT.sunIntensity, 3);
  b.reg.load({ nhomCu: { x: 1 } });
  b.reg.reset();
  assert.deepEqual(b.SLOPE, { grassMax: 28, cliffMin: 40 });
});

test('Xuất thông số cho ra mã tokens.js chạy được và đúng giá trị', () => {
  const { reg } = setup();
  reg.set('c1', 'grassMax', 31);
  const src = reg.toTokensSource();
  const mod = new Function(`${src.replace(/export const/g, 'const')}; return { SLOPE, LIGHT };`)();
  assert.deepEqual(mod.SLOPE, { grassMax: 31, cliffMin: 40 });
  assert.deepEqual(mod.LIGHT, { sunColor: '#ffebc8', sunIntensity: 2.1 });
});
