import { AKIMICHI_BLOCK, AKIMICHI_CART, AKIMICHI_WEDGE } from '../data/akimichi-trail';
import { ovalpx, poly, px, type G } from './gfx';

export function drawAkimichiLog(g: G, cleared: boolean) {
  const { x, y } = AKIMICHI_BLOCK;
  g.save();
  g.translate(cleared ? x + 13 : x, cleared ? y - 37 : y - 1);
  poly(g, [[0, 8], [9, 3], [13, 8], [11, 25], [6, 36], [-2, 38], [-5, 33]], 'rgba(35,32,24,.55)');
  poly(g, [[4, 2], [8, 0], [12, 4], [10, 16], [8, 21], [6, 32], [2, 36], [-5, 33], [-4, 27], [0, 14]], '#46372a');
  poly(g, [[5, 3], [10, 4], [8, 16], [6, 21], [4, 31], [-3, 31], [-2, 26], [2, 14]], '#765137');
  poly(g, [[5, 4], [8, 4], [5, 14], [4, 20], [1, 28], [-1, 28], [1, 20]], '#a47a4b');
  poly(g, [[9, 11], [15, 7], [17, 8], [15, 11], [9, 15]], '#60442e');
  poly(g, [[4, 8], [8, 5], [10, 6], [6, 12], [2, 13]], '#7a8050');
  poly(g, [[-3, 25], [1, 23], [3, 24], [1, 28], [-4, 29]], '#8b9257');
  ovalpx(g, 0, 32, 5, 4, '#4c392a');
  ovalpx(g, 0, 31, 4, 3, '#c6a071');
  ovalpx(g, 0, 31, 2, 1, '#8d6544');
  px(g, -2, 30, 2, 1, '#e2bd86');
  g.restore();
}

export function drawAkimichiProp(g: G, id: string) {
  if (id === AKIMICHI_WEDGE.id) {
    const { x, y } = AKIMICHI_WEDGE;
    ovalpx(g, x, y, 8, 3, 'rgba(49,37,27,.52)');
    poly(g, [[x - 8, y], [x - 4, y - 6], [x + 5, y - 10], [x + 8, y - 7], [x + 7, y - 3]], '#573b2b');
    poly(g, [[x - 6, y - 1], [x - 3, y - 5], [x + 5, y - 9], [x + 7, y - 6]], '#bf8d57');
    px(g, x + 1, y - 5, 5, 1, '#d7a577');
  } else if (id === AKIMICHI_CART.id) {
    const { x, y } = AKIMICHI_CART;
    ovalpx(g, x, y, 18, 5, 'rgba(48,41,27,.54)');
    px(g, x - 20, y - 7, 11, 3, '#544333');
    px(g, x - 20, y - 7, 8, 1, '#9c7b50');
    px(g, x - 12, y - 15, 26, 12, '#5a4130');
    px(g, x - 11, y - 14, 24, 9, '#a47549');
    px(g, x - 10, y - 8, 22, 1, '#71513a');
    px(g, x - 12, y - 15, 26, 2, '#c3975e');
    px(g, x - 10, y - 18, 9, 4, '#9a724b');
    px(g, x - 9, y - 19, 7, 2, '#ccad71');
    ovalpx(g, x + 5, y - 17, 6, 4, '#ae9f76');
    px(g, x + 2, y - 19, 5, 1, '#e7c991');
    px(g, x + 4, y - 20, 1, 5, '#6d5840');
    for (const offset of [-7, 9]) {
      ovalpx(g, x + offset, y - 4, 5, 5, '#473b33');
      ovalpx(g, x + offset, y - 4, 3, 3, '#ac8c62');
      px(g, x + offset - 1, y - 5, 2, 2, '#66513b');
    }
  }
}
