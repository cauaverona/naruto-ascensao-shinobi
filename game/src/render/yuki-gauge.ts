import { YUKI_ICE } from '../data/yuki-gauge';
import { poly, px, type G } from './gfx';

export function drawYukiShelf(g: G) {
  const { x, y, w, h } = YUKI_ICE;
  px(g, x + 1, y + 1, w, h + 3, 'rgba(29,77,94,.65)');
  poly(g, [[x, y], [x+w-2, y], [x+w, y+7], [x+w, y+h-6],
    [x+w-3, y+h], [x+2, y+h], [x, y+h-3]], '#709fae');
  poly(g, [[x+2, y], [x+w-3, y], [x+w-2, y+8], [x+w-2, y+h-7],
    [x+w-5, y+h-2], [x+3, y+h-2], [x+1, y+h-6]], '#a4d1d3');
  const lines = [
    [[1, 9], [9, 12], [15, 8], [17, 8], [9, 14], [1, 11]],
    [[18, 17], [10, 18], [4, 24], [2, 24], [10, 16], [18, 15]],
    [[5, 30], [12, 27], [17, 21], [17, 23], [12, 29], [5, 31]],
  ];
  for (const line of lines) poly(g, line.map(([dx, dy]) => [x + dx, y + dy]), '#d4eeee');
  for (const [dx, dy] of [[4, 6], [7, 18], [12, 4], [13, 14], [15, 26], [6, 27]]) {
    px(g, x + dx, y + dy, 2, 1, '#e7faf2');
  }
  px(g, x + 3, y + h - 1, w - 8, 1, '#5a889d');
}
