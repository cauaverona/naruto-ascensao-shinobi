import { ctx, makeRandom, offscreen, ovalpx, poly, px, type G } from '../gfx';

const petals = [
  ['#854c78', '#b66f9c', '#e7a8bb'],
  ['#a17144', '#e0a964', '#f7d686'],
  ['#67578a', '#9881b6', '#cfb3d4'],
  ['#ac755b', '#e8b5a3', '#f6ddc6'],
];

function flowers(g: G, x: number, y: number, palette: number, seed: number) {
  const random = makeRandom(seed), [shade, mid, light] = petals[palette];
  px(g, x - 5, y, 11, 6, '#855843');
  px(g, x - 5, y, 11, 2, '#c78f69');
  px(g, x + 2, y + 2, 2, 4, '#aa7553');
  for (let i = 0; i < 6; i++) {
    const stem = x - 5 + Math.floor(random() * 11), top = y - 3 - Math.floor(random() * 8);
    px(g, stem, top + 1, 1, y - top, '#496447');
    px(g, stem - 1, top + 3, 3, 1, '#6c8a59');
    px(g, stem - 2, top, 5, 2, shade);
    px(g, stem - 1, top - 1, 3, 2, mid);
    px(g, stem, top, 1, 1, light);
  }
}

export function drawBouquetDelivery(g: G, x: number, y: number, indoors: boolean, delivered: boolean) {
  ovalpx(g, x, y, 11, 3, indoors ? '#8e9a86' : '#89886a');
  px(g, x - 8, y - 10, 16, 9, '#674e46');
  px(g, x - 9, y - 12, 18, 4, indoors ? '#99a68e' : '#997b61');
  px(g, x - 7, y - 12, 14, 1, indoors ? '#cedac0' : '#c9a37b');
  if (delivered) flowers(g, x, y - 12, indoors ? 3 : 2, x + y);
  else {
    px(g, x - 4, y - 14, 8, 2, '#dfc7a1');
    px(g, x - 2, y - 14, 4, 1, '#a88574');
  }
}

export function yamanakaWorktable() {
  const image = offscreen(28, 19), g = ctx(image);
  ovalpx(g, 14, 16, 13, 2, 'rgba(86,64,48,.48)');
  for (const x of [4, 21]) {
    px(g, x, 9, 4, 8, '#593a32');
    px(g, x + 1, 9, 2, 7, '#9a6850');
    px(g, x + 1, 13, 1, 2, '#c18e60');
  }
  px(g, 6, 13, 16, 2, '#684638');
  px(g, 8, 13, 13, 1, '#9f6f50');
  poly(g, [[1, 9], [5, 6], [23, 6], [27, 9], [25, 12], [3, 12]], '#593a32');
  poly(g, [[3, 9], [6, 7], [22, 7], [25, 9], [23, 10], [4, 10]], '#bc8b62');
  px(g, 5, 9, 18, 1, '#e0ab77');
  px(g, 6, 11, 7, 1, '#855941');
  px(g, 16, 11, 8, 1, '#855941');
  px(g, 5, 6, 10, 2, '#c3a47f');
  px(g, 6, 5, 8, 2, '#f1daba');
  px(g, 7, 6, 5, 1, '#dbbb94');
  for (const [x, y] of [[17, 3], [20, 4], [22, 2]]) {
    px(g, x, y + 1, 1, 5 - y, '#697b58');
    px(g, x - 1, y, 3, 2, '#b585a6');
    px(g, x, y, 1, 1, '#d7aec8');
  }
  return image;
}
