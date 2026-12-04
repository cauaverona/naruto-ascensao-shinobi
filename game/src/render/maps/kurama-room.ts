import {
  KURAMA_ROOM_BELLS, KURAMA_ROOM_BOOK, KURAMA_ROOM_EXIT, KURAMA_ROOM_MAP, KURAMA_ROOM_NAME, KURAMA_ROOM_TOWER,
} from '../../data/kurama-room';
import { paintEchoBell } from '../../scenes/kurama-room';
import { ctx, makeRandom, offscreen, ovalpx, poly, px, tiles, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

export function echoRoomDoorArt() {
  const art = offscreen(33, 38), g = ctx(art);
  px(g, 1, 3, 31, 35, '#4b373d'); px(g, 3, 4, 27, 33, '#a08062');
  px(g, 6, 6, 21, 28, '#5a4a5d'); px(g, 8, 9, 17, 24, '#766176');
  for (const x of [9, 14, 20, 24]) px(g, x, 10, 1, 22, '#8d7585');
  px(g, 9, 7, 16, 2, '#b29170');
  px(g, 10, 14, 13, 10, '#d1b58a'); px(g, 12, 15, 9, 8, '#eee0b3');
  px(g, 14, 17, 5, 4, '#796078'); px(g, 13, 20, 7, 2, '#796078');
  px(g, 20, 28, 4, 2, '#d8b682');
  px(g, 4, 35, 25, 2, '#b39973');
  return art;
}

function bellStand() {
  const art = offscreen(150, 67), g = ctx(art);
  ovalpx(g, 75, 61, 68, 5, '#483735');
  px(g, 7, 10, 136, 45, '#49394b'); px(g, 11, 13, 128, 40, '#53506a');
  for (let x = 14; x < 136; x += 9) px(g, x, 15, 1, 36, '#646079');
  for (const x of [6, 136]) {
    px(g, x, 6, 8, 55, '#493639'); px(g, x + 2, 7, 4, 51, '#8d6652');
    px(g, x + 2, 9, 1, 48, '#b78d63');
  }
  px(g, 4, 4, 141, 6, '#675049'); px(g, 5, 4, 139, 2, '#be996f');
  px(g, 9, 50, 133, 6, '#775443'); px(g, 14, 51, 122, 2, '#b08962');
  for (const [i, x] of [37, 75, 113].entries()) {
    px(g, x - 1, 11, 2, 15, '#b39571');
    paintEchoBell(g, x, 45, ['#cfaf76', '#ecce92', '#bfab83'][i]);
    px(g, x - 6, 55, 12, 2, '#d0ae7e');
  }
  return art;
}

function studyTable() {
  const c = offscreen(58, 26), g = ctx(c);
  ovalpx(g, 29, 23, 27, 2, '#65514b');
  for (const x of [6, 47]) {
    px(g, x, 11, 5, 13, '#533c3a'); px(g, x + 1, 13, 2, 9, '#9a7258');
  }
  poly(g, [[2, 9], [9, 4], [49, 4], [55, 9], [55, 14], [2, 14]], '#715142');
  px(g, 7, 7, 44, 4, '#b48b61'); px(g, 5, 11, 47, 1, '#d4ac79');
  px(g, 12, 4, 23, 6, '#e6d6ac'); px(g, 23, 4, 1, 6, '#a78560');
  px(g, 38, 5, 10, 4, '#6e637c');
  return c;
}

function screenArt() {
  const c = offscreen(44, 59), g = ctx(c);
  ovalpx(g, 22, 56, 20, 3, '#57403b');
  px(g, 3, 2, 38, 52, '#543e43'); px(g, 6, 4, 32, 47, '#ae8a67');
  px(g, 8, 6, 28, 41, '#817289');
  for (const x of [9, 15, 22, 29, 34]) px(g, x, 7, 1, 39, '#a0909b');
  poly(g, [[9, 35], [18, 27], [24, 32], [33, 22], [35, 27], [27, 38], [20, 35], [11, 41]], '#b9a0a1');
  for (const x of [4, 37]) px(g, x, 52, 4, 6, '#66504b');
  return c;
}

function rug(g: G, x: number, y: number, w: number, h: number) {
  px(g, x, y, w, h, '#6b5369'); px(g, x + 2, y + 2, w - 4, h - 4, '#82778f');
  px(g, x + 4, y + 3, w - 8, 1, '#be9e85');
  px(g, x + 4, y + h - 4, w - 8, 1, '#be9e85');
  for (let i = 6; i < w - 5; i += 7) {
    px(g, x + i, y + 5, 2, 1, '#ac90a0'); px(g, x + i, y + h - 6, 2, 1, '#ac90a0');
  }
}

export function buildKuramaRoom(): GameMap {
  const w = 390, h = 270, ground = offscreen(w, h), g = ctx(ground), mb = new MapBuilder();
  const rand = makeRandom(3519), tile = tiles();
  px(g, 0, 0, w, h, '#343039');
  px(g, 17, 15, w - 34, 245, '#67534e');
  for (let x = 22; x < 366; x += 16) for (let y = 67; y < 243; y += 16) {
    g.drawImage(tile.wood[Math.floor(rand() * 8)], x, y);
    px(g, x, y, 16, 16, 'rgba(71,52,70,.22)');
  }
  px(g, 22, 22, 346, 47, '#bda684');
  px(g, 22, 58, 346, 12, '#706070'); px(g, 22, 58, 346, 2, '#a8927d');
  for (const x of [23, 119, 264, 364]) {
    px(g, x, 22, 4, 46, '#83604e');
    px(g, x + 1, 24, 1, 43, '#b58b65');
  }
  for (const x of [53, 294]) {
    px(g, x, 29, 45, 24, '#645164'); px(g, x + 2, 31, 41, 19, '#788d94');
    poly(g, [[x + 3, 32], [x + 25, 32], [x + 7, 44]], '#a4afad');
    px(g, x + 21, 31, 2, 20, '#9d805f'); px(g, x + 2, 40, 41, 2, '#9d805f');
    px(g, x - 1, 52, 47, 2, '#b18e67');
  }
  for (const x of [149, 174, 200, 226]) {
    px(g, x, 27, 16, 29, '#675364'); px(g, x + 1, 29, 14, 24, '#827286');
    px(g, x + 2, 32, 12, 2, '#a48a8f'); px(g, x + 4, 36, 8, 1, '#c4ab9c');
  }
  rug(g, 125, 123, 140, 59); rug(g, 163, 185, 64, 63);
  mb.item(KURAMA_ROOM_BELLS.x, KURAMA_ROOM_BELLS.y - 9, bellStand());
  mb.wall(128, 96, 137, 31);
  mb.item(KURAMA_ROOM_BOOK.x, 177, studyTable());
  mb.wall(82, 164, 49, 11);
  for (const x of [58, 331]) { mb.item(x, 136, screenArt()); mb.wall(x - 17, 117, 34, 17); }
  for (const [x, y] of [[66, 206], [322, 201]]) {
    ovalpx(g, x, y + 2, 9, 3, '#6e5141');
    px(g, x - 3, y - 12, 7, 12, '#85654f');
    px(g, x - 5, y - 20, 11, 9, '#5d4852');
    px(g, x - 3, y - 19, 7, 7, '#d6a879');
    px(g, x - 2, y - 18, 4, 4, '#f3d59a');
  }
  px(g, 22, 246, 150, 15, '#67514f'); px(g, 218, 246, 150, 15, '#67514f');
  px(g, 172, 255, 46, 3, '#b18d6b');
  return {
    id: KURAMA_ROOM_MAP, name: KURAMA_ROOM_NAME, region: 'Torre do Hokage · Sala de prática',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 29, y: 74, w: 332, h: 184 },
    spots: [KURAMA_ROOM_BOOK, KURAMA_ROOM_BELLS],
    exits: [{ rect: KURAMA_ROOM_EXIT, to: 'torre', arrive: KURAMA_ROOM_TOWER, label: 'Torre do Hokage' }],
    lights: [], interior: true,
  };
}
