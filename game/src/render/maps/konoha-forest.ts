import forestMapUrl from '../../assets/konoha-forest-map-sharp.png';
import { FUMA_POST_DOOR } from '../../data/fuma-post';
import { fumaTrailSign } from './fuma-post';
import { ABURAME_GARDEN_DOOR } from '../../data/aburame-garden';
import { insidePolygon } from '../../core/geometry';
import { onAkimichiBlockedTrail } from '../../data/akimichi-trail';
import {
  onWoodsBridge, onWoodsFloor, RANGER_SHELTER, SHELTER_WALL, TRACKING_GLADE, WOODS_BOUNDS, WOODS_BRIDGES,
  WOODS_EXIT, WOODS_FIELD_RETURN, WOODS_HERBS, WOODS_NAME, WOODS_SIZE, WOODS_TRAILS, WOODS_WATER,
} from '../../data/konoha-forest';
import { onYukiIce } from '../../data/yuki-gauge';
import { NARA_SHELTER, NARA_SHELTER_WALL } from '../../data/nara-grounds';
import { ctx, loadImage, makeRandom, offscreen, ovalpx, poly, px, type G } from '../gfx';
import { naraDoe, naraGroundsShelter } from './nara-grounds';
import { aburameTrailSign } from './aburame-garden';
import { MapBuilder, type GameMap } from './types';

const { w: WIDTH, h: HEIGHT } = WOODS_SIZE;

function herbArt(leaf: boolean) {
  const c = offscreen(24, 18), g = ctx(c);
  ovalpx(g, 12, 15, 9, 2, 'rgba(38,37,25,.6)');
  if (leaf) {
    for (const [x, y, side] of [[6, 9, -1], [11, 5, -1], [14, 4, 1], [16, 8, 1], [12, 10, -1]]) {
      poly(g, [[12, 15], [11, 13], [x, y + 1], [x + side, y + 1], [x + side, y - 1]], '#365a48');
      const lx = x + side * 2;
      ovalpx(g, lx, y, 4, 2, '#426954');
      ovalpx(g, lx, y - 1, 3, 2, '#819b78');
      px(g, lx - 1, y - 1, 3, 1, '#d4e3bd');
      px(g, lx + side, y - 2, 1, 1, '#e4edce');
    }
  } else {
    poly(g, [[3, 13], [7, 7], [16, 6], [22, 9], [20, 13], [13, 16]], '#42382b');
    poly(g, [[5, 12], [8, 8], [16, 7], [20, 9], [16, 12], [10, 14]], '#916843');
    poly(g, [[7, 11], [9, 8], [16, 8], [17, 9], [11, 11]], '#b0895a');
    px(g, 9, 9, 6, 1, '#dfbd85');
    px(g, 11, 12, 6, 1, '#c09b64');
    px(g, 7, 13, 4, 1, '#654c36');
  }
  return c;
}

function trackingSign() {
  const c = offscreen(22, 23), g = ctx(c);
  ovalpx(g, 12, 21, 7, 2, 'rgba(38,37,25,.52)');
  px(g, 9, 6, 4, 16, '#342c26');
  px(g, 10, 5, 2, 15, '#94704b');
  poly(g, [[1, 3], [6, 1], [20, 2], [21, 11], [18, 13], [2, 12]], '#42362b');
  poly(g, [[3, 4], [6, 3], [18, 4], [19, 10], [16, 11], [4, 10]], '#927451');
  px(g, 5, 4, 9, 1, '#bc9b6c');
  px(g, 6, 7, 10, 1, '#e1c593');
  px(g, 14, 6, 1, 3, '#e1c593');
  return c;
}

function forestLife() {
  const random = makeRandom(274);
  const glints = Array.from({ length: 46 }, () => ({ x: 371 + random() * 118, y: random() * HEIGHT, phase: random() * 6 }));
  return (g: G, t: number, calm: boolean) => {
    if (!calm) {
      for (const { x, y: start, phase } of glints) {
        const y = (start + t * (2.4 + phase * .7)) % HEIGHT;
        if (!insidePolygon(x, y, WOODS_WATER) || onWoodsBridge(x, y + 11) || onWoodsBridge(x, y - 11)) continue;
        if (Math.sin(t * 2.5 + phase) > .65) {
          px(g, x, y, 2, 1, 'rgba(169,221,219,.27)');
          px(g, x + 2, y + 1, 1, 1, 'rgba(130,187,188,.25)');
        }
      }
    }
    const hop = calm ? 0 : Math.max(0, Math.sin(t * 2.6)) * 3;
    const x = 331 + (calm ? 0 : Math.sin(t * .85) * 6), y = 196 - hop;
    ovalpx(g, x, 197, 6, 2, 'rgba(34,35,30,.38)');
    ovalpx(g, x, y, 5, 3, '#8d795b');
    px(g, x + 2, y - 5, 2, 4, '#a28a6b');
    px(g, x + 5, y - 4, 1, 3, '#b7a482');
    px(g, x + 3, y - 2, 2, 2, '#4b4236');
    px(g, x - 5, y - 1, 2, 2, '#d5c59b');
  };
}

export function buildKonohaForest(hasIceShelf: () => boolean = () => false, hasFallenLog: () => boolean = () => false): GameMap {
  const ground = offscreen(WIDTH, HEIGHT), g = ctx(ground), mb = new MapBuilder();
  px(g, 0, 0, WIDTH, HEIGHT, '#364d3f');
  poly(g, WOODS_WATER.map(point => [...point]), '#326d72');
  for (const trail of WOODS_TRAILS) poly(g, trail.map(point => [...point]), '#916c4d');
  for (const { x, y, w, h } of WOODS_BRIDGES) px(g, x, y, w, h, '#9b7551');

  const art = loadImage(forestMapUrl);
  const applyArt = () => g.drawImage(art, 0, 0, WIDTH, HEIGHT);
  if (art.complete && art.naturalWidth) applyArt();
  else art.addEventListener('load', applyArt, { once: true });

  for (const herb of WOODS_HERBS) mb.item(herb.x, herb.y + 1, herbArt(herb.id === 'bosque-orvalho'));
  const { x, y } = TRACKING_GLADE;
  mb.item(x, y - 9, trackingSign());
  mb.wall(x - 3, y - 13, 6, 5);
  mb.wall(SHELTER_WALL.x, SHELTER_WALL.y, SHELTER_WALL.w, SHELTER_WALL.h);
  mb.item(NARA_SHELTER.x, NARA_SHELTER.y, naraGroundsShelter());
  mb.item(346, 259, naraDoe());
  mb.wall(NARA_SHELTER_WALL.x, NARA_SHELTER_WALL.y, NARA_SHELTER_WALL.w, NARA_SHELTER_WALL.h);
  mb.item(FUMA_POST_DOOR.x + 10, FUMA_POST_DOOR.y - 4, fumaTrailSign());
  mb.item(ABURAME_GARDEN_DOOR.x + 3, ABURAME_GARDEN_DOOR.y - 9, aburameTrailSign());

  return {
    id: 'bosque', name: WOODS_NAME, region: 'Konohagakure · Arredores da vila',
    w: WIDTH, h: HEIGHT, ground, things: mb.things, walls: mb.walls, bounds: WOODS_BOUNDS,
    walkable: (x, y) => (onWoodsFloor(x, y) || (onYukiIce(x, y) && hasIceShelf()))
      && !(onAkimichiBlockedTrail(x, y) && hasFallenLog()),
    spots: [TRACKING_GLADE, RANGER_SHELTER, ABURAME_GARDEN_DOOR, FUMA_POST_DOOR],
    lights: [{ x: 30, y: 197, r: 21 }, { x: RANGER_SHELTER.x, y: 137, r: 24 }],
    exits: [{ rect: WOODS_EXIT, to: 'campo', arrive: WOODS_FIELD_RETURN, label: 'Campo de Treino' }],
    ambient: forestLife(),
  };
}
