import {
  YUKI_ROOM_BANK, YUKI_ROOM_BOOK, YUKI_ROOM_EXIT, YUKI_ROOM_GAUGE, YUKI_ROOM_LANES, YUKI_ROOM_MAP,
  YUKI_ROOM_NAME, YUKI_ROOM_RETURN, YUKI_ROOM_WATER, yukiRoomWalkable, type YukiRoomLane, type YukiRoomMode,
} from '../../data/yuki-room';
import { SEAL_ROOM_MAP, SEAL_ROOM_NAME } from '../../data/uzumaki-room';
import { ctx, makeRandom, offscreen, ovalpx, poly, px, tiles, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

export function measuringRoomDoorArt() {
  const art = offscreen(32, 37), g = ctx(art);
  px(g, 1, 3, 30, 34, '#493e3a'); px(g, 3, 4, 26, 32, '#947458');
  px(g, 6, 7, 20, 27, '#496771'); px(g, 8, 8, 16, 24, '#6d9397');
  for (const x of [9, 15, 22]) px(g, x, 9, 1, 23, '#85a7a8');
  px(g, 9, 13, 14, 10, '#dac79a');
  px(g, 13, 14, 6, 8, '#769693');
  for (const y of [15, 17, 19, 21]) px(g, 13, y, 4 + y % 3, 1, '#e5d7ae');
  px(g, 21, 26, 3, 2, '#e5c289'); px(g, 3, 34, 26, 2, '#b29971');
  return art;
}

function bookDesk() {
  const art = offscreen(54, 27), g = ctx(art);
  ovalpx(g, 27, 24, 26, 2, '#665c4e');
  for (const x of [6, 43]) { px(g, x, 12, 5, 12, '#594b3d'); px(g, x + 1, 14, 2, 9, '#967b5e'); }
  poly(g, [[2, 10], [9, 4], [46, 4], [52, 10], [52, 15], [2, 15]], '#7c6149');
  px(g, 6, 10, 42, 2, '#ba9c72');
  px(g, 12, 5, 22, 6, '#dfd4aa'); px(g, 22, 5, 1, 6, '#a88b66');
  px(g, 37, 6, 9, 5, '#70918f');
  return art;
}

function gaugeArt() {
  const c = offscreen(51, 53), g = ctx(c);
  ovalpx(g, 25, 48, 22, 4, '#56635b');
  px(g, 6, 41, 39, 7, '#625543'); px(g, 8, 41, 35, 2, '#aa946b');
  px(g, 12, 7, 27, 35, '#695747'); px(g, 15, 9, 21, 31, '#beaa81');
  px(g, 21, 12, 9, 27, '#436d75'); px(g, 22, 28, 7, 10, '#8ebec3');
  for (const [i, y] of [33, 25, 17].entries()) {
    px(g, 16, y, 5, 2, YUKI_ROOM_LANES[i].color);
    px(g, 30, y, 6, 1, '#e9d6a6');
  }
  px(g, 4, 4, 43, 4, '#79624a'); px(g, 5, 4, 41, 1, '#c4a77a');
  return c;
}

function valveArt() {
  const art = offscreen(44, 32), g = ctx(art);
  px(g, 17, 0, 10, 28, '#536c6b');
  px(g, 20, 0, 2, 28, '#829e91');
  px(g, 14, 5, 16, 4, '#99826a');
  px(g, 14, 25, 16, 4, '#665c4d');
  px(g, 1, 14, 42, 6, '#685f4c');
  px(g, 1, 14, 42, 2, '#ab906b');
  ovalpx(g, 22, 16, 10, 10, '#514c41');
  ovalpx(g, 22, 15, 8, 8, '#bd9d6e');
  ovalpx(g, 22, 15, 6, 6, '#6a7d70');
  px(g, 15, 14, 15, 2, '#a28660');
  px(g, 21, 8, 2, 15, '#bda17a');
  px(g, 20, 13, 4, 4, '#ddc5a0');
  return art;
}

function drawPassage(g: G, lane: YukiRoomLane, mode: YukiRoomMode) {
  const left = lane.x - 17, top = YUKI_ROOM_WATER.y - 3, h = YUKI_ROOM_WATER.h + 6;
  px(g, left - 1, top + 2, 36, h + 2, '#27474b');
  if (mode === 'madeira') {
    px(g, left, top, 34, h, '#896d52');
    for (let y = top + 1; y < top + h; y += 6) {
      px(g, left + 2, y, 30, 4, '#bc9a6c');
      px(g, left + 4, y + 1, 25, 1, '#d2b484');
      px(g, left + 6, y + 3, 6, 1, '#8a7356');
    }
    for (const x of [left + 1, left + 31]) px(g, x, top, 2, h - 1, '#63543f');
    return;
  }
  poly(g, [[left, top + 3], [left + 5, top], [left + 30, top], [left + 34, top + 4],
    [left + 34, top + h - 5], [left + 30, top + h], [left + 4, top + h], [left, top + h - 2]], '#7bacbc');
  poly(g, [[left + 3, top + 4], [left + 8, top + 1], [left + 32, top + 4],
    [left + 30, top + h - 3], [left + 6, top + h - 1]], '#a7d1d5');
  for (const [x, y] of [[6, 9], [20, 16], [10, 29], [23, 37]]) {
    poly(g, [[left + x - 3, top + y], [left + x + 5, top + y + 4], [left + x, top + y + 6]], '#e1eff0');
    px(g, left + x, top + y, 2, 1, '#f2faf0');
  }
}

export function buildYukiRoom(bridge: () => { lane: YukiRoomLane; mode: YukiRoomMode } | undefined): GameMap {
  const w = 392, h = 270, ground = offscreen(w, h), g = ctx(ground), mb = new MapBuilder();
  const rand = makeRandom(8176), tile = tiles(), water = YUKI_ROOM_WATER;
  px(g, 0, 0, w, h, '#2e393c'); px(g, 18, 16, w - 36, 246, '#4d6768');
  px(g, 23, 23, 346, 42, '#b8b49c');
  px(g, 23, 57, 346, 12, '#608382'); px(g, 24, 58, 343, 2, '#8ea7a0');
  for (let y = 66; y < 245; y += 16) for (let x = 24; x < 368; x += 16) {
    g.drawImage(tile.stone[Math.floor(rand() * 8)], x, y);
    px(g, x, y, 16, 16, 'rgba(78,117,121,.19)');
  }
  for (const x of [54, 276]) {
    px(g, x, 29, 62, 23, '#546461'); px(g, x + 2, 31, 58, 19, '#89a7a8');
    poly(g, [[x + 2, 32], [x + 24, 32], [x + 6, 46]], '#b8cebf');
    for (const dx of [20, 40]) px(g, x + dx, 30, 2, 20, '#6a7e77');
    px(g, x - 2, 51, 66, 2, '#a7ad96');
  }
  const valve = valveArt();
  g.drawImage(valve, 122, 31);
  g.drawImage(valve, 225, 31);
  px(g, water.x - 3, water.y - 4, water.w + 6, water.h + 9, '#63776e');
  px(g, water.x - 3, water.y + water.h + 3, water.w + 6, 2, '#a5ad88');
  px(g, water.x, water.y, water.w, water.h, '#386a78');
  for (let i = 0; i < 235; i++) {
    const x = water.x + 3 + (rand() * (water.w - 8)), y = water.y + 3 + rand() * (water.h - 6);
    px(g, x, y, i % 4 + 2, 1, ['#497d86', '#5c9398', '#6c9e9d', '#316775'][i % 4]);
  }
  for (const [i, lane] of YUKI_ROOM_LANES.entries()) {
    for (const y of [water.y - 6, water.y + water.h + 1]) {
      px(g, lane.x - 17, y, 34, 4, '#797459'); px(g, lane.x - 14, y + 1, 28, 2, lane.color);
      for (let mark = 0; mark <= i; mark++) px(g, lane.x - 5 * i + mark * 10 - 1, y + 1, 2, 2, '#494f4a');
    }
  }
  for (const [x, y] of [[49, 180], [341, 177], [123, 83], [268, 83]]) {
    ovalpx(g, x, y, 12, 6, 'rgba(212,179,105,.22)');
    px(g, x - 3, y - 10, 7, 10, '#615748'); px(g, x - 5, y - 20, 11, 10, '#796849');
    px(g, x - 3, y - 18, 7, 6, '#ddbf82'); px(g, x - 2, y - 17, 4, 4, '#f3dca4');
  }
  mb.item(YUKI_ROOM_BOOK.x, YUKI_ROOM_BOOK.y - 7, bookDesk());
  mb.wall(YUKI_ROOM_BOOK.x - 23, YUKI_ROOM_BOOK.y - 18, 46, 9);
  mb.item(YUKI_ROOM_GAUGE.x, YUKI_ROOM_GAUGE.y - 7, gaugeArt());
  mb.wall(YUKI_ROOM_GAUGE.x - 20, YUKI_ROOM_GAUGE.y - 18, 40, 9);
  px(g, 23, 245, 150, 16, '#556d68'); px(g, 219, 245, 149, 16, '#556d68');
  px(g, 173, 254, 46, 2, '#afa382');
  return {
    id: YUKI_ROOM_MAP, name: YUKI_ROOM_NAME, region: 'Torre do Hokage · Hidráulica',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 29, y: 70, w: 334, h: 189 },
    walkable: (x, y) => yukiRoomWalkable(x, y, bridge()?.lane), interior: true, lights: [],
    spots: [YUKI_ROOM_BOOK, YUKI_ROOM_BANK, YUKI_ROOM_GAUGE],
    exits: [{ rect: YUKI_ROOM_EXIT, to: SEAL_ROOM_MAP, arrive: YUKI_ROOM_RETURN, label: SEAL_ROOM_NAME }],
    floorOverlay: (surface, time, reduced) => {
      if (!reduced) for (let i = 0; i < 22; i++) {
        const x = water.x + 5 + (i * 37 + Math.floor(time * 5)) % (water.w - 10);
        const y = water.y + 6 + i * 9 % (water.h - 12);
        if (Math.sin(time * 3.6 + i) > .62) px(surface, x, y, 5, 1, '#8bbcbc');
      }
      const active = bridge();
      if (active) drawPassage(surface, active.lane, active.mode);
    },
  };
}
