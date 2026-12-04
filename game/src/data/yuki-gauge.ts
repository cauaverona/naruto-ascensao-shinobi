export const YUKI_BANK = { id: 'yuki-margem', x: 483, y: 120, r: 17, label: 'Apoio da ponte norte' };
export const YUKI_ROPE = { id: 'yuki-amarras', x: 638, y: 149, r: 16, label: 'Amarras da ronda' };
export const YUKI_GAUGE = { id: 'yuki-regua', x: 460, y: 151, r: 11, label: 'Régua de cheia sob a ponte' };
export const YUKI_ICE = { x: 452, y: 124, w: 20, h: 33 };

export function onYukiIce(x: number, y: number) {
  return x >= YUKI_ICE.x && x < YUKI_ICE.x + YUKI_ICE.w
    && y >= YUKI_ICE.y && y < YUKI_ICE.y + YUKI_ICE.h;
}
