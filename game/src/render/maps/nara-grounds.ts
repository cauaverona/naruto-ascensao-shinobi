import { NARA_TRAILS, type NaraTrail } from '../../data/nara-grounds';
import { ctx, makeRandom, offscreen, ovalpx, poly, px, type G } from '../gfx';

export function naraGroundsShelter() {
  const image = offscreen(48, 39), g = ctx(image), random = makeRandom(986);
  ovalpx(g, 24, 34, 22, 4, 'rgba(41,42,29,.58)');
  poly(g, [[4, 33], [9, 25], [39, 25], [45, 32], [40, 36], [8, 36]], '#554a36');
  poly(g, [[7, 32], [12, 26], [37, 26], [42, 32], [37, 34], [10, 34]], '#968365');
  for (let x = 11; x < 38; x += 7) {
    px(g, x, 28, 1, 5, '#695741');
    px(g, x + 1, 28, 4, 1, '#b79d74');
  }
  px(g, 10, 14, 4, 17, '#4a3329');
  px(g, 11, 14, 2, 17, '#a6815b');
  px(g, 34, 14, 4, 17, '#4a3329');
  px(g, 34, 15, 2, 16, '#9a744d');
  px(g, 14, 15, 20, 9, '#58432d');
  px(g, 15, 18, 17, 4, '#a57c4e');
  px(g, 24, 17, 1, 5, '#6c4e38');
  poly(g, [[1, 18], [5, 13], [14, 7], [20, 2], [31, 2], [37, 8], [45, 15], [47, 18], [42, 21], [4, 21]], '#403d2e');
  poly(g, [[3, 17], [11, 10], [21, 3], [30, 3], [43, 14], [45, 17], [40, 19], [6, 19]], '#65734a');
  for (const [x, y, length] of [[14, 8, 24], [9, 13, 31], [5, 17, 38]]) {
    px(g, x, y, length, 1, '#9c975d');
    px(g, x + 1, y + 1, length - 2, 1, '#4d573a');
  }
  for (let i = 0; i < 49; i++) {
    const y = 5 + Math.floor(random() * 13);
    const inset = Math.floor((19 - y) * .95);
    const x = 5 + inset + Math.floor(random() * (37 - inset * 2));
    px(g, x, y, i % 5 ? 1 : 2, 1, i % 3 ? '#747d4e' : '#a19b64');
  }
  for (const [x, y, length] of [[19, 5, 11], [14, 9, 10], [22, 12, 12], [10, 15, 9], [29, 16, 10]]) {
    px(g, x, y, length, 1, '#4d5a3a');
    px(g, x + 1, y + 1, length - 2, 1, '#91915a');
  }
  px(g, 18, 18, 12, 8, '#544337');
  px(g, 19, 19, 10, 6, '#b9986b');
  px(g, 23, 21, 2, 3, '#635242');
  px(g, 21, 20, 1, 2, '#635242');
  px(g, 26, 20, 1, 2, '#635242');
  px(g, 15, 25, 16, 2, '#ba8d5d');
  px(g, 15, 27, 16, 1, '#705338');
  px(g, 35, 24, 6, 5, '#574237');
  px(g, 35, 24, 6, 1, '#a6815b');
  px(g, 36, 25, 3, 3, '#8a694e');
  return image;
}

export function naraDoe() {
  const image = offscreen(23, 18), g = ctx(image);
  ovalpx(g, 12, 16, 10, 2, 'rgba(42,43,27,.5)');
  for (const [x, height] of [[5, 6], [8, 5], [15, 6], [18, 5]]) {
    px(g, x, 10, 1, height, '#70543b');
    px(g, x, 10 + height - 1, 2, 1, '#493b32');
  }
  poly(g, [[2, 8], [4, 6], [14, 7], [17, 5], [17, 10], [14, 12], [5, 12], [2, 10]], '#865f3d');
  poly(g, [[4, 7], [12, 7], [15, 8], [12, 10], [6, 10]], '#bd9160');
  poly(g, [[14, 9], [15, 5], [16, 2], [18, 3], [19, 6], [18, 9]], '#a8794e');
  px(g, 16, 1, 2, 2, '#956740');
  px(g, 18, 1, 2, 1, '#9f704a');
  px(g, 18, 3, 3, 3, '#b3875a');
  px(g, 20, 5, 2, 1, '#5e4939');
  px(g, 18, 3, 1, 1, '#352f2a');
  px(g, 5, 7, 2, 1, '#e1bd82');
  px(g, 9, 8, 2, 1, '#e1bd82');
  return image;
}

export function drawNaraTrailMarker(g: G, route: NaraTrail, marked = false) {
  const { x, y } = NARA_TRAILS[route];
  ovalpx(g, x, y, 6, 2, 'rgba(44,40,26,.57)');
  px(g, x - 1, y - 19, 3, 19, '#513e32');
  px(g, x - 1, y - 18, 1, 17, '#aa8a5c');
  px(g, x - 2, y - 19, 5, 2, '#c5a16f');
  const cloth = marked ? '#67977b' : route === 'norte' ? '#c9b577' : '#a99965';
  poly(g, [[x, y - 15], [x + 7, y - 14], [x + 10, y - 11], [x + 6, y - 10], [x, y - 12]], cloth);
  px(g, x + 2, y - 14, 4, 1, marked ? '#b9d5ac' : '#ded2a1');
  if (marked) {
    px(g, x, y - 14, 2, 4, '#d6c59d');
    px(g, x + 1, y - 10, 2, 3, '#bdb286');
  }
}
