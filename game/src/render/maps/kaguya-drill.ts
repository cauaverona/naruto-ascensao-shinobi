import {
  KAGUYA_DRILL_EXIT, KAGUYA_DRILL_HOSPITAL, KAGUYA_DRILL_MAP, KAGUYA_DRILL_NAME, KAGUYA_DRILL_RACK, KAGUYA_DRILL_REST,
} from '../../data/kaguya-drill';
import { MapBuilder, type GameMap } from './types';
import type { Dir } from '../sprites';
import { ctx, makeRandom, offscreen, ovalpx, poly, px, type G } from '../gfx';

export const RESCUE_RACK_DEPTH = 5;

function rescueEquipmentArt() {
  const c = offscreen(26, 23), g = ctx(c);
  ovalpx(g, 13, 21, 12, 2, '#5f5036');
  poly(g, [[2, 8], [6, 4], [19, 4], [23, 8], [23, 18], [19, 20], [3, 20]], '#59432f');
  px(g, 4, 8, 17, 9, '#9a794c');
  px(g, 6, 8, 15, 2, '#b5975f');
  for (const x of [5, 11, 18]) px(g, x, 10, 1, 7, '#705435');
  ovalpx(g, 14, 5, 6, 4, '#7b6340');
  ovalpx(g, 14, 5, 5, 3, '#c0a575');
  ovalpx(g, 14, 5, 3, 1, '#8c744e');
  px(g, 18, 6, 2, 9, '#b4935c');
  return c;
}

function rescueRackArt(loaded: boolean) {
  const art = offscreen(46, 29), g = ctx(art), rand = makeRandom(1827);
  ovalpx(g, 22, 25, 20, 3, '#4e4932');
  for (const pole of [5, 34]) {
    px(g, pole, 9, 5, 17, '#44382b');
    px(g, pole + 1, 11, 2, 13, '#9a7149');
    px(g, pole + 1, 23, 3, 1, '#bc8d58');
  }
  poly(g, [[2, 12], [8, 6], [39, 6], [44, 12], [44, 16], [2, 16]], '#503d2e');
  poly(g, [[4, 12], [9, 7], [38, 7], [42, 12], [42, 14], [4, 14]], '#a67c52');
  for (let i = 0; i < 27; i++) {
    const x = 7 + Math.floor(rand() * 32), y = 9 + Math.floor(rand() * 5);
    px(g, x, y, i % 3 + 1, 1, ['#c29a64', '#876544', '#b08a58'][i % 3]);
  }
  if (loaded) {
    px(g, 13, 6, 23, 5, '#4d5d44');
    px(g, 12, 5, 23, 4, '#798663');
    px(g, 14, 6, 18, 1, '#a8aa75');
    px(g, 16, 4, 2, 7, '#bea778');
    px(g, 29, 4, 2, 7, '#bea778');
    px(g, 5, 9, 5, 2, '#cac18b');
    px(g, 37, 9, 4, 2, '#cac18b');
  } else {
    px(g, 16, 8, 14, 2, '#d4b77a');
    px(g, 18, 7, 11, 1, '#b96043');
  }
  return art;
}

const loadedRack = rescueRackArt(true);

export function drawLoadedRescueRack(g: G, x: number, y: number) {
  g.drawImage(loadedRack, x - loadedRack.width / 2, y - loadedRack.height);
}

export function rescueRoomDoorArt() {
  const art = offscreen(33, 37), g = ctx(art);
  px(g, 1, 3, 31, 34, '#4a4239');
  px(g, 3, 4, 27, 32, '#947557');
  px(g, 5, 6, 23, 27, '#674f44');
  px(g, 7, 7, 19, 25, '#9a6656');
  for (const x of [8, 14, 20]) px(g, x, 8, 1, 23, '#b5816e');
  px(g, 7, 9, 19, 2, '#ca9d7a');
  px(g, 9, 12, 14, 9, '#d8c19b');
  px(g, 10, 13, 12, 7, '#eadbc2');
  px(g, 13, 15, 6, 3, '#647f72');
  px(g, 14, 14, 4, 1, '#9db49c');
  px(g, 20, 26, 4, 2, '#e0bd87');
  px(g, 3, 34, 27, 2, '#c3a27e');
  return art;
}

function wallStore() {
  const art = offscreen(104, 49), g = ctx(art);
  px(g, 0, 1, 104, 45, '#554d3f');
  px(g, 3, 3, 98, 41, '#896b50');
  px(g, 7, 5, 90, 14, '#6a6351');
  px(g, 7, 23, 90, 15, '#616552');
  for (const x of [9, 30, 51, 72]) {
    px(g, x, 9, 18, 8, '#aeae91');
    px(g, x, 8, 18, 2, '#ded4b2');
    px(g, x + 1, 12, 16, 1, '#c1c0a3');
    px(g, x + 2, 27, 15, 9, '#889e8c');
    px(g, x + 2, 28, 15, 1, '#b3c3a1');
    px(g, x + 8, 29, 3, 6, '#cbba91');
  }
  for (const y of [18, 36, 43]) {
    px(g, 3, y, 98, 3, '#ab8a63');
    px(g, 4, y, 96, 1, '#c5a881');
  }
  for (const x of [4, 94]) px(g, x, 45, 6, 4, '#5a4b3d');
  return art;
}

export function buildRescueRoom(): GameMap {
  const w = 366, h = 266;
  const ground = offscreen(w, h), g = ctx(ground), mb = new MapBuilder(), rand = makeRandom(1873);
  px(g, 0, 0, w, h, '#303d3d');
  px(g, 18, 17, 330, 236, '#52695d');
  px(g, 23, 22, 320, 226, '#dbcdb0');
  for (let y = 67; y < 245; y += 11) for (let x = 24; x < 342; x += 16) {
    const tones = ['#d7cdb2', '#d0c9af', '#e0d4ba', '#cbc6ae'];
    px(g, x, y, 15, 10, tones[Math.floor(rand() * 4)]);
    px(g, x, y, 15, 1, '#e4d9bc');
    if (rand() > .71) px(g, x + 6, y + 4, 3, 1, '#c8bda4');
  }
  px(g, 24, 23, 318, 34, '#e4d3b3');
  px(g, 24, 56, 318, 12, '#6c8575');
  px(g, 24, 56, 318, 2, '#b4bd9c');
  px(g, 24, 66, 318, 2, '#66594c');
  for (const x of [24, 172, 339]) {
    px(g, x, 22, 4, 45, '#8b7155'); px(g, x + 1, 24, 1, 38, '#b5956d');
  }
  for (const x of [50, 247]) {
    px(g, x, 29, 68, 24, '#655749');
    px(g, x + 3, 31, 62, 20, '#91ae9e');
    poly(g, [[x + 3, 31], [x + 28, 31], [x + 14, 49], [x + 3, 49]], '#b8c9a8');
    px(g, x + 33, 30, 2, 23, '#92775b');
    px(g, x + 1, 40, 66, 2, '#92775b');
    px(g, x - 2, 52, 72, 2, '#b59770');
  }

  px(g, 64, 152, 238, 42, '#748679');
  px(g, 67, 154, 232, 38, '#a8b599');
  px(g, 67, 154, 232, 1, '#c7c5a0');
  for (let x = 73; x <= 292; x += 8) {
    px(g, x, 158, 4, 1, '#7f917f');
    px(g, x, 187, 4, 1, '#7f917f');
    px(g, x + 2, 169 + Math.floor(rand() * 9), 3, 1, '#9da98c');
  }
  for (const x of [KAGUYA_DRILL_RACK.x, KAGUYA_DRILL_REST.x]) {
    px(g, x - 21, 175, 42, 3, '#ced0aa');
    for (const dx of [-19, -9, 1, 11]) px(g, x + dx, 176, 7, 1, '#657e71');
  }
  px(g, 178, 195, 10, 46, '#8d9e84');
  for (const y of [201, 212, 223, 234]) px(g, 181, y, 4, 3, '#d2ccaa');

  mb.item(183, 110, wallStore());
  mb.wall(134, 76, 98, 32);
  mb.item(54, 100, rescueEquipmentArt());
  mb.wall(44, 88, 20, 10);
  mb.item(308, 100, rescueEquipmentArt());
  mb.wall(298, 88, 20, 10);
  for (const station of [KAGUYA_DRILL_RACK, KAGUYA_DRILL_REST]) {
    mb.item(station.x, station.y - RESCUE_RACK_DEPTH, rescueRackArt(false));
    mb.wall(station.x - 20, station.y - 20, 40, 10);
  }
  px(g, 22, 245, 138, 13, '#5e7568');
  px(g, 206, 245, 138, 13, '#5e7568');
  px(g, 160, 248, 46, 2, '#bb9c75');
  return {
    id: KAGUYA_DRILL_MAP, name: KAGUYA_DRILL_NAME, region: 'Hospital de Konoha · Ala de treinamento',
    w, h, ground, things: mb.things, walls: mb.walls, bounds: { x: 30, y: 71, w: 306, h: 182 },
    spots: [KAGUYA_DRILL_RACK, KAGUYA_DRILL_REST],
    exits: [{ rect: KAGUYA_DRILL_EXIT, to: 'hospital', arrive: KAGUYA_DRILL_HOSPITAL, label: 'Hospital de Konoha' }],
    lights: [], interior: true,
  };
}

export function drawRescueCarry(g: G, x: number, y: number, dir: Dir) {
  const side = dir === 'left' ? -10 : dir === 'right' ? 10 : 0;
  const foot = y - (dir === 'up' ? 29 : 17);
  px(g, x + side - 13, foot, 26, 2, '#4b3b31');
  px(g, x + side - 11, foot + 1, 22, 6, '#4e5e46');
  px(g, x + side - 10, foot + 1, 20, 3, '#849170');
  px(g, x + side - 12, foot + 6, 24, 2, '#694e3d');
  for (const wrap of [-6, 5]) {
    px(g, x + side + wrap, foot, 2, 7, '#bd9c67');
    px(g, x + side + wrap, foot + 1, 1, 3, '#edd09b');
  }
}
