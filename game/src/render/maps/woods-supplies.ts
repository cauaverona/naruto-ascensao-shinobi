import type { WoodsSupplySpot } from '../../data/konoha-forest';
import { ovalpx, poly, px, type G } from '../gfx';

export function drawWoodsSupply(g: G, { x, y, kind }: WoodsSupplySpot, ready = true) {
  if (kind === 'caixa') {
    ovalpx(g, x + 2, y, 12, 3, '#3a402c');
    poly(g, [[x - 10, y - 10], [x - 5, y - 15], [x + 8, y - 15], [x + 11, y - 11],
      [x + 11, y - 2], [x + 8, y], [x - 10, y - 1]], '#382b24');
    poly(g, [[x - 9, y - 11], [x - 5, y - 14], [x + 8, y - 14], [x + 10, y - 11]], '#a18253');
    px(g, x - 9, y - 10, 18, 8, '#806041');
    px(g, x - 8, y - 9, 16, 1, '#b18959');
    px(g, x - 8, y - 5, 16, 1, '#584330');
    for (const strap of [-6, 6]) {
      px(g, x + strap, y - 10, 2, 8, '#465647');
      px(g, x + strap, y - 10, 1, 2, '#8a9b6e');
    }
    px(g, x - 2, y - 9, 5, 4, '#473827');
    px(g, x - 1, y - 8, 3, 2, '#e1bd74');
    if (!ready) {
      px(g, x - 8, y - 12, 17, 4, '#46382d');
      px(g, x - 6, y - 17, 15, 5, '#5d4735');
      px(g, x - 6, y - 17, 15, 1, '#a18253');
    }
    return;
  }

  ovalpx(g, x + 1, y, 7, 2, '#444333');
  poly(g, [[x - 5, y - 1], [x - 4, y - 13], [x + 1, y - 15], [x + 5, y - 12],
    [x + 4, y - 2], [x + 6, y], [x - 1, y - 1]], '#4c392c');
  px(g, x - 3, y - 12, 5, 9, '#836545');
  px(g, x - 2, y - 12, 1, 8, '#ab8559');
  if (kind === 'marca') {
    px(g, x - 3, y - 11, 6, 2, '#d8b579');
    px(g, x - 2, y - 7, 5, 2, '#d8b579');
  } else if (ready) {
    px(g, x, y - 11, 3, 8, '#ba793d');
    px(g, x - 1, y - 9, 3, 4, '#dd9f51');
    px(g, x, y - 9, 1, 2, '#ffe1a0');
    px(g, x + 2, y - 5, 2, 2, '#d08b4b');
  }
}
