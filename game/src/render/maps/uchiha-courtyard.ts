import {
  UCHIHA_COURT_BOARD, UCHIHA_COURT_DESK, UCHIHA_COURT_EXIT, UCHIHA_COURT_HOUSE, UCHIHA_COURT_MAP,
  UCHIHA_COURT_NAME, UCHIHA_COURT_STREET, UCHIHA_COURT_WALL, UCHIHA_LANTERNS, type UchihaLantern,
} from '../../data/uchiha-courtyard';
import houseSrc from '../../assets/uchiha-guardhouse.png';
import treeSrc from '../../assets/tree-b.png';
import { ctx, leaf, loadImage, makeRandom, offscreen, ovalpx, poly, px, tiles, treeArt, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

export function uchihaWaypost() {
  const art = offscreen(24, 26), g = ctx(art);
  px(g, 10, 10, 4, 16, '#543b32'); px(g, 11, 13, 2, 12, '#a27451');
  poly(g, [[1, 5], [5, 2], [19, 2], [23, 5], [22, 17], [2, 17]], '#45343a');
  px(g, 4, 6, 16, 9, '#6b4650'); px(g, 6, 4, 13, 1, '#b88062');
  ovalpx(g, 12, 9, 5, 3, '#eee0bc'); px(g, 9, 7, 7, 2, '#b85950'); px(g, 11, 11, 2, 4, '#eee0bc');
  return art;
}

function stoneLantern() {
  const art = offscreen(23, 32), g = ctx(art);
  ovalpx(g, 11, 29, 10, 3, '#867552');
  px(g, 4, 26, 15, 4, '#6e665b'); px(g, 6, 26, 11, 1, '#ae9c7a');
  px(g, 8, 15, 7, 12, '#70665c'); px(g, 9, 16, 2, 10, '#9f9378');
  px(g, 5, 9, 13, 10, '#686257'); px(g, 7, 10, 9, 7, '#473c34'); px(g, 8, 14, 7, 2, '#6d5240');
  poly(g, [[1, 9], [7, 6], [10, 2], [13, 2], [16, 6], [22, 9], [20, 11], [3, 11]], '#736b62');
  px(g, 6, 8, 12, 1, '#a29176');
  return art;
}

function maple() {
  const art = offscreen(69, 76), g = ctx(art), r = makeRandom(701);
  poly(g, [[23, 73], [30, 67], [31, 47], [26, 38], [17, 32], [17, 28], [25, 31], [33, 38], [35, 20],
    [40, 21], [39, 41], [50, 32], [55, 29], [55, 35], [43, 48], [39, 66], [47, 73], [38, 71]], '#63463c');
  px(g, 33, 48, 4, 20, '#96705a');
  for (const [x, y, rx, ry] of [[14, 31, 12, 8], [22, 20, 15, 9], [39, 16, 16, 10], [54, 25, 14, 9], [49, 36, 14, 9], [31, 34, 18, 10]]) {
    ovalpx(g, x, y + 3, rx, ry, '#733f3e'); ovalpx(g, x, y, rx - 1, ry, '#a95348');
    ovalpx(g, x - 2, y - 2, rx - 4, ry - 3, '#ba654c');
    for (let i = 0; i < 15; i++) {
      const dx = Math.round((r() - .5) * rx * 1.6), dy = Math.round((r() - .5) * ry * 1.2);
      if ((dx / rx) ** 2 + (dy / ry) ** 2 < .78) px(g, x + dx, y + dy, r() > .6 ? 3 : 2, 1, r() > .55 ? '#db8d58' : '#d77851');
    }
  }
  return art;
}

export function drawUchihaLanternLight(g: G, spot: UchihaLantern, t: number, calm: boolean) {
  const x = spot.x, y = spot.y - 22, sway = calm ? 0 : Math.round(Math.sin(t * 8 + x) * 2);
  ovalpx(g, x, spot.y + 1, 14, 6, 'rgba(236,153,74,.2)');
  px(g, x - 4, y, 8, 5, '#c26a42');
  poly(g, [[x - 3, y + 4], [x - 3, y], [x + sway, y - 5], [x + 1, y - 1], [x + 3, y + 1], [x + 3, y + 4]], '#ffd088');
  px(g, x - 1, y, 3, 4, '#fff0b3');
}

export function buildUchihaCourtyard(): GameMap {
  const w = 464, h = 320;
  const ground = offscreen(w, h), g = ctx(ground), T = tiles(), mb = new MapBuilder(), r = makeRandom(9720);
  for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) {
    const path = (x >= 192 && x < 256 && y >= 128) || (y >= 160 && y < 192 && x >= 80 && x < 368);
    const court = ((x + 8 - 225) / 177) ** 2 + ((y + 8 - 181) / 107) ** 2 < .96 + r() * .14;
    const type = path ? 'stone' : court ? 'earth' : 'grass';
    g.drawImage(T[type][Math.floor(r() * 8)], x, y);
    px(g, x, y, 16, 16, type === 'grass' ? 'rgba(103,88,77,.19)' : 'rgba(101,75,94,.07)');
  }
  const evergreen = treeArt(401, true), tree = treeArt(138), mapleArt = maple(), foliage = loadImage(treeSrc);
  foliage.addEventListener('load', () => { for (const thing of mb.things) if (thing.img === tree) thing.img = foliage; });
  for (const [x, y, kind] of [
    [28, 116, 1], [49, 168, 0], [88, 140, 2], [138, 90, 1], [317, 81, 1], [376, 112, 0],
    [435, 151, 1], [444, 217, 0], [410, 289, 2], [337, 312, 1], [123, 311, 0], [44, 282, 1],
  ]) {
    ovalpx(g, x + 4, y - 1, 18, 5, '#778256');
    mb.item(x, y, [tree, evergreen, mapleArt][kind]);
    mb.wall(x - 5, y - 5, 10, 7);
  }
  for (const [x, y] of [[139, 132], [61, 230], [101, 260], [377, 212], [294, 268], [386, 136]]) {
    leaf(g, x, y, 9, 5, r);
  }
  for (const [left, right, y] of [[48, 152, 98], [296, 412, 98], [81, 188, 281], [264, 393, 281]]) {
    const width = right - left, wall = offscreen(width, 17), a = ctx(wall);
    px(a, 0, 7, width, 10, '#76635c'); px(a, 0, 7, width, 2, '#a78573');
    for (const py of [10, 14]) for (let i = 2; i < width - 3; i += 9) px(a, i + (py === 14 ? 2 : 0), py, 5, 1, '#8b7970');
    px(a, 0, 4, width, 4, '#655468'); px(a, 0, 4, width, 1, '#aa8a93');
    mb.item((left + right) / 2, y, wall);
    mb.wall(left, y - 6, width, 6);
  }
  ovalpx(g, 363, 146, 18, 9, '#857972');
  ovalpx(g, 363, 145, 13, 6, '#546767'); px(g, 359, 143, 10, 1, '#889287');
  mb.wall(354, 140, 20, 10);
  for (const lantern of UCHIHA_LANTERNS) {
    mb.item(lantern.x, lantern.y - 4, stoneLantern());
    mb.wall(lantern.x - 4, lantern.y - 8, 8, 5);
  }
  mb.item(UCHIHA_COURT_BOARD.x, UCHIHA_COURT_BOARD.y - 6, uchihaWaypost());
  const { x, y, w: width, h: height } = UCHIHA_COURT_HOUSE, wall = UCHIHA_COURT_WALL;
  mb.wall(wall.x, wall.y, wall.w, wall.h);
  ovalpx(g, x, y, 56, 4, '#97806a');
  return {
    id: UCHIHA_COURT_MAP, name: UCHIHA_COURT_NAME, region: 'Konohagakure · Travessa oeste',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 34, y: 86, w: 392, h: 213 },
    extra: [{ img: loadImage(houseSrc), x: x - width / 2, y: y - height, depth: y - 2 }],
    lights: [{ x: 203, y: 118, r: 25 }, { x: 247, y: 118, r: 25 }],
    spots: [UCHIHA_COURT_DESK, UCHIHA_COURT_BOARD],
    exits: [{ rect: UCHIHA_COURT_EXIT, to: 'rua', arrive: UCHIHA_COURT_STREET, label: 'Rua da Academia' }],
  };
}
