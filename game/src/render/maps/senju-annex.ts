import {
  SENJU_ANNEX_EXIT, SENJU_ANNEX_HOSPITAL, SENJU_ANNEX_MAP, SENJU_ANNEX_NAME, SENJU_ANNEX_PACK,
  SENJU_ANNEX_REGISTER, SENJU_ANNEX_SHELVES, type SenjuPackage,
} from '../../data/senju-annex';
import cabinetSrc from '../../assets/senju-supply-cabinet.png';
import { ctx, leaf, loadImage, makeRandom, offscreen, ovalpx, poly, px, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

const ink = '#51443b', cedar = '#906f54', wood = '#bc956d', sage = '#789387', linen = '#e5dfc5';

export function senjuAnnexDoorArt() {
  const art = offscreen(33, 37), g = ctx(art);
  px(g, 1, 3, 31, 34, ink); px(g, 3, 5, 27, 31, cedar);
  px(g, 7, 8, 19, 26, '#53685b'); px(g, 9, 9, 15, 23, '#82988a');
  px(g, 8, 13, 17, 2, '#58796d'); px(g, 8, 24, 17, 2, '#58796d');
  px(g, 3, 4, 27, 2, wood); px(g, 5, 34, 23, 2, wood);
  px(g, 11, 15, 11, 7, linen); px(g, 14, 17, 6, 3, '#7e9b8a');
  px(g, 19, 28, 4, 1, '#d9b583');
  return art;
}

function supplyTable(width: number, packing: boolean) {
  const art = offscreen(width, 24), g = ctx(art);
  ovalpx(g, width / 2, 21, width / 2 - 3, 2, '#a9a288');
  for (const x of [5, width - 9]) { px(g, x, 14, 4, 8, ink); px(g, x + 1, 14, 2, 8, cedar); }
  poly(g, [[1, 9], [6, 4], [width - 7, 4], [width - 1, 9], [width - 1, 16], [1, 16]], ink);
  px(g, 7, 5, width - 14, 5, wood); px(g, 3, 10, width - 6, 2, '#d2ae81');
  if (packing) {
    px(g, 11, 6, 24, 4, linen); px(g, 14, 7, 16, 1, '#b8bfa5');
    px(g, width - 23, 3, 13, 7, '#6a8175'); px(g, width - 21, 4, 8, 2, '#97ae94');
  } else {
    px(g, 11, 4, 20, 7, '#60796a'); px(g, 13, 5, 16, 4, linen);
    for (const x of [15, 20, 25]) px(g, x, 7, 3, 1, '#a98769');
  }
  return art;
}

function crateArt() {
  const art = offscreen(34, 24), g = ctx(art);
  ovalpx(g, 17, 22, 16, 2, '#a6a087');
  px(g, 3, 7, 28, 14, '#6e513f'); px(g, 4, 8, 26, 11, '#a37e5b');
  poly(g, [[3, 7], [7, 2], [28, 2], [31, 7]], '#c5a174');
  for (const x of [9, 23]) { px(g, x, 4, 3, 16, '#627f70'); px(g, x + 1, 6, 1, 13, '#8f9b81'); }
  px(g, 15, 10, 7, 5, linen); px(g, 17, 12, 4, 1, '#ab8c67');
  return art;
}

export function drawSenjuParcel(g: G, x: number, y: number, dir: string, pack: SenjuPackage) {
  const bx = x + (dir === 'left' ? -8 : dir === 'right' ? 8 : 0), by = y - (dir === 'up' ? 15 : 12);
  px(g, bx - 7, by, 14, 9, ink);
  px(g, bx - 6, by + 1, 12, 7, pack === 'caixa' ? '#b48658' : '#c3a376');
  px(g, bx - 5, by, 10, 2, pack === 'caixa' ? '#d8b783' : linen);
  px(g, bx - 2, by, 2, 8, sage); px(g, bx + 3, by, 1, 8, '#688475');
}

export function buildSenjuAnnex(): GameMap {
  const w = 456, h = 298;
  const ground = offscreen(w, h), g = ctx(ground), mb = new MapBuilder(), r = makeRandom(5412);
  px(g, 0, 0, w, h, '#313d3b');
  px(g, 20, 18, w - 40, 263, '#5b7366');
  px(g, 26, 24, w - 52, 246, '#d4ccb2');
  px(g, 27, 29, w - 54, 36, '#e0d6bb');
  px(g, 27, 56, w - 54, 13, sage); px(g, 27, 56, w - 54, 2, '#bcc8a8'); px(g, 27, 66, w - 54, 3, '#5d7465');
  for (let y = 70; y <= 269; y += 10) {
    for (let x = 28; x < 428; x += 16) {
      const colors = ['#d9d0b7', '#cec9af', '#ded5bd', '#c8c7ac'];
      px(g, x, y, 15, 9, colors[Math.floor(r() * colors.length)]); px(g, x, y, 15, 1, '#e1d9c0');
    }
  }
  for (const x of [49, 330]) {
    px(g, x, 26, 71, 30, '#62584a'); px(g, x + 2, 28, 67, 26, '#9fbdb2');
    for (const offset of [3, 26, 50]) poly(g, [[x + offset, 30], [x + offset + 17, 30], [x + offset, 42]], '#c2d3bd');
    for (const offset of [23, 47]) px(g, x + offset, 27, 3, 27, cedar);
    px(g, x, 42, 70, 2, cedar); px(g, x - 2, 55, 75, 2, wood);
  }
  for (const [x, y, width, depth] of [[197, 196, 59, 76], [192, 138, 68, 45], [303, 169, 88, 48]]) {
    px(g, x, y, width, depth, '#789082'); px(g, x + 2, y + 2, width - 4, depth - 4, '#a6b79a');
    for (let dy = 4; dy < depth - 5; dy += 6) for (let dx = 5; dx < width - 5; dx += 6) px(g, x + dx, y + dy, 2, 1, '#a0ad92');
  }
  mb.wall(147, 72, 158, 33);
  for (const [spot, width, desk] of [[SENJU_ANNEX_REGISTER, 50, false], [SENJU_ANNEX_PACK, 62, true]] as const) {
    mb.item(spot.x, spot.y - 7, supplyTable(width, desk));
    mb.wall(spot.x - width / 2 + 4, spot.y - 14, width - 8, 8);
  }
  mb.item(345, 184, crateArt()); mb.wall(331, 171, 28, 12);
  mb.item(372, 177, crateArt()); mb.wall(358, 166, 28, 10);
  for (const [x, y] of [[78, 111], [375, 116], [94, 244], [374, 239]]) {
    const pot = offscreen(29, 26), a = ctx(pot);
    ovalpx(a, 14, 24, 13, 2, '#a0a18b'); px(a, 8, 17, 13, 7, '#a77d63'); px(a, 7, 16, 15, 2, '#c59970');
    leaf(a, 14, 12, 9, 6, r);
    mb.item(x, y, pot);
    mb.wall(x - 6, y - 6, 12, 5);
  }
  px(g, 24, 271, 175, 17, '#5c756a'); px(g, 253, 271, 179, 17, '#5c756a');
  px(g, 203, 280, 46, 3, wood);
  return {
    id: SENJU_ANNEX_MAP, name: SENJU_ANNEX_NAME, region: 'Hospital de Konoha · Suprimentos',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 31, y: 76, w: 394, h: 208 },
    extra: [{ img: loadImage(cabinetSrc), x: 147, y: 35, depth: 105 }],
    lights: [], interior: true,
    spots: [SENJU_ANNEX_REGISTER, SENJU_ANNEX_PACK, ...Object.values(SENJU_ANNEX_SHELVES)],
    exits: [{ rect: SENJU_ANNEX_EXIT, to: 'hospital', arrive: SENJU_ANNEX_HOSPITAL, label: 'Hospital de Konoha' }],
  };
}
