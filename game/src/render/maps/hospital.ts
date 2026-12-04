import { HOSPITAL_DESK, HOSPITAL_EXIT, HOSPITAL_PATIENT, HOSPITAL_STREET_ARRIVAL, HOSPITAL_TABLE } from '../../data/hospital';
import { KAGUYA_DRILL_DOOR } from '../../data/kaguya-drill';
import { rescueRoomDoorArt } from './kaguya-drill';
import { SENJU_ANNEX_DOOR } from '../../data/senju-annex';
import { senjuAnnexDoorArt } from './senju-annex';
import { ctx, makeRandom, offscreen, poly, px, type G } from '../gfx';
import { MapBuilder, type GameMap } from './types';

const W = 400, H = 266;
const outline = '#4c4940', cedar = '#816657', sand = '#ecd6ad';
const sage = '#647e70', pale = '#a5bc99', cloth = '#e6e8cf';

function bench() {
  const c = offscreen(55, 15), g = ctx(c);
  px(g, 2, 2, 51, 6, outline); px(g, 4, 3, 47, 4, '#9f8769');
  px(g, 7, 3, 41, 2, '#aeb598');
  px(g, 1, 8, 53, 4, cedar); px(g, 3, 8, 49, 1, '#d0b28b');
  px(g, 4, 11, 4, 4, outline); px(g, 47, 11, 4, 4, outline);
  return c;
}

function medicalMark(g: G, x: number, y: number) {
  px(g, x - 10, y - 10, 20, 20, '#d6bf92');
  px(g, x - 8, y - 8, 16, 16, '#f1e5c5');
  px(g, x - 2, y - 6, 4, 12, '#a45348');
  px(g, x - 6, y - 2, 12, 4, '#a45348');
  px(g, x - 1, y - 5, 2, 3, '#cb7560');
}

function window(g: G, x: number) {
  px(g, x, 26, 49, 27, outline);
  px(g, x + 2, 28, 45, 22, '#719e9b');
  poly(g, [[x + 2, 28], [x + 33, 28], [x + 12, 50], [x + 2, 50]], '#b4ccab');
  px(g, x + 23, 27, 2, 24, cedar);
  px(g, x + 2, 38, 45, 2, cedar);
  px(g, x - 2, 50, 53, 3, cedar);
  px(g, x - 2, 50, 53, 1, '#d1a87b');
}

function bed() {
  const c = offscreen(34, 40), g = ctx(c);
  px(g, 1, 3, 32, 35, outline);
  px(g, 3, 4, 28, 32, cedar);
  px(g, 5, 7, 24, 26, '#cbc5a7');
  px(g, 6, 8, 22, 8, '#f3eacf');
  px(g, 6, 17, 22, 16, '#769583');
  px(g, 6, 17, 22, 3, cloth);
  px(g, 7, 29, 20, 2, '#8eaa8c'); px(g, 10, 21, 1, 7, '#8aab92');
  px(g, 24, 22, 2, 8, '#608072');
  px(g, 1, 35, 32, 3, outline); px(g, 2, 35, 30, 1, '#a48664');
  px(g, 3, 38, 3, 2, outline); px(g, 28, 38, 3, 2, outline);
  return c;
}

function curtain() {
  const c = offscreen(31, 43), g = ctx(c);
  px(g, 1, 1, 27, 2, outline); px(g, 1, 2, 26, 1, '#8a8f79');
  px(g, 3, 3, 24, 32, '#8c9c85');
  for (let i = 0; i < 6; i++) {
    px(g, 4 + i * 4, 4, 2, 30, i % 2 === 0 ? '#c4c9ae' : '#d3d8ba');
  }
  px(g, 1, 3, 2, 38, outline); px(g, 27, 3, 2, 38, outline);
  return c;
}

function cabinet() {
  const c = offscreen(50, 37), g = ctx(c);
  px(g, 0, 0, 50, 35, outline); px(g, 2, 1, 46, 32, cedar);
  for (const y of [4, 17]) {
    px(g, 4, y, 42, 11, '#57584b');
    for (let i = 0; i < 5; i++) {
      const x = 6 + i * 8, green = i % 2 === 0;
      px(g, x, y + 3, 5, 7, green ? '#91a797' : '#c0a076');
      px(g, x + 1, y + 3, 3, 1, green ? '#c5d6bc' : '#e5c498');
      px(g, x, y + 2, 5, 2, green ? '#687e70' : '#866450');
    }
    px(g, 3, y + 10, 44, 3, '#a18469');
    px(g, 3, y + 10, 44, 1, '#caab83');
  }
  return c;
}

function counter(w: number, exercise: boolean) {
  const c = offscreen(w, 22), g = ctx(c);
  px(g, 1, 8, w - 2, 13, outline);
  px(g, 3, 9, w - 6, 10, cedar);
  px(g, 5, 11, w - 10, 6, exercise ? '#8a775e' : '#688477');
  px(g, 0, 3, w, 7, outline); px(g, 2, 2, w - 4, 6, '#ab8d6d');
  px(g, 3, 2, w - 6, 1, '#cfb38b');
  if (exercise) {
    px(g, 10, 3, 15, 4, '#b6c8ab');
    px(g, 12, 4, 11, 1, '#728a76');
    px(g, w - 21, 3, 8, 4, cloth); px(g, w - 19, 4, 3, 1, '#a0977f');
  } else {
    px(g, 9, 3, 12, 4, sand); px(g, 10, 4, 7, 1, '#8f7762');
    px(g, w - 16, 3, 8, 3, '#dddec9');
  }
  return c;
}

export function buildHospital(): GameMap {
  const ground = offscreen(W, H), g = ctx(ground), mb = new MapBuilder(), rand = makeRandom(9573);
  px(g, 0, 0, W, H, '#303c3c');
  px(g, 18, 17, W - 36, 235, '#456057');
  px(g, 23, 20, W - 46, 226, '#d5cdb0');
  for (let y = 69; y < 245; y += 11) {
    for (let x = 24; x < W - 24; x += 16) {
      const colors = ['#cdc8af', '#d8d0b7', '#ded7bf', '#c4c5ad'];
      px(g, x, y, 15, 10, colors[Math.floor(rand() * colors.length)]);
      px(g, x, y, 15, 1, '#e1d9bc');
      if (rand() > 0.78) px(g, x + 8, y + 5, 3, 1, '#b9b49f');
    }
  }
  px(g, 24, 22, W - 48, 46, sand); px(g, 24, 56, W - 48, 13, sage);
  px(g, 24, 56, W - 48, 2, pale); px(g, 24, 67, W - 48, 2, outline);
  for (const x of [34, 110, 190, 265, 358]) {
    px(g, x, 20, 4, 48, cedar); px(g, x, 20, 1, 45, '#c6a585');
  }
  for (const x of [58, 126, 224, 293]) window(g, x);
  medicalMark(g, 199, 44);
  for (const x of [24, 372]) {
    px(g, x, 69, 5, 175, '#839384'); px(g, x + 1, 70, 2, 171, '#b2b9a2');
  }

  px(g, 172, 72, 56, 174, '#758b78');
  px(g, 175, 72, 50, 174, pale);
  px(g, 179, 72, 42, 174, '#91a78c');
  for (let y = 74; y < 241; y += 9) {
    px(g, 176, y, 2, 4, '#d5d3a9'); px(g, 222, y, 2, 4, '#d5d3a9');
  }
  for (const [x, width] of [[35, 126], [246, 116]]) {
    px(g, x, 72, width, 62, 'rgba(84,113,101,.17)');
    px(g, x, 73, width, 1, '#8fa396');
    px(g, x, 132, width, 1, '#8fa396');
  }

  for (const x of [62, 148]) {
    mb.item(x, 115, bed()); mb.wall(x - 16, 77, 32, 37);
  }
  mb.item(89, 113, curtain(), 84); mb.wall(76, 76, 26, 4);
  for (const x of [273, 331]) {
    mb.item(x, 114, cabinet()); mb.wall(x - 24, 80, 48, 33);
  }
  mb.item(HOSPITAL_DESK.x, 174, counter(69, false)); mb.wall(HOSPITAL_DESK.x - 33, 154, 66, 19);
  mb.item(HOSPITAL_TABLE.x, 142, counter(67, true)); mb.wall(HOSPITAL_TABLE.x - 33, 122, 66, 19);
  mb.item(KAGUYA_DRILL_DOOR.x - 4, KAGUYA_DRILL_DOOR.y + 2, rescueRoomDoorArt(), KAGUYA_DRILL_DOOR.y - 10);
  mb.item(SENJU_ANNEX_DOOR.x + 4, SENJU_ANNEX_DOOR.y + 2, senjuAnnexDoorArt(), SENJU_ANNEX_DOOR.y - 10);
  for (const x of [61, 337]) {
    mb.item(x, 226, bench());
    mb.wall(x - 25, 216, 50, 10);
  }
  px(g, 24, 245, 149, 21, '#59796a'); px(g, 227, 245, 149, 21, '#59796a');
  px(g, 175, 250, 50, 14, outline); px(g, 177, 251, 46, 3, '#d8c49d');

  return {
    id: 'hospital', name: 'Hospital de Konoha', region: 'Ala de atendimento · Konohagakure',
    w: W, h: H, ground, things: mb.things, walls: mb.walls,
    bounds: { x: 30, y: 74, w: 340, h: 180 }, lights: [], interior: true,
    spots: [HOSPITAL_DESK, HOSPITAL_PATIENT, HOSPITAL_TABLE, KAGUYA_DRILL_DOOR, SENJU_ANNEX_DOOR],
    exits: [{ rect: HOSPITAL_EXIT, to: 'rua', arrive: HOSPITAL_STREET_ARRIVAL, label: 'Rua da Academia' }],
  };
}
