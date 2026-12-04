import { YUKI_ROOM_DOOR } from '../../data/yuki-room';
import { measuringRoomDoorArt } from './yuki-room';
import { CHINOIKE_ROOM_DOOR } from '../../data/chinoike-room';
import { plateAnnexDoorArt } from './chinoike-room';
import {
  SEAL_ROOM_CASE, SEAL_ROOM_EXIT, SEAL_ROOM_INDEX, SEAL_ROOM_MAP, SEAL_ROOM_NAME, SEAL_ROOM_TOWER, SEAL_ROOM_TRACE,
} from '../../data/uzumaki-room';
import shelfSrc from '../../assets/uzumaki-archive-shelf.png';
import { ctx, loadImage, makeRandom, offscreen, ovalpx, poly, px, tiles, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

const ink = '#442b28', wood = '#8d5541', bark = '#643c31', gold = '#dca45f';

function spiral(g: G, x: number, y: number, ink: string) {
  px(g, x - 4, y - 3, 9, 1, ink);
  px(g, x + 4, y - 2, 1, 6, ink);
  px(g, x - 3, y + 3, 7, 1, ink);
  px(g, x - 3, y - 1, 1, 5, ink);
  px(g, x - 2, y - 1, 5, 1, ink);
  px(g, x + 2, y, 1, 2, ink);
  px(g, x, y + 1, 2, 1, ink);
}

export function sealRoomDoorArt() {
  const art = offscreen(34, 43), g = ctx(art);
  px(g, 2, 5, 30, 38, ink);
  px(g, 5, 8, 24, 34, wood);
  px(g, 8, 11, 18, 28, '#3d322d');
  px(g, 10, 12, 6, 26, '#6d5a43');
  px(g, 16, 12, 8, 14, '#725452');
  poly(g, [[0, 8], [4, 3], [29, 3], [34, 8], [34, 10], [0, 10]], bark);
  px(g, 4, 4, 25, 2, gold);
  px(g, 10, 14, 14, 11, '#9e5045');
  spiral(g, 17, 19, '#f0c485');
  px(g, 3, 39, 28, 3, '#b78a61');
  return art;
}

function deskArt(w: number, kind: 'catalogo' | 'tracado' | 'afericao') {
  const art = offscreen(w, 28), g = ctx(art);
  ovalpx(g, w / 2, 24, w / 2 - 2, 3, 'rgba(42,30,28,.35)');
  for (const x of [6, w - 11]) { px(g, x, 13, 5, 13, ink); px(g, x + 1, 14, 2, 11, wood); }
  poly(g, [[1, 13], [5, 6], [w - 5, 6], [w - 1, 13], [w - 1, 19], [1, 19]], bark);
  px(g, 6, 7, w - 12, 5, '#aa6e4b');
  px(g, 2, 13, w - 4, 2, gold);
  if (kind === 'afericao') {
    px(g, w / 2 - 14, 4, 28, 11, ink); px(g, w / 2 - 12, 2, 24, 9, '#5e6558');
    px(g, w / 2 - 10, 4, 20, 2, '#89937a'); px(g, w / 2 - 2, 9, 5, 4, gold);
  } else {
    px(g, w / 2 - 13, 6, 27, 6, '#eacda0');
    px(g, w / 2 - 10, 5, 20, 2, '#f2dbaf');
    for (let i = 0; i < 4; i++) px(g, w / 2 - 8 + i * 5, 8, 3, 1, '#985e4a');
    if (kind === 'tracado') {
      px(g, w / 2 + 18, 6, 6, 6, ink); px(g, w / 2 + 19, 6, 4, 2, '#82948b');
      px(g, w / 2 + 12, 11, 11, 1, '#e2aa67');
    }
  }
  return art;
}

function archiveLamp() {
  const art = offscreen(20, 31), g = ctx(art);
  ovalpx(g, 10, 27, 9, 3, 'rgba(45,29,22,.5)');
  px(g, 5, 25, 10, 4, ink); px(g, 6, 25, 8, 2, wood); px(g, 9, 15, 3, 11, bark);
  px(g, 5, 6, 11, 13, ink); px(g, 7, 7, 7, 9, '#d6985b'); px(g, 9, 7, 3, 8, '#f3ca89');
  px(g, 2, 4, 16, 3, bark); px(g, 5, 3, 10, 2, gold);
  return art;
}

export function drawSealRoomAura(g: G, traced: boolean, time: number, calm: boolean) {
  const spot = traced ? SEAL_ROOM_CASE : SEAL_ROOM_TRACE;
  const y = spot.y - 25;
  const color = traced ? '#f4cf83' : '#83c6bf';
  spiral(g, spot.x, y, color);
  for (let i = 0; i < 6; i++) {
    const angle = (calm ? 0 : time * 1.8) + i * Math.PI / 3;
    px(g, spot.x + Math.cos(angle) * 13, y + Math.sin(angle) * 6, 2, 1, color);
  }
}

export function buildSealRoom(): GameMap {
  const w = 464, h = 304;
  const ground = offscreen(w, h), g = ctx(ground), T = tiles(), mb = new MapBuilder(), rng = makeRandom(8107);
  px(g, 0, 0, w, h, '#342626');
  px(g, 20, 17, w - 40, 72, bark);
  px(g, 27, 24, w - 54, 46, '#d2ae83');
  for (const x of [34, 94, 179, 284, 370, 419]) {
    px(g, x, 23, 5, 52, '#a7835e'); px(g, x + 1, 23, 2, 51, '#bd986d');
  }
  for (const x of [48, 345]) {
    px(g, x - 2, 32, 70, 30, ink); px(g, x, 34, 66, 25, '#9db6ad');
    for (const offset of [20, 43]) px(g, x + offset, 34, 2, 25, wood);
    px(g, x, 44, 66, 2, wood);
    for (const off of [4, 27, 48]) poly(g, [[x + off, 35], [x + off + 11, 35], [x + off, 43]], '#c9d3b0');
  }
  px(g, 24, 70, w - 48, 6, ink); px(g, 24, 71, w - 48, 1, gold);
  for (let y = 80; y < 289; y += 16) for (let x = 24; x < 440; x += 16) g.drawImage(T.wood[Math.floor(rng() * 8)], x, y);
  px(g, 23, 79, 6, 206, bark); px(g, 434, 79, 6, 206, bark);
  px(g, 24, 272, 175, 22, bark); px(g, 252, 272, 185, 22, bark);
  px(g, 205, 285, 43, 8, '#7b5444');
  px(g, 207, 286, 39, 2, gold);
  for (const [x, y, rw, rh] of [[191, 210, 70, 65], [102, 111, 264, 21], [289, 177, 93, 53]]) {
    px(g, x, y, rw, rh, '#513335');
    px(g, x + 2, y + 2, rw - 4, rh - 4, '#ac7970');
    px(g, x + 5, y + 4, rw - 10, rh - 8, '#825354');
    for (let row = 7; row < rh - 8; row += 5) for (let col = 8 + (row % 2) * 3; col < rw - 9; col += 6) {
      px(g, x + col, y + row, 2, 1, '#925f5d');
    }
    for (let i = 8; i < rw - 7; i += 6) {
      px(g, x + i, y + 3, 3, 1, '#d6ad7c'); px(g, x + i, y + rh - 4, 3, 1, '#d6ad7c');
    }
    if (rh >= 50) {
      const cx = x + Math.floor(rw / 2), cy = y + Math.floor(rh / 2);
      poly(g, [[cx, cy - 10], [cx + 13, cy], [cx, cy + 10], [cx - 13, cy]], '#936363');
      spiral(g, cx, cy, '#c58f76');
    }
  }
  const shelf = loadImage(shelfSrc);
  mb.wall(138, 86, 188, 36);
  for (const [spot, width, kind] of [[SEAL_ROOM_INDEX, 55, 'catalogo'], [SEAL_ROOM_TRACE, 69, 'tracado'], [SEAL_ROOM_CASE, 50, 'afericao']] as const) {
    mb.item(spot.x, spot.y - 9, deskArt(width, kind));
    mb.wall(spot.x - width / 2 + 4, spot.y - 17, width - 8, 9);
  }
  mb.item(YUKI_ROOM_DOOR.x, 111, measuringRoomDoorArt());
  mb.item(CHINOIKE_ROOM_DOOR.x, 111, plateAnnexDoorArt());
  for (const [x, y] of [[69, 237], [401, 258]]) {
    ovalpx(g, x, y, 22, 12, 'rgba(241,187,104,.1)');
    mb.item(x, y, archiveLamp());
    mb.wall(x - 4, y - 5, 8, 5);
  }
  return {
    id: SEAL_ROOM_MAP, name: SEAL_ROOM_NAME, region: 'Torre do Hokage · Arquivo Uzumaki',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 32, y: 91, w: 397, h: 199 },
    lights: [], interior: true, extra: [{ img: shelf, x: 138, y: 50, depth: 119 }],
    spots: [SEAL_ROOM_INDEX, SEAL_ROOM_TRACE, SEAL_ROOM_CASE, CHINOIKE_ROOM_DOOR, YUKI_ROOM_DOOR],
    exits: [{ rect: SEAL_ROOM_EXIT, to: 'torre', arrive: SEAL_ROOM_TOWER, label: 'Torre do Hokage' }],
  };
}
