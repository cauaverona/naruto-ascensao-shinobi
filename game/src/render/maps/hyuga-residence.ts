import { HYUGA_FAMILY_NOTES, HYUGA_FLOOR_MARKS, HYUGA_HOST_FEET, HYUGA_WING } from '../../data/hyuga-residence';
import { leaf, makeRandom, ovalpx, poly, px, type G } from '../gfx';

const stone = '#aba094';
const trim = '#725d66';
const beam = '#443544';

export function drawHyugaWing(g: G) {
  const rand = makeRandom(7348);
  px(g, 398, 0, 250, 252, '#292e38');
  px(g, 398, 78, 119, 154, '#454d4a');
  px(g, 416, 93, 85, 58, '#555143');
  px(g, 410, 91, 100, 19, beam);
  px(g, 411, 91, 98, 2, '#857379');
  px(g, 414, 95, 92, 12, '#605558');
  for (let x = 416; x < 506; x += 9) {
    px(g, x, 97, 7, 8, '#77726a');
    px(g, x, 97, 6, 1, '#988678');
  }
  for (let i = 0; i < 92; i++) {
    const x = 415 + Math.floor(rand() * 87), y = 111 + Math.floor(rand() * 34);
    px(g, x, y, 2, 1, i % 3 ? '#66634f' : '#7f7660');
  }
  ovalpx(g, 479, 127, 13, 6, '#45494b');
  ovalpx(g, 479, 125, 12, 5, '#a2958d');
  ovalpx(g, 479, 124, 8, 3, '#688c8b');
  px(g, 474, 123, 8, 1, '#b9c2ac');
  px(g, 418, 146, 86, 79, '#706974');
  px(g, 418, 150, 86, 72, stone);
  px(g, 398, 166, 20, 37, trim);
  px(g, 398, 168, 20, 34, stone);
  for (let y = 153; y < 221; y += 13) {
    for (let x = 419 - (y % 2 ? 0 : 5); x < 503; x += 13) {
      const width = Math.min(12, 503 - x);
      px(g, x, y, width, 10, rand() > .45 ? '#c6b7a6' : '#baaa9e');
      px(g, x, y + 9, width, 1, '#947f78');
      px(g, x + 2, y + 1, Math.min(5, width - 2), 1, '#d6c2ae');
    }
  }
  for (const [x, y, size] of [[424, 145, 14], [474, 139, 18], [490, 146, 13], [426, 217, 9], [488, 215, 11]]) {
    leaf(g, x, y, size, 8, rand);
    for (let i = 0; i < 4; i++) {
      const dx = Math.round((rand() - .5) * size * 1.3), dy = Math.round((rand() - .5) * 6);
      px(g, x + dx, y + dy, 2, 1, i % 2 ? '#e0b6b6' : '#ad778a');
    }
  }
  const { x: hx, y: hy } = HYUGA_HOST_FEET;
  ovalpx(g, hx, hy + 3, 12, 4, '#89827b');
  px(g, hx - 18, hy - 16, 36, 10, '#594248');
  px(g, hx - 17, hy - 16, 34, 3, '#a07d78');
  for (const x of [hx - 16, hx + 13]) px(g, x, hy - 14, 3, 12, '#5a4447');
  px(g, hx + 7, hy - 19, 8, 3, '#ddbf94');

  px(g, 501, 84, 137, 142, beam);
  poly(g, [[510, 76], [515, 66], [528, 63], [536, 55], [617, 55], [625, 63], [635, 66], [642, 76]], '#463c4b');
  px(g, 536, 55, 81, 2, '#8b7785');
  px(g, 525, 65, 104, 2, '#675c6e');
  px(g, 515, 72, 122, 2, '#675c6e');
  for (let x = 539; x < 619; x += 9) {
    px(g, x, 58, 1, 7, '#564658');
    px(g, x - 8, 67, 1, 5, '#57495b');
  }
  px(g, 526, 111, 106, 111, '#86655b');
  for (let y = 114, row = 0; y < 221; y += 9, row++) {
    px(g, 526, y, 106, 8, row % 2 ? '#b68c70' : '#bf9679');
    px(g, 526, y, 106, 1, '#d2ad8a');
    for (let x = 532 + row % 3 * 12; x < 627; x += 34) {
      px(g, x, y + 1, 1, 7, '#9a7360');
      px(g, x + 6, y + 5, 7, 1, '#a68068');
    }
  }
  for (const x of [528, 561, 594]) {
    px(g, x, 80, 29, 31, '#b79890');
    px(g, x + 2, 82, 25, 25, '#f4e6cf');
    for (let i = 3; i < 24; i += 6) px(g, x + i, 82, 1, 25, '#af938c');
    for (const y of [89, 97, 105]) px(g, x + 2, y, 25, 1, '#af938c');
  }
  px(g, 519, 73, 117, 7, beam);
  px(g, 523, 73, 110, 1, '#97808c');
  px(g, 522, 107, 114, 4, beam);
  px(g, 526, 108, 106, 1, '#a8836a');
  px(g, 504, 165, 22, 37, trim);
  px(g, 504, 168, 22, 31, '#bd9b83');
  for (const y of [170, 180, 190, 198]) px(g, 506, y, 20, 1, '#836a63');
  for (const x of [499, 523]) {
    px(g, x, 132, 1, 4, '#382f3a');
    px(g, x - 3, 135, 7, 8, '#715448');
    px(g, x - 2, 137, 5, 4, '#e0af79');
    px(g, x - 1, 137, 2, 3, '#fbe0a5');
  }

  const { x: fx, y: fy } = HYUGA_FLOOR_MARKS;
  px(g, fx - 24, fy - 19, 68, 45, '#735461');
  px(g, fx - 22, fy - 17, 64, 41, '#a18486');
  px(g, fx - 20, fy - 15, 60, 37, '#c4a795');
  for (const [dx, dy] of [[-12, -8], [8, 6], [27, -3]]) {
    px(g, fx + dx, fy + dy, 8, 5, '#786171');
    px(g, fx + dx + 2, fy + dy, 3, 1, '#e9cf9f');
  }
  const { x: bx, y: by } = HYUGA_FAMILY_NOTES;
  ovalpx(g, bx, by - 3, 21, 4, '#987360');
  for (const x of [bx - 13, bx + 11]) px(g, x, by - 12, 3, 9, '#63434a');
  px(g, bx - 16, by - 17, 32, 8, '#765362');
  px(g, bx - 15, by - 17, 30, 2, '#af8590');
  poly(g, [[bx - 7, by - 19], [bx, by - 20], [bx + 7, by - 19], [bx + 7, by - 13],
    [bx, by - 14], [bx - 7, by - 13]], '#e8cd9e');
  px(g, bx - 1, by - 19, 1, 5, '#866777');
}

export function drawHyugaHallGate(g: G, opened: boolean) {
  const x = HYUGA_WING.gate;
  px(g, x - 2, 141, 23, 5, beam);
  px(g, x - 2, 141, 21, 1, '#b89885');
  px(g, x - 2, 146, 3, 54, '#674c55');
  px(g, x + 18, 146, 3, 54, '#674c55');
  if (opened) {
    px(g, x + 15, 146, 4, 53, '#b19a8e');
    return;
  }
  px(g, x + 1, 146, 17, 52, '#ad9090');
  for (const sx of [x + 3, x + 11]) {
    px(g, sx, 150, 6, 39, '#ede0c3');
    for (const y of [159, 169, 179]) px(g, sx, y, 6, 1, '#ac9290');
  }
  px(g, x + 8, 179, 3, 2, '#654c56');
}
