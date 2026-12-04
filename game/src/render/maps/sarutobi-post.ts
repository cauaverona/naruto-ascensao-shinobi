import {
  SARUTOBI_POST_BOOK, SARUTOBI_POST_EXIT, SARUTOBI_POST_HOUSE, SARUTOBI_POST_LENS, SARUTOBI_POST_MAP, SARUTOBI_POST_NAME,
  SARUTOBI_POST_REPLY, SARUTOBI_POST_TOWER, SARUTOBI_POST_WALL,
} from '../../data/sarutobi-post';
import towerSrc from '../../assets/sarutobi-watchpost.png';
import treeSrc from '../../assets/tree-a.png';
import { ctx, leaf, loadImage, makeRandom, offscreen, ovalpx, poly, px, tiles, treeArt, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';
import { drawSarutobiSignal } from '../sarutobi-signal';

export function sarutobiPostDoorArt() {
  const c = offscreen(31, 39), g = ctx(c);
  px(g, 2, 5, 27, 34, '#5b3d36'); px(g, 4, 6, 23, 32, '#9a684a');
  px(g, 7, 9, 17, 28, '#51443d');
  for (const x of [9, 14, 19]) px(g, x, 9, 2, 25, '#76634d');
  px(g, 10, 12, 11, 10, '#ad5e48'); px(g, 11, 13, 9, 1, '#d18c5a');
  px(g, 13, 16, 5, 2, '#eacb92'); px(g, 3, 36, 25, 2, '#c3a478');
  return c;
}

function ledger() {
  const c = offscreen(38, 26), g = ctx(c);
  ovalpx(g, 19, 23, 17, 2, '#9c865e');
  for (const x of [6, 28]) { px(g, x, 10, 4, 13, '#654837'); px(g, x + 1, 13, 2, 9, '#a47450'); }
  poly(g, [[3, 9], [6, 4], [31, 4], [36, 9], [36, 13], [3, 13]], '#77533c');
  px(g, 6, 5, 25, 4, '#ba9164'); px(g, 4, 10, 30, 1, '#d1a973');
  px(g, 9, 5, 17, 4, '#edddac'); px(g, 17, 5, 1, 4, '#ad8661');
  px(g, 27, 4, 3, 5, '#776057');
  return c;
}

function viewer() {
  const c = offscreen(32, 35), g = ctx(c);
  ovalpx(g, 15, 31, 13, 3, '#9c865e');
  poly(g, [[6, 31], [13, 13], [18, 13], [14, 29]], '#64483a');
  poly(g, [[17, 13], [21, 16], [26, 31], [22, 31]], '#64483a');
  px(g, 14, 18, 4, 13, '#a37b57');
  poly(g, [[3, 15], [22, 5], [28, 7], [29, 12], [8, 22]], '#705040');
  poly(g, [[5, 15], [23, 6], [27, 8], [9, 18]], '#b98860');
  px(g, 24, 6, 4, 7, '#d3b37f'); px(g, 28, 7, 2, 5, '#6b8c80');
  return c;
}

export function drawWatchpostBeacon(g: G, time: number, calm: boolean) {
  drawSarutobiSignal(g, SARUTOBI_POST_REPLY, calm ? 0 : time, 1, true);
}

export function buildSarutobiPost(): GameMap {
  const w = 464, h = 320;
  const ground = offscreen(w, h), g = ctx(ground), T = tiles(), mb = new MapBuilder(), rand = makeRandom(5570);
  px(g, 0, 0, w, 91, '#a4bbb1');
  poly(g, [[0, 58], [58, 41], [120, 57], [182, 34], [244, 61], [308, 40], [365, 50], [426, 31], [464, 51], [464, 94], [0, 94]], '#839b88');
  for (let x = 0; x < w; x += 17) {
    const y = 77 - Math.floor(rand() * 22);
    poly(g, [[x - 9, 93], [x + 5, y], [x + 17, 93]], x % 2 ? '#5f816c' : '#728d72');
  }
  for (let y = 80; y < h; y += 16) for (let x = 0; x < w; x += 16) {
    const stone = (x >= 192 && x < 272) || (y >= 112 && y < 256 && x >= 80 && x < 400);
    g.drawImage(T[stone ? 'stone' : 'grass'][Math.floor(rand() * 8)], x, y);
    if (stone) px(g, x, y, 16, 16, 'rgba(133,105,90,.10)');
  }
  const tree = treeArt(41), actualTree = loadImage(treeSrc);
  actualTree.addEventListener('load', () => { for (const t of mb.things) if (t.img === tree) t.img = actualTree; });
  for (const [x, y] of [[29, 148], [423, 154], [43, 234], [432, 252], [102, 307], [371, 307]]) {
    ovalpx(g, x + 3, y, 19, 4, '#849556'); mb.item(x, y, tree); mb.wall(x - 5, y - 5, 10, 7);
  }
  for (const [x, y] of [[72, 187], [382, 177], [116, 254], [390, 265]]) leaf(g, x, y, 10, 5, rand);
  for (const [left, right, y] of [[44, 190, 99], [266, 421, 99], [60, 190, 293], [265, 405, 293]]) {
    const width = right - left, fence = offscreen(width, 19), a = ctx(fence);
    px(a, 0, 8, width, 11, '#8d7869'); px(a, 0, 9, width, 2, '#b0997b');
    for (let i = 3; i < width - 2; i += 12) { px(a, i, 11, 1, 6, '#6f645d'); px(a, i + 1, 11, 7, 1, '#c7ad8b'); }
    px(a, 0, 4, width, 5, '#965b4b'); px(a, 0, 4, width, 1, '#cf9067');
    mb.item((left + right) / 2, y, fence);
    mb.wall(left, y - 7, width, 7);
  }
  const { x, y, w: width, h: height } = SARUTOBI_POST_HOUSE;
  const wall = SARUTOBI_POST_WALL;
  mb.wall(wall.x, wall.y, wall.w, wall.h);
  ovalpx(g, x, y, 40, 5, '#927a60');
  mb.item(SARUTOBI_POST_BOOK.x, SARUTOBI_POST_BOOK.y - 8, ledger());
  mb.wall(SARUTOBI_POST_BOOK.x - 12, SARUTOBI_POST_BOOK.y - 14, 24, 7);
  mb.item(SARUTOBI_POST_LENS.x, SARUTOBI_POST_LENS.y - 7, viewer());
  mb.wall(SARUTOBI_POST_LENS.x - 7, SARUTOBI_POST_LENS.y - 13, 14, 7);
  const brazier = offscreen(30, 33), a = ctx(brazier);
  drawSarutobiSignal(a, { id: SARUTOBI_POST_REPLY.id, x: 15, y: 30 }, 0, 1, false);
  mb.item(SARUTOBI_POST_REPLY.x, SARUTOBI_POST_REPLY.y + 3, brazier);
  mb.wall(SARUTOBI_POST_REPLY.x - 6, SARUTOBI_POST_REPLY.y - 8, 12, 6);
  const pennant = offscreen(22, 26), flag = ctx(pennant);
  ovalpx(flag, 7, 24, 6, 2, '#a38c66');
  px(flag, 6, 4, 3, 21, '#75513d'); px(flag, 7, 5, 1, 18, '#b78b5c');
  poly(flag, [[9, 4], [21, 4], [17, 8], [21, 12], [9, 12]], '#a65c48');
  px(flag, 10, 5, 9, 1, '#d48f66');
  mb.item(254, 280, pennant);
  return {
    id: SARUTOBI_POST_MAP, name: SARUTOBI_POST_NAME, region: 'Torre do Hokage · Terraço da ronda',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 33, y: 96, w: 398, h: 203 },
    extra: [{ img: loadImage(towerSrc), x: x - width / 2, y: y - height, depth: y - 2 }],
    lights: [{ x: 230, y: 119, r: 24 }, { x: 346, y: 209, r: 20 }],
    spots: [SARUTOBI_POST_BOOK, SARUTOBI_POST_LENS, SARUTOBI_POST_REPLY],
    exits: [{ rect: SARUTOBI_POST_EXIT, to: 'torre', arrive: SARUTOBI_POST_TOWER, label: 'Torre do Hokage' }],
  };
}
