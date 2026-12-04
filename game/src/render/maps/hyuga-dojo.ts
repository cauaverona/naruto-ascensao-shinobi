import {
  HYUGA_DOJO_BOARD, HYUGA_DOJO_EXIT, HYUGA_DOJO_NAME, HYUGA_DOJO_SIZE,
  HYUGA_DOJO_STREET, HYUGA_DOJO_TARGET, HYUGA_DOJO_WALLS,
} from '../../data/hyuga-dojo';
import {
  HYUGA_GATE, HYUGA_HOST, HYUGA_RESIDENCE_BOUNDS, HYUGA_RESIDENCE_SIZE, HYUGA_RESIDENCE_WALLS, HYUGA_WING, onHyugaResidenceFloor,
} from '../../data/hyuga-residence';
import { ctx, leaf, makeRandom, offscreen, ovalpx, poly, px, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';
import { drawHyugaWing } from './hyuga-residence';

const cedar = '#654a45';
const frame = '#392f3b';
const indigo = '#43435c';
const lavender = '#afa7ba';

function shoji(g: G, x: number, y: number, w: number) {
  px(g, x - 2, y - 2, w + 4, 49, frame);
  px(g, x, y, w, 45, '#c6b5aa');
  for (let i = 0; i < w; i += 9) {
    px(g, x + i + 1, y + 1, 7, 42, ((i / 9) % 2) ? '#e8d9c1' : '#f4e6cf');
    px(g, x + i + 3, y + 5, 2, 32, 'rgba(255,249,226,.32)');
  }
  for (const yy of [8, 19, 30, 41]) px(g, x, y + yy, w, 1, '#a38985');
  px(g, x, y + 44, w, 2, '#8e6a58');
}

function emblem(g: G, x: number, y: number, color: string) {
  poly(g, [[x - 8, y], [x, y - 7], [x + 8, y], [x, y + 7]], color);
  poly(g, [[x - 5, y], [x, y - 4], [x + 5, y], [x, y + 4]], indigo);
  px(g, x - 1, y - 2, 3, 4, color);
}

export function hyugaDoorPlaque() {
  const img = offscreen(19, 21), g = ctx(img);
  px(g, 8, 1, 3, 4, cedar);
  px(g, 1, 4, 17, 16, frame);
  px(g, 2, 5, 15, 13, '#7f738d');
  px(g, 3, 6, 13, 11, indigo);
  poly(g, [[4, 11], [9, 7], [15, 11], [9, 16]], '#efe0b6');
  px(g, 8, 10, 3, 3, indigo);
  return img;
}

function lantern() {
  const img = offscreen(20, 31), g = ctx(img);
  ovalpx(g, 10, 27, 9, 3, '#343b43');
  px(g, 6, 19, 8, 9, '#656674');
  px(g, 7, 19, 2, 8, '#9a9197');
  px(g, 3, 12, 14, 9, '#514b59');
  px(g, 6, 12, 8, 7, '#dbbb8b');
  px(g, 8, 12, 2, 7, '#fcdf9b');
  px(g, 3, 19, 14, 2, '#a49696');
  poly(g, [[1, 12], [5, 8], [8, 8], [10, 4], [12, 8], [15, 8], [19, 12]], '#6a6576');
  px(g, 3, 11, 15, 1, '#aca0a6');
  return img;
}

function plum(seed: number) {
  const img = offscreen(68, 67), g = ctx(img), rand = makeRandom(seed);
  ovalpx(g, 34, 63, 22, 3, '#454a4e');
  poly(g, [[25, 62], [32, 54], [30, 39], [17, 29], [20, 26], [33, 34], [36, 16], [40, 15], [38, 38], [49, 29], [54, 28], [48, 35], [40, 46], [41, 55], [48, 61]], '#514247');
  poly(g, [[29, 62], [34, 50], [34, 39], [37, 31], [36, 54], [40, 61]], '#947268');
  const blooms = [[15, 27, 13, 9], [20, 18, 16, 10], [35, 13, 18, 11], [47, 20, 17, 10], [55, 28, 12, 8], [41, 26, 15, 10]];
  for (const [x, y, rx, ry] of blooms) {
    ovalpx(g, x, y + 3, rx, ry, '#59455b');
    ovalpx(g, x - 1, y, rx - 1, ry - 1, '#99687e');
    ovalpx(g, x - 3, y - 2, rx - 4, ry - 2, '#b88393');
    for (let i = 0; i < 19; i++) {
      const dx = Math.round((rand() - .5) * rx * 1.6), dy = Math.round((rand() - .5) * ry * 1.7);
      if ((dx / rx) ** 2 + (dy / ry) ** 2 < .78) px(g, x + dx, y + dy, i % 3 ? 2 : 3, 1, i % 4 ? '#d8aeb2' : '#e8c5bf');
    }
  }
  return img;
}

function target() {
  const img = offscreen(27, 39), g = ctx(img);
  ovalpx(g, 13, 35, 13, 3, '#766e59');
  px(g, 7, 28, 13, 7, frame);
  px(g, 9, 22, 9, 10, cedar);
  px(g, 11, 24, 3, 7, '#a38262');
  poly(g, [[3, 6], [10, 3], [17, 3], [24, 6], [21, 24], [5, 24]], '#694d43');
  poly(g, [[5, 7], [11, 4], [16, 4], [22, 7], [19, 22], [7, 22]], '#b68161');
  px(g, 9, 6, 8, 16, '#d0a27e');
  for (const [x, y] of [[9, 10], [17, 10], [9, 17], [17, 17]]) {
    ovalpx(g, x, y, 2, 2, indigo);
    px(g, x, y, 1, 1, '#e0d3be');
  }
  return img;
}

export function buildHyugaDojo(hallOpen: () => boolean): GameMap {
  const { w, h } = HYUGA_DOJO_SIZE;
  const ground = offscreen(HYUGA_RESIDENCE_SIZE.w, h), g = ctx(ground), mb = new MapBuilder(), rand = makeRandom(5357);
  px(g, 0, 0, w, h, '#292e38');
  px(g, 24, 16, w - 48, h - 28, '#50545a');
  px(g, 33, 74, w - 66, 169, '#a29a8e');
  for (let i = 0; i < 1500; i++) {
    const x = 35 + Math.floor(rand() * 362), y = 80 + Math.floor(rand() * 163);
    px(g, x, y, i % 3 ? 1 : 2, 1, i % 4 ? '#b7a997' : '#8f8983');
  }
  px(g, 94, 76, 244, 113, '#5a4a4b');
  px(g, 98, 79, 236, 106, '#898472');
  for (let row = 0; row < 5; row++) for (let column = 0; column < 6; column++) {
    const x = 101 + column * 38, y = 81 + row * 20;
    px(g, x, y, 37, 19, (column + row) % 2 ? '#c3b897' : '#d4c49f');
    px(g, x, y + 17, 37, 2, (column + row) % 2 ? '#9e947d' : '#aa9e81');
    for (let n = 0; n < 15; n++) {
      const dx = 1 + Math.floor(rand() * 33), dy = 1 + Math.floor(rand() * 15);
      px(g, x + dx, y + dy, 3, 1, n % 2 ? 'rgba(255,246,207,.25)' : 'rgba(116,93,66,.13)');
    }
  }
  for (const [rx, ry, color] of [[64, 27, '#8b7d86'], [62, 25, '#bcadb2'], [57, 22, '#c9b9ae']] as const) {
    ovalpx(g, 216, 141, rx, ry, color);
  }
  for (const x of [175, 257]) {
    px(g, x - 6, 154, 12, 2, '#786c78');
    px(g, x - 5, 155, 10, 1, lavender);
  }
  px(g, 32, 23, w - 64, 56, cedar);
  for (const x of [46, 115, 263, 332]) shoji(g, x, 28, 54);
  px(g, 31, 16, 370, 10, frame);
  px(g, 35, 16, 362, 2, '#8a7d87');
  px(g, 30, 75, 372, 8, frame);
  px(g, 31, 75, 370, 2, '#a8836a');
  for (const x of [34, 104, 173, 254, 322, 390]) {
    px(g, x, 23, 7, 53, frame);
    px(g, x + 1, 23, 2, 53, '#977364');
  }
  px(g, 192, 28, 48, 41, '#79656c');
  px(g, 195, 29, 42, 35, indigo);
  px(g, 199, 32, 34, 1, lavender);
  emblem(g, 216, 46, '#e1ceb7');
  px(g, 195, 62, 42, 3, '#a07261');
  for (const [x, y] of [[54, 115], [378, 100], [363, 139]]) {
    leaf(g, x, y, 16, 8, rand);
    for (let i = 0; i < 5; i++) px(g, x - 11 + i * 5, y + 7, 3, 2, i % 2 ? '#d0a7a7' : '#a27885');
  }
  ovalpx(g, 65, 155, 30, 27, '#655e66');
  ovalpx(g, 64, 154, 27, 23, '#a39b9b');
  ovalpx(g, 64, 153, 23, 20, '#476970');
  ovalpx(g, 62, 151, 20, 17, '#527d81');
  for (const [x, y, len] of [[48, 146, 12], [58, 160, 18], [60, 141, 14], [49, 158, 6], [62, 167, 12]]) {
    px(g, x, y, len, 1, '#89a7a2');
  }
  for (const [x, y] of [[55, 150], [72, 157]]) {
    px(g, x, y, 5, 2, '#e9b798'); px(g, x + 2, y, 2, 2, '#b67670'); px(g, x - 1, y + 1, 2, 2, '#dca28c');
  }
  for (const [x, y] of [[49, 133], [87, 133], [42, 163], [75, 176], [49, 180], [81, 181], [66, 136], [38, 150]]) {
    ovalpx(g, x, y, 4, 2, '#827f84');
    px(g, x - 2, y - 2, 4, 2, '#b7a8a7');
    px(g, x - 2, y - 2, 2, 1, '#d3c3b7');
  }
  for (const [x, y] of [[110, 185], [134, 194], [84, 225], [110, 217], [313, 194], [322, 215], [352, 181], [386, 179]]) {
    px(g, x, y, 3, 1, '#bf909e'); px(g, x + 1, y - 1, 2, 1, '#dfb2b7');
  }
  for (let y = 193; y <= 238; y += 15) {
    for (let x = 177; x < 240; x += 20) {
      px(g, x, y, 18, 13, '#78737b');
      px(g, x + 1, y + 1, 17, 10, '#bcb0aa');
      px(g, x + 2, y + 1, 13, 1, '#e2cebc');
    }
  }
  px(g, 188, 240, 56, 8, frame);
  px(g, 190, 239, 52, 4, '#76647d');
  for (const [x, y] of [[61, 113], [376, 144], [370, 233], [62, 226]]) mb.item(x, y, plum(x + y));
  for (const [x, y] of [[87, 197], [345, 202], [99, 94], [332, 94]]) mb.item(x, y, lantern());
  mb.item(HYUGA_DOJO_TARGET.x, 134, target());
  mb.item(HYUGA_DOJO_BOARD.x, 181, hyugaDoorPlaque());
  drawHyugaWing(g);

  return {
    id: 'dojo-hyuga', name: HYUGA_DOJO_NAME, region: 'Konohagakure · Residência do clã Hyūga', w: ground.width, h, ground,
    bounds: HYUGA_RESIDENCE_BOUNDS, things: mb.things, walls: [...HYUGA_DOJO_WALLS, ...HYUGA_RESIDENCE_WALLS], interior: true,
    walkable: (x, y) => onHyugaResidenceFloor(x, y, x < HYUGA_WING.gate || hallOpen()),
    lights: [{ x: 88, y: 178, r: 28 }, { x: 345, y: 184, r: 28 }, { x: 454, y: 163, r: 26 }, { x: 574, y: 151, r: 28 }],
    spots: [HYUGA_DOJO_TARGET, HYUGA_DOJO_BOARD, HYUGA_HOST, HYUGA_GATE],
    exits: [{ rect: HYUGA_DOJO_EXIT, to: 'rua', arrive: HYUGA_DOJO_STREET, label: 'Rua da Academia' }],
  };
}
