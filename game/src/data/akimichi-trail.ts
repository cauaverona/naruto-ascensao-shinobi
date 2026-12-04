export const AKIMICHI_LOG = { id: 'akimichi-tronco', x: 340, y: 320, r: 15, label: 'Tronco da trilha sul' };
export const AKIMICHI_WEDGE = { id: 'akimichi-calco', x: 266, y: 235, r: 15, label: 'Calço de madeira da patrulha' };
export const AKIMICHI_CART = { id: 'akimichi-carroca', x: 545, y: 313, r: 16, label: 'Carroça de mantimentos' };
export const AKIMICHI_BLOCK = { x: 352, y: 302, w: 9, h: 36 };

export function onAkimichiBlockedTrail(x: number, y: number) {
  return x >= AKIMICHI_BLOCK.x && x < AKIMICHI_BLOCK.x + AKIMICHI_BLOCK.w
    && y >= AKIMICHI_BLOCK.y && y < AKIMICHI_BLOCK.y + AKIMICHI_BLOCK.h;
}
