import { HOKAGE_AUDIENCE, TOWER_DESK, TOWER_EXIT, TOWER_GUARD, TOWER_RECEPTION, TOWER_STREET_ARRIVAL } from '../../data/hokage-tower';
import { KURAMA_ROOM_DOOR } from '../../data/kurama-room';
import { echoRoomDoorArt } from './kurama-room';
import { SEAL_ROOM_DOOR } from '../../data/uzumaki-room';
import { SARUTOBI_POST_DOOR } from '../../data/sarutobi-post';
import { sarutobiPostDoorArt } from './sarutobi-post';
import { sealRoomDoorArt } from './uzumaki-room';
import { ctx, makeRandom, offscreen, ovalpx, poly, px, tiles, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

const W = 400, H = 264;
const ink = '#57362c', cedar = '#895741', timber = '#b77950', gold = '#e6b46c';
const roofLight = '#d7704c';

function lattice(g: G, x: number, y: number, w: number, h: number) {
  px(g, x - 1, y + 1, w + 2, h + 2, cedar);
  px(g, x, y, w, h, ink);
  px(g, x + 2, y + 2, w - 4, h - 4, '#8fb9b2');
  poly(g, [[x + 2, y + 2], [x + w - 3, y + 2], [x + 2, y + h - 3]], '#c3d6b0');
  px(g, x + Math.floor(w / 2), y + 1, 1, h - 2, cedar);
  px(g, x + 1, y + Math.floor(h / 2), w - 2, 1, cedar);
  px(g, x - 1, y + h, w + 2, 1, gold);
}

function firePlaque(g: G, x: number, y: number, color: string, scale = 1) {
  const motif = [
    '....#.....', '....#..#..', '.#..#..#..', '.#..#.#...', '..#.#.....', '....#.....', '...#.#....', '..#...#...', '.#.....#..', '#.......##',
  ];
  motif.forEach((row, j) => [...row].forEach((dot, i) => {
    if (dot === '#') px(g, x + i * scale, y + j * scale, scale, scale, color);
  }));
}

function furniture(w: number, tall: boolean) {
  const h = tall ? 25 : 19;
  const c = offscreen(w, h), g = ctx(c);
  px(g, 2, 10, w - 4, h - 9, ink);
  px(g, 4, 11, w - 8, h - 12, cedar);
  for (let x = 8; x < w - 8; x += 16) {
    px(g, x, 13, 13, h - 15, ink); px(g, x + 1, 14, 11, h - 17, timber);
    if (tall) px(g, x + 5, 16, 3, 2, gold);
  }
  poly(g, [[0, 6], [5, 1], [w - 5, 1], [w, 6], [w, 10], [0, 10]], ink);
  px(g, 5, 2, w - 10, 5, timber); px(g, 2, 7, w - 4, 1, gold);
  px(g, 9, 3, 12, 3, '#f4ddab'); px(g, 11, 4, 7, 1, '#a98a67');
  px(g, w - 20, 3, 9, 3, '#517262'); px(g, w - 21, 3, 2, 3, '#d2b38a');
  return c;
}

function shelves() {
  const c = offscreen(51, 42), g = ctx(c), r = makeRandom(42);
  px(g, 0, 0, 51, 41, ink); px(g, 2, 2, 47, 37, cedar); px(g, 2, 2, 47, 2, gold);
  for (const y of [6, 17, 28]) {
    px(g, 4, y, 43, 8, '#6a4639');
    for (let x = 5; x < 46; x += 4) {
      const colors = ['#b78b60', '#718569', '#ad584f', '#c1a579'];
      const rise = 3 + Math.floor(r() * 5);
      px(g, x, y + 8 - rise, 3, rise, colors[Math.floor(r() * colors.length)]);
      px(g, x + 1, y + 6, 1, 1, '#e2c082');
    }
    px(g, 3, y + 8, 45, 2, timber);
  }
  return c;
}

function runner(g: G, x: number, y: number, w: number, h: number) {
  px(g, x, y, w, h, '#693b37');
  px(g, x + 2, y + 2, w - 4, h - 4, '#ad7251');
  px(g, x + 5, y + 5, w - 10, h - 10, '#96524a');
  for (let j = y + 8; j < y + h - 7; j += 6) {
    for (let k = x + 8 + (j % 12 < 6 ? 2 : 0); k < x + w - 8; k += 4) px(g, k, j, 2, 1, '#a66152');
  }
  for (const side of [x + 3, x + w - 5]) {
    for (let j = y + 7; j < y + h - 5; j += 8) px(g, side, j, 2, 3, '#e0a664');
  }
}

export function buildHokageTower(): GameMap {
  const ground = offscreen(W, H), gd = ctx(ground), mb = new MapBuilder(), t = tiles(), rand = makeRandom(671);
  px(gd, 0, 0, W, H, '#352b2b');
  gd.save();
  gd.beginPath(); gd.rect(18, 17, W - 36, H - 18); gd.clip();
  for (let y = 48; y < H; y += 16) for (let x = 16; x < W - 16; x += 16) gd.drawImage(t.wood[Math.floor(rand() * 8)], x, y);
  gd.restore();

  px(gd, 18, 12, W - 36, 58, ink);
  px(gd, 23, 19, W - 46, 37, '#d3b88f');
  px(gd, 23, 56, W - 46, 11, cedar);
  px(gd, 23, 56, W - 46, 2, gold);
  px(gd, 18, 70, W - 36, 6, '#684638');
  for (const x of [30, 82, 143, 254, 315, 365]) {
    px(gd, x, 18, 5, 51, '#927254'); px(gd, x + 1, 18, 2, 48, timber);
  }
  for (const x of [93, 267]) lattice(gd, x, 27, 40, 22);
  // Painel central do gabinete e faixa de passagem para o salão.
  px(gd, 170, 22, 60, 43, ink);
  px(gd, 173, 25, 54, 36, '#a24b42');
  px(gd, 176, 27, 48, 31, '#bb6250');
  ovalpx(gd, 200, 42, 18, 13, '#f0c885');
  firePlaque(gd, 190, 32, '#863b34', 2);
  runner(gd, 171, 135, 58, 119);

  for (const x of [18, W - 24]) {
    px(gd, x, 72, 6, 175, '#694939'); px(gd, x + 1, 74, 3, 170, '#a47554');
  }
  for (const [x, w] of [[24, 126], [250, 126]]) {
    px(gd, x, 119, w, 10, ink);
    px(gd, x + 2, 119, w - 4, 4, timber); px(gd, x + 2, 119, w - 4, 1, gold);
    for (const pillar of [x + 14, x + w - 18]) {
      px(gd, pillar, 115, 5, 18, ink); px(gd, pillar + 1, 116, 2, 15, roofLight);
    }
    mb.wall(x, 119, w, 10);
  }

  for (const x of [54, 345]) {
    mb.item(x, 103, shelves()); mb.wall(x - 25, 73, 50, 30);
    mb.item(x, 208, furniture(46, true)); mb.wall(x - 23, 189, 46, 17);
  }
  // O gabinete tem um piso e iluminação próprios, com espaço livre em volta da mesa.
  px(gd, 153, 78, 94, 62, '#623b34');
  px(gd, 155, 80, 90, 58, '#bd8c60');
  px(gd, 158, 83, 84, 52, '#794843');
  px(gd, 163, 84, 74, 50, '#8a5349');
  for (const x of [160, 239]) for (let y = 88; y < 132; y += 5) px(gd, x, y, 2, 2, '#dba66f');
  for (const x of [47, 344]) {
    px(gd, x + 2, 25, 7, 24, '#7d513e');
    px(gd, x, 30, 11, 12, '#673d32');
    px(gd, x + 2, 31, 7, 10, '#d28555');
    px(gd, x + 3, 32, 5, 8, '#f3c788');
    px(gd, x + 5, 33, 1, 6, '#fff0b7');
  }
  const cabinet = furniture(78, true), officeDesk = ctx(cabinet);
  px(officeDesk, 22, 4, 12, 2, '#677b76');
  px(officeDesk, 24, 2, 8, 2, '#e5bf85');
  px(officeDesk, 43, 3, 4, 3, ink); px(officeDesk, 45, 2, 1, 2, '#d8a97b');
  mb.item(200, 125, cabinet);
  mb.wall(161, 102, 78, 22);
  for (const desk of [TOWER_RECEPTION, TOWER_DESK]) {
    mb.item(desk.x, 184, furniture(56, false)); mb.wall(desk.x - 28, 166, 56, 17);
  }
  mb.wall(TOWER_GUARD.x - 4, TOWER_GUARD.y - 2, 8, 5);
  mb.item(KURAMA_ROOM_DOOR.x - 5, KURAMA_ROOM_DOOR.y + 4, echoRoomDoorArt(), KURAMA_ROOM_DOOR.y - 10);
  const archiveDoor = sealRoomDoorArt();
  mb.item(SEAL_ROOM_DOOR.x - 5, SEAL_ROOM_DOOR.y + 6, archiveDoor, SEAL_ROOM_DOOR.y - 11);
  mb.item(SARUTOBI_POST_DOOR.x + 5, SARUTOBI_POST_DOOR.y + 4, sarutobiPostDoorArt(), SARUTOBI_POST_DOOR.y - 10);
  px(gd, 23, 247, 151, 17, '#654939'); px(gd, 226, 247, 151, 17, '#654939');
  px(gd, 175, 253, 50, 11, ink); px(gd, 178, 253, 44, 3, gold);
  return {
    id: 'torre', name: 'Torre do Hokage', region: 'Administração de Konohagakure',
    w: W, h: H, ground, things: mb.things, walls: mb.walls,
    bounds: { x: 26, y: 79, w: W - 52, h: 174 }, lights: [], interior: true,
    spots: [TOWER_RECEPTION, TOWER_DESK, HOKAGE_AUDIENCE, TOWER_GUARD, SEAL_ROOM_DOOR, SARUTOBI_POST_DOOR, KURAMA_ROOM_DOOR],
    exits: [{ rect: TOWER_EXIT, to: 'rua', arrive: TOWER_STREET_ARRIVAL, label: 'Rua da Academia' }],
  };
}
