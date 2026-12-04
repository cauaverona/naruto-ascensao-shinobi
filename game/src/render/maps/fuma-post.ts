import {
  FUMA_POST_EXIT, FUMA_POST_MAP, FUMA_POST_NAME, FUMA_POST_RACK, FUMA_POST_RANGES, FUMA_POST_WOODS,
} from '../../data/fuma-post';
import treeSrc from '../../assets/tree-a.png';
import { ctx, leaf, loadImage, makeRandom, offscreen, ovalpx, poly, px, treeArt, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

function shurikenEmblem(g: G, x: number, y: number, color: string) {
  poly(g, [[x, y - 6], [x + 2, y - 2], [x + 6, y], [x + 2, y + 2], [x, y + 6], [x - 2, y + 2], [x - 6, y], [x - 2, y - 2]], color);
  px(g, x - 1, y - 1, 2, 2, '#62483e');
}

export function fumaTrailSign() {
  const art = offscreen(24, 27), g = ctx(art);
  ovalpx(g, 12, 24, 8, 2, '#473629');
  px(g, 10, 8, 4, 17, '#49332a');
  px(g, 11, 8, 2, 15, '#9b7250');
  poly(g, [[2, 3], [20, 3], [23, 10], [20, 18], [2, 18]], '#422f2c');
  poly(g, [[4, 5], [18, 5], [21, 10], [18, 16], [4, 16]], '#914e42');
  px(g, 5, 5, 13, 1, '#d99869');
  shurikenEmblem(g, 12, 10, '#ecbd7d');
  return art;
}

function rackArt() {
  const art = offscreen(70, 41), g = ctx(art);
  ovalpx(g, 35, 37, 32, 3, '#78684a');
  for (const x of [9, 53]) {
    px(g, x, 13, 6, 24, '#564031');
    px(g, x + 1, 15, 2, 20, '#a57a4e');
  }
  poly(g, [[3, 22], [11, 15], [57, 15], [67, 22], [67, 28], [3, 28]], '#583e30');
  px(g, 11, 17, 45, 4, '#ba905f');
  px(g, 5, 22, 60, 2, '#daad75');
  px(g, 6, 25, 57, 1, '#855436');
  px(g, 31, 15, 17, 5, '#dbc38e');
  px(g, 38, 16, 6, 1, '#87603d');
  shurikenEmblem(g, 18, 14, '#7b8883');
  shurikenEmblem(g, 57, 15, '#b8ba9e');
  return art;
}

function rangeArt(stone: boolean) {
  const art = offscreen(135, 83), g = ctx(art), rand = makeRandom(527);
  ovalpx(g, 68, 77, 62, 5, '#6d6548');
  for (const x of [8, 119]) {
    if (stone) {
      px(g, x - 4, 66, 16, 12, '#55574b');
      px(g, x - 3, 65, 14, 4, '#929183');
      px(g, x - 2, 73, 12, 1, '#73776d');
    }
    px(g, x, 13, 8, 65, '#41332a');
    px(g, x + 2, 14, 4, 60, '#89623e');
    px(g, x + 2, 16, 1, 55, '#bf9361');
  }
  px(g, 16, 24, 103, 41, '#4b4e39');
  for (let x = 16; x < 119; x += 6) for (let y = 26; y < 65; y += 5) {
    px(g, x, y, 4, 1, '#848463');
    px(g, x + 3, y + 1, 1, 4, '#6c7357');
  }
  for (const y of [21, 63]) {
    px(g, 13, y, 111, 5, '#644834');
    px(g, 14, y, 109, 1, '#9b794a');
  }
  poly(g, [[2, 17], [13, 5], [121, 5], [132, 17], [132, 23], [2, 23]], '#4a3532');
  for (let x = 10; x < 128; x += 7) {
    poly(g, [[x - 2, 19], [x + 3, 9], [x + 7, 9], [x + 5, 20]], stone ? (rand() > .45 ? '#758580' : '#5d6e6c') : (rand() > .45 ? '#a7654b' : '#895441'));
  }
  px(g, 12, 6, 112, 2, stone ? '#a5a48c' : '#ba8557');
  px(g, 4, 20, 126, 2, '#73493a');
  ovalpx(g, 68, 46, 17, 17, '#504136');
  ovalpx(g, 68, 45, 14, 13, '#cca66d');
  ovalpx(g, 68, 45, 9, 8, stone ? '#627a74' : '#9d5f49');
  ovalpx(g, 68, 45, 4, 4, '#e7c48b');
  px(g, 111, 23, 10, 20, '#483630');
  poly(g, [[112, 24], [119, 24], [119, 42], [115, 40], [112, 43]], stone ? '#7e8f86' : '#ab6751');
  px(g, 113, 26, 4, 1, '#f3c78c');
  return art;
}

export function buildFumaPost(): GameMap {
  const w = 432, h = 320;
  const ground = offscreen(w, h), g = ctx(ground), mb = new MapBuilder(), rand = makeRandom(91836);
  px(g, 0, 0, w, h, '#46553e');
  const clearing: [number, number][] = [[45, 109], [73, 83], [120, 77], [139, 84], [275, 84], [340, 95], [377, 129],
    [390, 207], [366, 251], [276, 263], [248, 290], [247, 320], [186, 320], [183, 286], [151, 265],
    [69, 269], [39, 229], [32, 167]];
  poly(g, clearing, '#6c7950');
  poly(g, [[57, 137], [92, 109], [341, 111], [373, 148], [376, 214], [344, 242], [251, 248],
    [236, 277], [236, 320], [200, 320], [197, 273], [167, 249], [83, 249], [52, 210]], '#ad8c5f');
  px(g, 202, 261, 31, 56, '#b4976a');
  for (let i = 0; i < 4700; i++) {
    const x = Math.floor(rand() * w), y = Math.floor(rand() * h);
    const sample = rand();
    px(g, x, y, sample > .83 ? 4 : 2, sample > .68 ? 2 : 1,
      ['#d3b48723', '#2b362c2b', '#e9c99b32', '#53422d2a'][i % 4]);
  }
  for (const [x, y] of [[34, 164], [43, 248], [386, 232], [386, 158], [151, 282], [268, 283], [84, 86], [345, 91]]) {
    ovalpx(g, x, y, 18, 5, '#4e5a3a');
    leaf(g, x, y - 3, 20, 9, rand);
  }
  const tree = treeArt(947, true), liveTree = loadImage(treeSrc);
  const applyTrees = () => { for (const t of mb.things) if (t.img === tree) t.img = liveTree; };
  for (const [x, y] of [[25, 101], [68, 94], [167, 90], [249, 84], [357, 95], [409, 110], [409, 243], [49, 303], [118, 310], [346, 306]]) {
    ovalpx(g, x, y, 22, 4, '#374831');
    mb.item(x, y, tree);
    mb.wall(x - 6, y - 4, 12, 7);
  }
  if (liveTree.complete && liveTree.naturalWidth) applyTrees();
  else liveTree.addEventListener('load', applyTrees, { once: true });
  for (const [index, range] of FUMA_POST_RANGES.entries()) {
    mb.item(range.x, range.y - 13, rangeArt(index === 1));
    mb.wall(range.x - 59, range.y - 24, 118, 16);
    px(g, range.x - 24, range.y + 6, 48, 2, '#735438');
    for (let mark = -19; mark <= 19; mark += 9) px(g, range.x + mark, range.y + 6, 4, 2, '#dfbd88');
  }
  mb.item(FUMA_POST_RACK.x, FUMA_POST_RACK.y - 7, rackArt());
  mb.wall(FUMA_POST_RACK.x - 26, FUMA_POST_RACK.y - 15, 52, 9);
  mb.item(251, 237, fumaTrailSign());
  return {
    id: FUMA_POST_MAP, name: FUMA_POST_NAME, region: 'Floresta de Konoha · Margem leste',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 36, y: 99, w: 357, h: 202 },
    spots: [FUMA_POST_RACK, ...FUMA_POST_RANGES],
    lights: [{ x: 106, y: 190, r: 21 }, { x: 254, y: 233, r: 18 }],
    exits: [{ rect: FUMA_POST_EXIT, to: 'bosque', arrive: FUMA_POST_WOODS, label: 'Floresta de Konoha' }],
  };
}
