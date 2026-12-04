import {
  AKIMICHI_CARGO_POSTS, AKIMICHI_PATIO_EXIT, AKIMICHI_PATIO_MAP, AKIMICHI_PATIO_NAME, AKIMICHI_PATIO_STREET,
  AKIMICHI_PAVILION, AKIMICHI_PAVILION_SPRITE, AKIMICHI_PAVILION_WALL, type AkimichiLoad,
} from '../../data/akimichi-pavilion';
import pavilionSrc from '../../assets/akimichi-pavilhao.png';
import treeASrc from '../../assets/tree-a.png';
import treeBSrc from '../../assets/tree-b.png';
import { ctx, loadImage, makeRandom, offscreen, ovalpx, poly, px, tiles, treeArt, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

function cargoPostArt(trestle: boolean) {
  const image = offscreen(24, 21), g = ctx(image);
  ovalpx(g, 12, 18, 9, 2, 'rgba(92,64,40,.47)');
  if (trestle) {
    poly(g, [[5, 17], [8, 9], [11, 9], [9, 17]], '#634735');
    poly(g, [[15, 9], [18, 9], [21, 17], [17, 17]], '#634735');
    px(g, 8, 13, 11, 2, '#956b48');
    poly(g, [[2, 8], [6, 5], [20, 5], [23, 8], [22, 11], [3, 11]], '#76523b');
    px(g, 6, 6, 13, 2, '#c49b64');
    px(g, 4, 9, 17, 1, '#a8784f');
  } else {
    px(g, 8, 2, 4, 17, '#634735');
    px(g, 9, 3, 2, 14, '#ab7a50');
    poly(g, [[11, 3], [20, 3], [18, 6], [20, 9], [11, 9]], '#9b5341');
    px(g, 12, 4, 6, 1, '#d58553');
    px(g, 13, 6, 3, 1, '#efcb8d');
  }
  return image;
}

export function akimichiWaypost() {
  const image = offscreen(24, 25), g = ctx(image);
  px(g, 10, 8, 4, 16, '#70503b');
  px(g, 11, 10, 1, 13, '#b18355');
  poly(g, [[1, 5], [5, 1], [19, 1], [23, 5], [23, 16], [1, 16]], '#593d33');
  px(g, 3, 5, 18, 9, '#a3533c');
  px(g, 5, 3, 14, 1, '#de9160');
  poly(g, [[8, 12], [13, 7], [15, 7], [10, 12]], '#e8b877');
  px(g, 9, 7, 2, 2, '#f3d2a0');
  px(g, 12, 5, 2, 2, '#f3d2a0');
  px(g, 15, 8, 3, 2, '#f3d2a0');
  px(g, 12, 10, 3, 2, '#f3d2a0');
  return image;
}

export function buildAkimichiPatio(): GameMap {
  const w = 480, h = 304;
  const ground = offscreen(w, h), g = ctx(ground), random = makeRandom(7402), T = tiles(), mb = new MapBuilder();
  for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) {
    const courtyard = ((x + 8 - 238) / 161) ** 2 + ((y + 8 - 144) / 108) ** 2 < .9 + random() * .16;
    const lane = x >= 224 && x < 256 && y >= 224;
    g.drawImage((lane ? T.stone : courtyard ? T.earth : T.grass)[Math.floor(random() * 8)], x, y);
  }

  const { x, y, w: wallWidth, h: wallHeight } = AKIMICHI_PAVILION_WALL;
  mb.wall(x, y, wallWidth, wallHeight);
  const pavilion = AKIMICHI_PAVILION_SPRITE;
  ovalpx(g, AKIMICHI_PAVILION.x, pavilion.base, 38, 4, '#8f7452');
  for (const yy of [136, 152]) for (const xx of [155, 171, 187]) {
    g.drawImage(T.stone[Math.floor((xx + yy) / 16) % 8], xx, yy);
  }
  mb.item(AKIMICHI_CARGO_POSTS.ida.x, AKIMICHI_CARGO_POSTS.ida.y - 3, cargoPostArt(false));
  mb.item(AKIMICHI_CARGO_POSTS.contorno.x, AKIMICHI_CARGO_POSTS.contorno.y - 3, cargoPostArt(true));
  for (const post of Object.values(AKIMICHI_CARGO_POSTS)) {
    for (let i = 0; i < 10; i++) {
      const angle = i * Math.PI / 5;
      px(g, post.x + Math.cos(angle) * 14, post.y + Math.sin(angle) * 7, 3, 1, '#b99561');
    }
  }

  const trees = [treeArt(81), treeArt(472)];
  const treeImages = [loadImage(treeASrc), loadImage(treeBSrc)];
  treeImages.forEach((img, i) => img.addEventListener('load', () => {
    for (const t of mb.things) if (t.img === trees[i]) t.img = img;
  }));
  for (const [tx, ty, kind] of [
    [24, 89, 0], [64, 77, 1], [106, 69, 0], [364, 64, 1], [417, 78, 0], [459, 118, 1],
    [26, 180, 1], [45, 245, 0], [90, 280, 1], [156, 296, 0], [373, 296, 0], [422, 254, 1], [458, 212, 0],
  ]) {
    ovalpx(g, tx + 4, ty - 1, 20, 5, '#819450');
    mb.item(tx, ty, trees[kind]);
    mb.wall(tx - 5, ty - 4, 10, 6);
  }
  for (const [start, end, by] of [[89, 144, 88], [218, 358, 86], [85, 209, 272], [271, 388, 272]]) {
    const fence = offscreen(end - start, 15), fg = ctx(fence);
    const length = end - start;
    for (const yy of [4, 9]) {
      px(fg, 0, yy, length, 3, '#72563c');
      px(fg, 0, yy, length, 1, '#bb9760');
    }
    for (let i = 1; i <= length - 4; i += 14) {
      px(fg, i, 1, 4, 14, '#836241');
      px(fg, i, 1, 2, 12, '#b68f56');
    }
    mb.item((start + end) / 2, by, fence);
    mb.wall(start, by - 3, length, 4);
  }
  mb.item(269, 268, akimichiWaypost());
  const flags = offscreen(53, 18), fg = ctx(flags);
  px(fg, 2, 2, 3, 16, '#77563d');
  px(fg, 48, 2, 3, 16, '#77563d');
  for (let i = 4; i < 49; i++) px(fg, i, 4 + Math.sin((i - 4) * Math.PI / 45) * 3, 1, 1, '#6b5138');
  for (const i of [11, 22, 33, 43]) {
    const vy = i === 22 || i === 33 ? 7 : 6;
    poly(fg, [[i - 3, vy], [i + 3, vy], [i + 1, vy + 5]], '#bb624a');
    px(fg, i - 2, vy, 4, 1, '#ef9e66');
  }
  mb.item(240, 279, flags, 265);

  return {
    id: AKIMICHI_PATIO_MAP, name: AKIMICHI_PATIO_NAME, region: 'Konohagakure · Travessa do Ichiraku',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 50, y: 90, w: 380, h: 194 },
    extra: [{ img: loadImage(pavilionSrc), x: AKIMICHI_PAVILION.x - pavilion.w / 2,
      y: pavilion.base - pavilion.h, depth: pavilion.base - 4 }],
    lights: [{ x: 178, y: 119, r: 33 }, { x: 269, y: 252, r: 22 }], spots: [AKIMICHI_PAVILION],
    exits: [{ rect: AKIMICHI_PATIO_EXIT, to: 'rua', arrive: AKIMICHI_PATIO_STREET, label: 'Rua da Academia' }],
  };
}

export function drawAkimichiBale(g: G, x: number, y: number, dir: string, load: AkimichiLoad) {
  const radius = load === 'reforcado' ? 8 : 6;
  const dx = dir === 'left' ? -7 : dir === 'right' ? 7 : 0;
  const by = y - (dir === 'up' ? 14 : 9);
  const bx = x + dx;
  ovalpx(g, bx, by, radius, 5, '#66472d');
  ovalpx(g, bx, by - 1, radius - 1, 4, '#b78344');
  px(g, bx - radius + 2, by - 2, radius * 2 - 4, 1, '#e0b66f');
  px(g, bx - 2, by - 4, 2, 8, '#705134');
  px(g, bx - 1, by - 4, 1, 7, '#f2d5a1');
  px(g, bx + radius - 4, by - 3, 1, 6, '#e2c490');
}
