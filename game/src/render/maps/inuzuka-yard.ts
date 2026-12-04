import {
  INUZUKA_KENNEL, INUZUKA_KENNEL_WALL, INUZUKA_SCENT_BOARD, INUZUKA_SCENT_STATIONS,
  INUZUKA_YARD_EXIT, INUZUKA_YARD_MAP, INUZUKA_YARD_NAME, INUZUKA_YARD_STREET, type InuzukaScentStation,
} from '../../data/inuzuka-yard';
import kennelSrc from '../../assets/inuzuka-kennel.png';
import treeASrc from '../../assets/tree-a.png';
import treeBSrc from '../../assets/tree-b.png';
import { ctx, leaf, loadImage, makeRandom, offscreen, ovalpx, poly, px, tiles, treeArt, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

function paw(g: G, x: number, y: number, color: string) {
  ovalpx(g, x, y + 2, 3, 2, color);
  for (const [dx, dy] of [[-4, -1], [-2, -3], [1, -3], [4, -1]]) px(g, x + dx, y + dy, 2, 2, color);
}

export function inuzukaWaypost() {
  const art = offscreen(25, 26), g = ctx(art);
  px(g, 10, 11, 4, 15, '#654b32');
  px(g, 11, 14, 2, 11, '#a87b4b');
  poly(g, [[1, 5], [5, 2], [19, 2], [23, 6], [23, 17], [1, 17]], '#433e33');
  px(g, 3, 5, 18, 10, '#616b43');
  px(g, 6, 3, 12, 1, '#a4a374');
  paw(g, 12, 10, '#f0ce92');
  return art;
}

function scentContainer(box: boolean) {
  const art = offscreen(24, 17), g = ctx(art);
  ovalpx(g, 12, 14, 9, 2, '#a78a59');
  if (box) {
    px(g, 3, 6, 18, 8, '#654b3a');
    px(g, 4, 5, 16, 3, '#ad8157');
    px(g, 6, 8, 12, 4, '#956740');
    for (const x of [5, 17]) px(g, x, 6, 2, 7, '#c4a16a');
  } else {
    poly(g, [[3, 6], [21, 6], [18, 14], [6, 14]], '#795232');
    ovalpx(g, 12, 6, 9, 2, '#b88d53');
    ovalpx(g, 12, 6, 6, 1, '#785739');
    for (const x of [7, 10, 13, 16]) px(g, x, 8, 1, 4, '#bc9056');
  }
  px(g, 10, 4, 4, 3, '#dfcf9e');
  return art;
}

function bowlArt() {
  const art = offscreen(38, 23), g = ctx(art);
  ovalpx(g, 19, 20, 17, 2, '#9b855e');
  poly(g, [[3, 7], [35, 7], [33, 18], [6, 18]], '#756551');
  ovalpx(g, 19, 7, 16, 6, '#aaa786');
  ovalpx(g, 19, 7, 13, 4, '#6e9292');
  px(g, 14, 6, 8, 1, '#b9d6c8');
  px(g, 8, 14, 23, 2, '#948775');
  return art;
}

export function drawInuzukaScentMark(g: G, station: InuzukaScentStation, noted: boolean) {
  const { x, y } = station;
  pawnTrail(g, x - 7, y + 5, noted ? '#a48e60' : '#8a6b4a');
  if (noted) px(g, x + 7, y - 11, 3, 2, '#a8af73');
}

function pawnTrail(g: G, x: number, y: number, color: string) {
  for (const [dx, dy] of [[0, 6], [5, 2], [12, 3]]) {
    px(g, x + dx, y + dy, 2, 1, color);
    px(g, x + dx - 1, y + dy - 2, 1, 1, color);
  }
}

export function buildInuzukaYard(): GameMap {
  const w = 480, h = 304;
  const ground = offscreen(w, h), g = ctx(ground), random = makeRandom(6011), art = tiles(), mb = new MapBuilder();
  for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) {
    const yard = ((x + 8 - 249) / 182) ** 2 + ((y + 8 - 172) / 102) ** 2 < .91 + random() * .15;
    const lane = x < 112 && y >= 192 && y < 224;
    const apron = x >= 208 && x < 304 && y >= 144 && y < 176;
    g.drawImage((lane || apron ? art.stone : yard ? art.earth : art.grass)[Math.floor(random() * 8)], x, y);
  }
  for (const [x, y] of [[92, 190], [144, 171], [185, 143], [326, 185], [350, 197], [401, 232]]) {
    pawnTrail(g, x, y, '#b39462');
  }

  const trees = [treeArt(81), treeArt(472), treeArt(66, true)];
  [loadImage(treeASrc), loadImage(treeBSrc)].forEach((img, i) => img.addEventListener('load', () => {
    for (const t of mb.things) if (t.img === trees[i]) t.img = img;
  }));
  for (const [x, y, kind] of [
    [23, 133, 0], [62, 125, 1], [110, 104, 2], [173, 65, 0], [226, 63, 1], [297, 59, 0], [362, 82, 2], [414, 98, 1],
    [460, 143, 0], [455, 224, 1], [415, 286, 0], [342, 303, 1], [254, 307, 0], [148, 292, 2], [81, 277, 1], [26, 268, 0],
  ]) {
    ovalpx(g, x + 4, y - 2, 19, 4, '#82965e');
    mb.item(x, y, trees[kind]);
    mb.wall(x - 5, y - 4, 10, 7);
  }

  for (const [start, end, y] of [[62, 132, 147], [319, 414, 106], [84, 273, 270], [303, 405, 267]]) {
    const length = end - start, fence = offscreen(length, 14), fg = ctx(fence);
    for (const yy of [4, 9]) {
      px(fg, 0, yy, length, 3, '#685c46');
      px(fg, 0, yy, length, 1, '#a28b64');
    }
    for (let i = 0; i <= length - 4; i += 12) {
      px(fg, i, 0, 4, 14, '#806146');
      px(fg, i, 1, 2, 13, '#b39b68');
    }
    mb.item((start + end) / 2, y, fence);
    mb.wall(start, y - 3, length, 4);
  }
  for (const [x, y] of [[48, 174], [48, 239], [184, 259], [318, 243], [415, 181], [359, 116]]) {
    leaf(g, x, y, 11, 5, random);
  }
  mb.item(40, 182, inuzukaWaypost());
  mb.item(397, 209, bowlArt());
  mb.wall(383, 199, 28, 8);
  for (const [i, station] of INUZUKA_SCENT_STATIONS.entries()) {
    mb.item(station.x, station.y - 4, scentContainer(i === 1));
  }
  const table = offscreen(28, 14), tg = ctx(table);
  px(tg, 4, 7, 3, 7, '#644531');
  px(tg, 21, 7, 3, 7, '#644531');
  px(tg, 2, 5, 24, 4, '#9b704a');
  px(tg, 2, 4, 24, 2, '#c7965e');
  px(tg, 8, 2, 9, 4, '#e1ca9d');
  px(tg, 19, 1, 3, 4, '#7e8b52');
  mb.item(INUZUKA_SCENT_BOARD.x, 154, table);
  mb.wall(INUZUKA_SCENT_BOARD.x - 11, 150, 22, 4);
  ovalpx(g, INUZUKA_KENNEL.x, INUZUKA_KENNEL.y - 1, 50, 5, '#998158');
  const wall = INUZUKA_KENNEL_WALL;
  mb.wall(wall.x, wall.y, wall.w, wall.h);
  const { x, y, w: width, h: height } = INUZUKA_KENNEL;
  return {
    id: INUZUKA_YARD_MAP, name: INUZUKA_YARD_NAME, region: 'Konohagakure · Travessa leste',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 28, y: 90, w: 422, h: 190 },
    extra: [{ img: loadImage(kennelSrc), x: x - width / 2, y: y - height, depth: y - 2 }],
    lights: [{ x: x - 18, y: y - 17, r: 35 }, { x: 55, y: 199, r: 24 }],
    spots: [INUZUKA_SCENT_BOARD],
    exits: [{ rect: INUZUKA_YARD_EXIT, to: 'rua', arrive: INUZUKA_YARD_STREET, label: 'Rua da Academia' }],
  };
}
