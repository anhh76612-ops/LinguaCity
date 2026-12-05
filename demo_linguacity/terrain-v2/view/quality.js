// Chọn mức chất lượng theo thiết bị. Mục tiêu hiệu năng chính: Android WebView tầm trung.
import { QUALITY } from '../style/tokens.js';

/** Có thể ép bằng ?quality=mobile|desktop. */
export function pickQuality(search = globalThis.location?.search ?? '', nav = globalThis.navigator) {
  const forced = new URLSearchParams(search).get('quality');
  if (forced === 'mobile' || forced === 'desktop') return { tier: forced, ...QUALITY[forced] };
  const ua = nav?.userAgent ?? '';
  const coarse = globalThis.matchMedia?.('(pointer: coarse)').matches ?? false;
  const tier = /Android|iPhone|iPad|Mobile/i.test(ua) || coarse ? 'mobile' : 'desktop';
  return { tier, ...QUALITY[tier] };
}
