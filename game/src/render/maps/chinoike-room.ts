import {
  CHINOIKE_ROOM_BOOK, CHINOIKE_ROOM_EXIT, CHINOIKE_ROOM_MAP, CHINOIKE_ROOM_NAME, CHINOIKE_ROOM_PLATE, CHINOIKE_ROOM_RETURN,
} from '../../data/chinoike-room';
import { SEAL_ROOM_NAME } from '../../data/uzumaki-room';
import { ctx, makeRandom, offscreen, ovalpx, poly, px, tiles, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

const ink = '#503832', bronze = '#bc9465', linen = '#dacc9e';

function plaque(g: G, x: number, y: number, grooves: number) {
  px(g, x, y, 17, 12, '#62493a');
  px(g, x + 1, y + 1, 15, 10, '#9c7654');
  px(g, x + 2, y + 2, 13, 2, '#d4ae77');
  for (let i = 0; i < grooves; i++) px(g, x + 5 + i * 4, y + 5, 1, 4, '#684c3e');
}

export function plateAnnexDoorArt() {
  const c = offscreen(32, 37), g = ctx(c);
  px(g, 1, 3, 30, 34, ink); px(g, 3, 4, 26, 32, '#a37b56');
  px(g, 6, 7, 20, 26, '#703f44'); px(g, 8, 8, 16, 24, '#9c5d58');
  for (const x of [9, 13, 19, 23]) px(g, x, 8, 1, 24, '#ac6f61');
  plaque(g, 8, 12, 2);
  px(g, 21, 26, 3, 2, '#e0bc83'); px(g, 3, 34, 26, 2, bronze);
  return c;
}

function workbench(width: number, printing: boolean) {
  const c = offscreen(width, 37), g = ctx(c);
  ovalpx(g, width / 2, 33, width / 2 - 3, 3, '#75564a');
  for (const x of [6, width - 11]) {
    px(g, x, 16, 5, 17, ink); px(g, x + 1, 17, 2, 15, '#9c6f51');
  }
  poly(g, [[2, 17], [10, 8], [width - 10, 8], [width - 2, 17], [width - 2, 23], [2, 23]], '#795343');
  px(g, 8, 15, width - 16, 3, '#c49a68'); px(g, 4, 18, width - 8, 1, '#daaf77');
  if (printing) {
    for (const [index, x] of [10, 32, 54].entries()) plaque(g, x, 6, index + 1);
    ovalpx(g, width - 15, 10, 5, 4, '#9c5850');
    px(g, width - 17, 8, 4, 1, '#d28973');
  } else {
    px(g, 10, 9, 21, 6, linen); px(g, 20, 9, 1, 6, '#a48358');
    px(g, 39, 8, 7, 6, '#955852'); px(g, 40, 9, 5, 1, '#b57862');
  }
  return c;
}

function cabinet() {
  const c = offscreen(138, 58), g = ctx(c);
  px(g, 1, 3, 136, 52, '#50372f'); px(g, 4, 6, 130, 46, '#88604c');
  for (const y of [9, 29]) {
    px(g, 9, y, 120, 17, '#594740');
    for (let i = 0; i < 6; i++) {
      const x = 12 + i * 19;
      px(g, x, y + 4, 14, 10, i % 2 ? '#b99b72' : '#8d7773');
      px(g, x + 1, y + 4, 11, 2, '#ccb18b');
      px(g, x + 4, y + 8, 6, 2, '#d2be8a');
    }
    px(g, 7, y + 15, 124, 3, '#a37753');
    px(g, 7, y + 15, 124, 1, '#ca9d69');
  }
  px(g, 3, 48, 132, 5, '#745542'); px(g, 5, 49, 129, 1, bronze);
  for (const x of [5, 128]) px(g, x, 53, 6, 5, ink);
  return c;
}

export function buildChinoikeRoom(): GameMap {
  const w = 392, h = 269, ground = offscreen(w, h), g = ctx(ground), mb = new MapBuilder();
  const rand = makeRandom(1723), tile = tiles();
  px(g, 0, 0, w, h, '#342a2a');
  px(g, 18, 16, w - 36, 243, '#654c42');
  for (let y = 67; y < 243; y += 16) for (let x = 24; x < 368; x += 16) {
    g.drawImage(tile.wood[Math.floor(rand() * 8)], x, y);
    px(g, x, y, 16, 16, 'rgba(85,44,48,.17)');
  }
  px(g, 23, 22, 346, 45, '#ccae85');
  px(g, 23, 57, 346, 12, '#885152'); px(g, 23, 56, 346, 1, '#cb9c6d');
  for (const x of [24, 112, 277, 365]) {
    px(g, x, 22, 4, 46, '#8e654c'); px(g, x + 1, 23, 1, 45, '#b58961');
  }
  for (const x of [52, 293]) {
    px(g, x, 29, 46, 23, '#58494a'); px(g, x + 2, 31, 42, 18, '#819c97');
    poly(g, [[x + 3, 32], [x + 23, 32], [x + 6, 44]], '#acbab0');
    px(g, x + 22, 30, 2, 21, '#b39673');
    px(g, x - 1, 51, 48, 2, bronze);
  }
  for (const [x, y, width, height] of [[178, 109, 121, 72], [163, 184, 66, 66]]) {
    px(g, x, y, width, height, '#5b3d41');
    px(g, x + 3, y + 3, width - 6, height - 6, '#944f53');
    for (let i = 5; i < width - 3; i += 6) {
      px(g, x + i, y + 5, 3, 1, '#d0a275'); px(g, x + i, y + height - 6, 3, 1, '#c7976b');
    }
  }
  mb.item(196, 108, cabinet()); mb.wall(130, 76, 132, 29);
  mb.item(CHINOIKE_ROOM_BOOK.x, CHINOIKE_ROOM_BOOK.y - 7, workbench(58, false));
  mb.wall(CHINOIKE_ROOM_BOOK.x - 24, CHINOIKE_ROOM_BOOK.y - 23, 48, 14);
  mb.item(CHINOIKE_ROOM_PLATE.x, CHINOIKE_ROOM_PLATE.y - 7, workbench(90, true));
  mb.wall(CHINOIKE_ROOM_PLATE.x - 40, CHINOIKE_ROOM_PLATE.y - 23, 80, 14);
  for (const [x, y] of [[61, 127], [323, 190]]) {
    ovalpx(g, x, y, 11, 3, '#735447'); px(g, x - 3, y - 12, 7, 12, '#785541');
    px(g, x - 5, y - 21, 11, 9, '#71504a'); px(g, x - 3, y - 19, 7, 5, '#e8b880');
    px(g, x - 2, y - 18, 3, 3, '#f4d29a');
  }
  px(g, 24, 245, 149, 16, '#654a40'); px(g, 219, 245, 148, 16, '#654a40');
  px(g, 173, 254, 46, 3, '#b59269');
  return {
    id: CHINOIKE_ROOM_MAP, name: CHINOIKE_ROOM_NAME, region: 'Torre do Hokage · Arquivo de expedições',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 28, y: 71, w: 336, h: 187 },
    spots: [CHINOIKE_ROOM_BOOK, CHINOIKE_ROOM_PLATE],
    exits: [{ rect: CHINOIKE_ROOM_EXIT, to: 'sala-selos', arrive: CHINOIKE_ROOM_RETURN, label: SEAL_ROOM_NAME }],
    lights: [], interior: true,
  };
}
