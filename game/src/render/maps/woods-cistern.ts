import materialsUrl from '../../assets/woods-cistern-materials.png';
import { insidePolygon } from '../../core/geometry';
import { CISTERN_FLOW_RACK, CISTERN_FLOW_WEIR } from '../../data/cistern-flow';
import { WOODS_NAME } from '../../data/konoha-forest';
import {
  CISTERN_CROSSING, CISTERN_DRAIN, CISTERN_EXIT, CISTERN_GALLERY, CISTERN_HALL, CISTERN_MOUTH, CISTERN_NAME, CISTERN_POOL,
  CISTERN_RECORD, CISTERN_REST, CISTERN_RETURN, CISTERN_SIZE, CISTERN_TABLET, CISTERN_WHEEL, onCisternFloor,
} from '../../data/woods-cistern';
import { ctx, loadImage, offscreen, ovalpx, poly, px, type G } from '../gfx';
import type { GameMap } from './types';

const materialNames = ['lajes', 'rocha', 'agua', 'alvenaria', 'leito', 'cedro'] as const;
type Materials = Record<typeof materialNames[number], HTMLCanvasElement>;
const source = loadImage(materialsUrl);
let materials: Materials | undefined;

function paintWithMaterials(paint: (tiles?: Materials) => void) {
  const apply = () => {
    if (!materials) {
      const side = source.naturalWidth / 3;
      materials = {} as Materials;
      materialNames.forEach((name, i) => {
        const tile = offscreen(side, side);
        ctx(tile).drawImage(source, i % 3 * side, Math.floor(i / 3) * side, side, side, 0, 0, side, side);
        materials![name] = tile;
      });
    }
    paint(materials);
  };
  if (source.complete && source.naturalWidth) apply();
  else {
    paint();
    source.addEventListener('load', apply, { once: true });
  }
}

function textured(g: G, shape: number[][], base: string, texture?: HTMLCanvasElement) {
  poly(g, shape, base);
  if (!texture) return;
  const pattern = g.createPattern(texture, 'repeat');
  if (!pattern) return;
  g.save();
  g.beginPath();
  g.moveTo(shape[0][0], shape[0][1]);
  for (const [x, y] of shape.slice(1)) g.lineTo(x, y);
  g.closePath();
  g.clip();
  g.fillStyle = pattern;
  g.fillRect(0, 0, g.canvas.width, g.canvas.height);
  g.restore();
}

function surface(g: G, x: number, y: number, w: number, h: number, color: string, tile?: HTMLCanvasElement) {
  textured(g, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], color, tile);
}

const caveEdge = [
  [164, 248], [162, 232], [94, 227], [64, 220], [39, 205], [26, 181], [25, 155], [35, 132], [50, 116],
  [75, 101], [76, 78], [90, 57], [116, 37], [155, 25], [181, 29], [204, 23], [238, 27], [264, 41],
  [287, 63], [299, 82], [300, 101], [328, 113], [344, 135], [352, 160], [349, 188], [334, 207],
  [309, 223], [236, 231], [205, 235], [205, 248],
];

const caveMass = [
  [143, 246], [94, 238], [59, 231], [38, 218], [18, 203], [9, 180], [11, 151], [22, 120],
  [38, 98], [60, 81], [65, 56], [83, 34], [112, 21], [142, 14], [165, 12], [184, 17], [212, 12],
  [245, 16], [274, 26], [296, 43], [313, 68], [315, 91], [337, 105], [352, 127], [360, 154],
  [360, 184], [349, 210], [329, 224], [296, 236], [222, 243], [205, 247],
];

const retainingWall = [
  [89, 113], [87, 93], [96, 71], [114, 57], [140, 49], [165, 48], [193, 45], [215, 49],
  [242, 47], [269, 59], [282, 74], [290, 98], [285, 115], [276, 104], [275, 86], [261, 72],
  [234, 62], [203, 63], [167, 60], [133, 63], [111, 73], [100, 88], [99, 108],
];

const crown = [
  [85, 77], [102, 52], [131, 37], [155, 29], [187, 34], [207, 28], [244, 34], [273, 51],
  [291, 72], [296, 83], [279, 73], [265, 61], [237, 52], [212, 54], [188, 51], [163, 55],
  [133, 55], [114, 63], [100, 77], [87, 88],
];

const shoreWest = [
  [34, 169], [32, 153], [43, 130], [58, 117], [88, 104], [102, 105], [97, 116], [71, 126],
  [51, 143], [42, 162], [42, 188], [52, 200], [40, 196],
];

const shoreEast = [
  [278, 107], [302, 108], [331, 126], [344, 145], [350, 170], [345, 186], [328, 205], [312, 211],
  [318, 200], [331, 187], [339, 170], [328, 149], [309, 137], [294, 128], [280, 123],
];

const lowerPool = CISTERN_POOL.map(([x, y]) => [x, Math.round(130 + (y - 130) * .62)]);

function edgeLine(g: G, points: number[][], dark: string, light: string) {
  for (let p = 1; p < points.length; p++) {
    const [x, y] = points[p - 1], [end, bottom] = points[p];
    const direction = end > x ? 1 : -1;
    for (let n = 0; n < Math.abs(end - x); n++) {
      const mx = x + direction * n;
      const my = Math.round(y + (bottom - y) * n / Math.abs(end - x));
      px(g, mx, my + 1, 1, 2, dark);
      if ((mx + p * 7) % 13 < 9) px(g, mx, my, 1, 1, light);
    }
  }
}

function tread(g: G, x: number, y: number, w: number, h: number, tile?: HTMLCanvasElement) {
  px(g, x, y + 1, w, h, '#202e2b');
  surface(g, x + 1, y, w - 2, h - 2, '#83826d', tile);
  px(g, x + 2, y + 1, w - 4, 1, '#aab693');
  px(g, x + 2, y + h - 2, w - 4, 1, '#46564a');
}

function crossing(g: G, drained: boolean, tile?: HTMLCanvasElement) {
  const { x, y, w, h } = CISTERN_CROSSING;
  if (!drained) {
    tread(g, x - 2, y, w + 4, 5, tile);
    tread(g, x - 2, y + h - 4, w + 4, 5, tile);
    px(g, x + 2, y + 6, 2, 22, 'rgba(97,146,132,.28)');
    px(g, x + w - 4, y + 6, 2, 22, 'rgba(97,146,132,.28)');
    return;
  }
  px(g, x - 2, y - 1, w + 4, h + 4, '#243a32');
  for (let row = 0; row < h; row += 6) {
    tread(g, x, y + row, w, 6, tile);
    px(g, x + (row % 12 ? 13 : 25), y + row + 2, 1, 3, '#515f52');
  }
}

const lanterns = [[67, 155], [309, 154], [109, 80], [256, 79], [174, 229], [197, 229]];

function lanternGlow(g: G, x: number, y: number) {
  const gradient = g.createRadialGradient(x, y, 1, x, y, 34);
  gradient.addColorStop(0, 'rgba(235,192,113,.29)');
  gradient.addColorStop(.44, 'rgba(237,182,98,.16)');
  gradient.addColorStop(1, 'rgba(237,182,98,0)');
  g.fillStyle = gradient;
  g.fillRect(x - 34, y - 34, 68, 68);
}

function lantern(g: G, x: number, y: number) {
  px(g, x - 4, y - 4, 9, 9, '#362d28');
  px(g, x - 3, y - 3, 7, 6, '#b77747');
  px(g, x - 2, y - 2, 5, 4, '#f1bd6c');
  px(g, x - 1, y - 2, 2, 3, '#ffe1a0');
  px(g, x + 2, y - 3, 1, 6, '#715245');
  px(g, x - 2, y - 5, 5, 2, '#887053');
}

function props(g: G, drained: boolean, tiles?: Materials) {
  for (const [x, y] of lanterns) lantern(g, x, y);
  const { x: dx, y: dy } = CISTERN_DRAIN;
  ovalpx(g, dx, dy - 1, 13, 4, '#273731');
  px(g, dx - 8, dy - 41, 17, 34, '#273e39');
  px(g, dx - 6, dy - 40, 13, 26, '#506b63');
  px(g, dx - 4, dy - 39, 3, 24, '#849a82');
  px(g, dx + 5, dy - 37, 2, 24, '#354d47');
  for (const y of [dy - 35, dy - 25, dy - 16]) {
    px(g, dx - 8, y, 17, 3, '#3b5149');
    px(g, dx - 6, y, 13, 1, '#8fa087');
  }
  px(g, dx - 10, dy - 15, 21, 14, '#323d33');
  surface(g, dx - 8, dy - 12, 17, 10, '#657260', tiles?.alvenaria);
  px(g, dx - 2, dy - 19, 4, 13, '#806749');
  px(g, dx, dy - 18, 2, 11, '#c9a062');
  px(g, dx - 1, dy - 20, 10, 3, '#d4ae77');
  px(g, dx + 7, dy - 20, 2, 2, '#f1c887');

  const { x: wx, y: wy } = CISTERN_WHEEL;
  ovalpx(g, wx, wy - 1, 14, 4, '#2c4036');
  px(g, wx - 6, wy - 33, 13, 25, '#304741');
  px(g, wx - 4, wy - 30, 9, 15, '#57776b');
  for (const y of [wy - 27, wy - 22, wy - 18]) px(g, wx - 3, y, 7, 1, '#849a86');
  surface(g, wx - 10, wy - 10, 21, 9, '#606b57', tiles?.alvenaria);
  ovalpx(g, wx, wy - 14, 11, 9, '#342f27');
  ovalpx(g, wx, wy - 14, 9, 7, '#9d7450');
  ovalpx(g, wx, wy - 14, 6, 4, '#444f43');
  px(g, wx - 6, wy - 16, 13, 2, '#c99966');
  px(g, wx - 1, wy - 20, 2, 12, '#ad8256');
  px(g, wx, wy - 16, 2, 2, '#ead39b');
  if (drained) {
    px(g, wx + 13, wy - 19, 2, 6, '#b8d2a0');
    px(g, wx + 12, wy - 16, 4, 2, '#7fa478');
  }

  const { x, y } = CISTERN_TABLET;
  ovalpx(g, x, y, 17, 4, '#2d3b34');
  poly(g, [[x - 14, y - 4], [x - 11, y - 19], [x + 12, y - 20], [x + 16, y - 4]], '#444b40');
  surface(g, x - 11, y - 16, 24, 11, '#96947a', tiles?.alvenaria);
  px(g, x - 10, y - 15, 22, 1, '#b4ab7e');
  for (const dy of [6, 9, 12]) px(g, x - 8, y - dy, 13 + dy % 5, 1, '#353e36');

  const rack = CISTERN_RECORD;
  ovalpx(g, rack.x, rack.y - 2, 19, 4, '#354238');
  px(g, rack.x - 17, rack.y - 25, 35, 21, '#372f26');
  surface(g, rack.x - 16, rack.y - 24, 32, 18, '#77573e', tiles?.cedro);
  for (let i = 0; i < 5; i++) {
    px(g, rack.x - 13 + i * 6, rack.y - 18 + i % 2, 5, 8, i % 2 ? '#c8b584' : '#9fa780');
    px(g, rack.x - 12 + i * 6, rack.y - 17 + i % 2, 2, 1, '#e4d2a7');
    px(g, rack.x - 13 + i * 6, rack.y - 13 + i % 2, 4, 1, '#727150');
  }
  px(g, rack.x - 16, rack.y - 8, 33, 2, '#9a754f');
  px(g, rack.x - 16, rack.y - 7, 2, 5, '#65513b');
  px(g, rack.x + 14, rack.y - 7, 2, 5, '#65513b');

  const seat = CISTERN_REST;
  ovalpx(g, seat.x, seat.y - 1, 19, 4, '#354238');
  px(g, seat.x - 15, seat.y - 13, 30, 12, '#3d372b');
  surface(g, seat.x - 14, seat.y - 12, 28, 7, '#87694d', tiles?.cedro);
  px(g, seat.x - 13, seat.y - 11, 26, 1, '#9f875b');
  px(g, seat.x - 9, seat.y - 14, 16, 6, '#476c5f');
  px(g, seat.x - 8, seat.y - 13, 13, 2, '#92a78d');
  px(g, seat.x - 11, seat.y - 5, 3, 4, '#614935');
  px(g, seat.x + 9, seat.y - 5, 3, 4, '#614935');
}

function flowProps(g: G, tiles?: Materials) {
  const bench = CISTERN_FLOW_RACK;
  const x = bench.x, y = bench.y - 4;
  ovalpx(g, x, y, 18, 4, '#2d382f');
  for (const post of [x - 13, x + 9]) {
    px(g, post, y - 14, 5, 14, '#443b2f');
    px(g, post + 1, y - 12, 2, 10, '#846a48');
  }
  surface(g, x - 16, y - 21, 33, 9, '#75664e', tiles?.cedro);
  px(g, x - 16, y - 21, 33, 2, '#a08354');
  px(g, x - 15, y - 13, 31, 1, '#534a39');
  px(g, x - 12, y - 22, 12, 6, '#d0bb83');
  px(g, x - 9, y - 21, 7, 1, '#776848');
  ovalpx(g, x + 9, y - 22, 5, 4, '#4d593f');
  ovalpx(g, x + 9, y - 23, 4, 3, '#bc9d67');
  px(g, x + 8, y - 24, 3, 1, '#e9d4a0');

  const weir = CISTERN_FLOW_WEIR;
  const wx = weir.x, wy = weir.y - 4;
  ovalpx(g, wx, wy + 1, 20, 4, '#2e4037');
  surface(g, wx - 15, wy - 33, 30, 32, '#54655a', tiles?.alvenaria);
  px(g, wx - 15, wy - 34, 30, 3, '#899175');
  for (const offset of [-10, 0, 10]) {
    const width = 4 + (offset + 10) / 5;
    const pipeX = wx + offset - Math.round(width / 2);
    px(g, pipeX - 1, wy - 29, width + 2, 24, '#806543');
    px(g, pipeX, wy - 27, width, 1, '#c7a373');
    px(g, pipeX, wy - 26, width, 16, '#213e3a');
    px(g, pipeX, wy - 17, width, 5, '#63998c');
    px(g, pipeX, wy - 17, width, 1, '#a2ccad');
  }
  px(g, wx - 16, wy - 6, 32, 4, '#384940');
  px(g, wx - 14, wy - 5, 28, 1, '#91ae8d');
}

function paintCistern(g: G, drained: boolean, water: number[][], tiles?: Materials) {
  const { w, h } = CISTERN_SIZE;
  px(g, 0, 0, w, h, '#1c292a');
  textured(g, caveMass, '#283731', tiles?.rocha);
  poly(g, caveMass, 'rgba(26,39,38,.76)');
  g.save();
  g.translate(0, 4);
  poly(g, caveEdge, '#172122');
  g.restore();
  textured(g, caveEdge, '#303e36', tiles?.rocha);
  textured(g, retainingWall, '#4c5e4d', tiles?.alvenaria);
  textured(g, CISTERN_POOL, '#435750', tiles?.leito);
  textured(g, water, drained ? '#244e4f' : '#275662', tiles?.agua);
  edgeLine(g, water.slice(1, 11), '#34544f', '#638d7d');
  textured(g, CISTERN_HALL, '#566354', tiles?.lajes);
  textured(g, CISTERN_GALLERY, '#556254', tiles?.lajes);
  textured(g, shoreWest, '#344b3e', tiles?.rocha);
  textured(g, shoreEast, '#344b3e', tiles?.leito);
  textured(g, crown, '#384940', tiles?.rocha);
  edgeLine(g, [[101, 87], [111, 74], [132, 63], [160, 60], [190, 63], [231, 62], [259, 69], [275, 83]], '#39493f', '#8c9a77');
  edgeLine(g, [[50, 148], [85, 140], [112, 142], [147, 148], [227, 148], [260, 141], [301, 140], [326, 152]],
    '#344940', '#8c9575');
  edgeLine(g, [[96, 114], [131, 122], [238, 122], [279, 116]], '#2c473e', '#899874');
  crossing(g, drained, tiles?.alvenaria);

  for (const y of [232, 238, 244]) tread(g, 165, y, 39, 6, tiles?.alvenaria);
  for (const [x, y] of lanterns) lanternGlow(g, x, y);
  props(g, drained, tiles);
  flowProps(g, tiles);
}

const mouth = offscreen(57, 40);
paintWithMaterials(tiles => {
  const g = ctx(mouth);
  g.clearRect(0, 0, mouth.width, mouth.height);
  ovalpx(g, 28, 34, 23, 5, 'rgba(22,30,25,.7)');
  textured(g, [[1, 32], [6, 17], [12, 9], [21, 4], [34, 4], [48, 9], [55, 22], [56, 31], [46, 35], [9, 35]],
    '#425043', tiles?.rocha);
  textured(g, [[10, 32], [11, 18], [17, 10], [22, 7], [34, 8], [44, 15], [47, 22], [47, 32]],
    '#687159', tiles?.alvenaria);
  poly(g, [[14, 33], [14, 20], [19, 13], [25, 10], [33, 11], [39, 16], [43, 23], [43, 32]], '#182621');
  poly(g, [[17, 32], [20, 26], [25, 23], [34, 23], [40, 28], [43, 32]], '#3b4537');
  for (const [x, y, w] of [[22, 24, 15], [19, 27, 20], [15, 31, 28]]) {
    tread(g, x, y, w, 4, tiles?.alvenaria);
  }
  px(g, 13, 11, 5, 2, '#8c9b5e');
  px(g, 35, 8, 6, 2, '#788c50');
  px(g, 46, 19, 5, 2, '#8d9b58');
  px(g, 9, 28, 5, 2, '#7f9453');
  px(g, 43, 29, 4, 1, '#8b9d5d');
});

export function drawCisternMouth(g: G) {
  g.drawImage(mouth, CISTERN_MOUTH.x - 28, CISTERN_MOUTH.y - 36);
}

export function buildWoodsCistern(drained: boolean): GameMap {
  const { w, h } = CISTERN_SIZE;
  const ground = offscreen(w, h), g = ctx(ground);
  const water = drained ? lowerPool : CISTERN_POOL;
  paintWithMaterials(tiles => paintCistern(g, drained, water, tiles));
  const glints = Array.from({ length: 14 }, (_, i) => ({ x: 61 + i * 18, y: 125 + i % 4 * 4 }));
  return {
    id: 'cisterna', name: CISTERN_NAME, region: 'Floresta de Konoha · Câmara de manutenção',
    w, h, ground, things: [], walls: [], bounds: { x: 25, y: 51, w: 320, h: 193 },
    walkable: (x, y) => onCisternFloor(x, y, drained), interior: true, lights: [],
    spots: [CISTERN_DRAIN, CISTERN_TABLET, CISTERN_WHEEL, CISTERN_FLOW_RACK, CISTERN_FLOW_WEIR, ...(drained ? [CISTERN_RECORD, CISTERN_REST] : [])],
    exits: [{ rect: CISTERN_EXIT, to: 'bosque', arrive: CISTERN_RETURN, label: WOODS_NAME }],
    ambient: (screen, time, reduced) => {
      if (reduced) return;
      for (const { x, y } of glints) {
        if (!onCisternFloor(x + 4, y, drained) && insidePolygon(x, y, water) && Math.sin(time * 2.1 + x * .13) > .72) {
          px(screen, x, y, 5, 1, '#91baaa');
        }
      }
    },
  };
}
