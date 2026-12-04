import {
  ABURAME_GARDEN_DESK, ABURAME_GARDEN_EXIT, ABURAME_GARDEN_LANES, ABURAME_GARDEN_MAP, ABURAME_GARDEN_NAME,
  ABURAME_GARDEN_RETURN, ABURAME_GARDEN_WOODS, ABURAME_WORKSHOP, ABURAME_WORKSHOP_WALL, type GardenLane,
} from '../../data/aburame-garden';
import workshopSrc from '../../assets/aburame-workshop.png';
import treeSrc from '../../assets/tree-a.png';
import { ctx, leaf, loadImage, makeRandom, offscreen, ovalpx, poly, px, tiles, treeArt, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

export function aburameTrailSign() {
  const c = offscreen(25, 23), g = ctx(c);
  px(g, 11, 8, 4, 15, '#4e4237');
  px(g, 12, 9, 1, 14, '#9b7956');
  poly(g, [[1, 5], [7, 1], [21, 1], [24, 6], [22, 15], [3, 15]], '#453b34');
  px(g, 4, 5, 17, 9, '#557171');
  px(g, 7, 3, 14, 2, '#88a19a');
  ovalpx(g, 12, 9, 2, 3, '#ecd3a0');
  for (const x of [8, 15]) for (const y of [7, 10, 12]) px(g, x, y, 2, 1, '#ecd3a0');
  return c;
}

function planter(seed: number) {
  const c = offscreen(43, 28), g = ctx(c), random = makeRandom(seed);
  ovalpx(g, 21, 24, 21, 3, '#76805a');
  poly(g, [[1, 14], [7, 9], [38, 9], [42, 16], [40, 24], [3, 24]], '#534638');
  px(g, 4, 18, 36, 5, '#8c684c'); px(g, 5, 18, 34, 1, '#c09360');
  px(g, 8, 13, 29, 4, '#6c5140');
  for (const [x, y] of [[11, 13], [21, 13], [32, 14]]) {
    leaf(g, x, y, 6, 5, random);
    const color = seed % 2 ? '#d8d7b2' : '#b7a0be';
    px(g, x - 1, y - 6, 2, 4, color); px(g, x + 1, y - 5, 2, 2, color);
  }
  return c;
}

function windScreen(bamboo: boolean) {
  const c = offscreen(48, 31), g = ctx(c);
  const beam = bamboo ? '#636844' : '#725641', light = bamboo ? '#a6a467' : '#a88058';
  ovalpx(g, 23, 27, 21, 3, '#867e53');
  for (const x of [3, 41]) { px(g, x, 3, 4, 25, beam); px(g, x, 3, 2, 24, light); }
  for (const y of [7, 16, 23]) px(g, 7, y, 34, 2, beam);
  for (let x = 9; x <= 39; x += bamboo ? 4 : 8) px(g, x, 6, bamboo ? 2 : 1, 18, light);
  if (!bamboo) for (const x of [11, 24, 35]) {
    px(g, x, 5, 2, 8, '#4f6546'); px(g, x + 1, 10, 4, 2, '#81905a');
  }
  return c;
}

function landingStone() {
  const c = offscreen(33, 16), g = ctx(c);
  ovalpx(g, 16, 13, 15, 2, '#8b7b5b');
  poly(g, [[2, 10], [6, 5], [14, 3], [25, 4], [30, 9], [28, 13], [6, 13]], '#626456');
  poly(g, [[5, 9], [9, 5], [23, 5], [28, 9], [24, 11], [8, 11]], '#a0ab8d');
  px(g, 12, 6, 9, 1, '#d4d0a6');
  px(g, 16, 5, 1, 4, '#526452');
  return c;
}

export function drawGardenScouts(g: G, step: 'recuo' | 'recolha', route: GardenLane, t: number, calm: boolean) {
  const lane = ABURAME_GARDEN_LANES[route], stone = ABURAME_GARDEN_RETURN;
  const target = step === 'recolha' ? stone : lane;
  const progress = step === 'recolha' && !calm ? Math.min(1, Math.max(0, t / 1.2)) : 1;
  const x = lane.x + (target.x - lane.x) * progress;
  const y = lane.y + (target.y - lane.y) * progress;
  for (let i = 0; i < 8; i++) {
    const angle = (calm ? 0 : t * 2.5) + i * 2.1;
    const dx = Math.cos(angle) * (8 + (i % 3) * 4), dy = Math.sin(angle) * (4 + (i % 4) * 2);
    px(g, x + dx, y - 10 + dy, 2, 1, '#423c39');
    px(g, x + dx - 1, y - 11 + dy, 1, 1, '#b7c7a1');
  }
}

export function buildAburameGarden(): GameMap {
  const w = 464, h = 320;
  const ground = offscreen(w, h), g = ctx(ground), T = tiles(), mb = new MapBuilder(), rand = makeRandom(3805);
  for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) {
    const court = ((x + 8 - 225) / 169) ** 2 + ((y + 8 - 174) / 113) ** 2 < .92 + rand() * .17;
    const apron = x >= 192 && x < 256 && y >= 128 && y < 176;
    const path = x >= 208 && x < 240 && y >= 256;
    const area = path || apron ? 'stone' : court ? 'earth' : 'grass';
    g.drawImage(T[area][Math.floor(rand() * 8)], x, y);
    if (area === 'grass') px(g, x, y, 16, 16, 'rgba(44,95,91,.19)');
  }
  for (const [x, y] of [[174, 194], [201, 207], [216, 247], [245, 197], [278, 188]]) {
    ovalpx(g, x, y, 6, 2, '#aea382'); px(g, x - 2, y - 1, 5, 1, '#dacc9e');
  }
  const tree = treeArt(421), evergreen = treeArt(616, true), foliage = loadImage(treeSrc);
  foliage.addEventListener('load', () => { for (const thing of mb.things) if (thing.img === tree) thing.img = foliage; });
  for (const [x, y, tall] of [
    [23, 103, 1], [64, 91, 0], [109, 86, 1], [147, 91, 0], [300, 84, 1], [351, 91, 0], [404, 111, 1],
    [447, 152, 0], [429, 230, 1], [401, 301, 0], [333, 315, 1], [109, 313, 0], [47, 278, 1], [19, 200, 0],
  ]) {
    ovalpx(g, x + 4, y - 1, 17, 4, '#647d55');
    mb.item(x, y, tall ? evergreen : tree);
    mb.wall(x - 5, y - 4, 10, 7);
  }
  for (const [i, [x, y]] of [[69, 148], [86, 228], [133, 239], [317, 240], [365, 230], [395, 163]].entries()) {
    mb.item(x, y, planter(i));
    mb.wall(x - 15, y - 10, 30, 9);
  }
  const { oeste, leste } = ABURAME_GARDEN_LANES;
  for (const [lane, bamboo] of [[oeste, false], [leste, true]] as const) {
    mb.item(lane.x, lane.y - 10, windScreen(bamboo));
    mb.wall(lane.x - 20, lane.y - 15, 40, 5);
    ovalpx(g, lane.x, lane.y + 4, 11, 5, '#ba9d6e');
  }
  mb.item(ABURAME_GARDEN_RETURN.x, ABURAME_GARDEN_RETURN.y - 2, landingStone());
  mb.item(252, 280, aburameTrailSign());
  const { x, y, w: width, h: height } = ABURAME_WORKSHOP;
  const wall = ABURAME_WORKSHOP_WALL;
  mb.wall(wall.x, wall.y, wall.w, wall.h);
  ovalpx(g, x, y, 52, 4, '#958269');
  return {
    id: ABURAME_GARDEN_MAP, name: ABURAME_GARDEN_NAME, region: 'Konohagakure · Borda da floresta',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 33, y: 90, w: 396, h: 211 },
    lights: [{ x, y: y - 16, r: 34 }, { x: 252, y: 264, r: 20 }],
    extra: [{ img: loadImage(workshopSrc), x: x - width / 2, y: y - height, depth: y - 2 }],
    spots: [ABURAME_GARDEN_DESK],
    exits: [{ rect: ABURAME_GARDEN_EXIT, to: 'bosque', arrive: ABURAME_GARDEN_WOODS, label: 'Floresta de Konoha' }],
  };
}
