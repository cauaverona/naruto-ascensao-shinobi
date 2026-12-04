import { KURAMA_SOURCES } from '../data/kurama-echo';
import { ovalpx, px, type G } from './gfx';

export function drawKuramaEcho(g: G, id: string, x: number, y: number, time: number) {
  const source = KURAMA_SOURCES.find(candidate => candidate.id === id);
  ovalpx(g, x, y, 10, 3, '#434334');
  px(g, x - 2, y - 19, 4, 19, '#634d40');
  px(g, x - 1, y - 18, 1, 16, '#aa8967');
  px(g, x - 8, y - 18, 16, 9, '#473d48');
  px(g, x - 7, y - 17, 14, 7, '#9a7e9b');

  if (!source) {
    px(g, x - 4, y - 16, 8, 5, '#d9bdcf');
    px(g, x - 2, y - 15, 4, 3, '#6d547a');
    const shift = Math.floor(time * 5) % 7;
    px(g, x - 2 - shift, y - 23 - shift, 2, 1, '#b9afc3');
    px(g, x + 3 + shift, y - 23 - shift, 2, 1, '#b9afc3');
    return;
  }

  if (source.seal === 'folha') {
    px(g, x - 3, y - 15, 5, 3, '#f0d7b2');
    px(g, x, y - 16, 4, 2, '#f0d7b2');
    px(g, x - 4, y - 12, 2, 1, '#f0d7b2');
  } else {
    px(g, x - 4, y - 14, 3, 1, '#e4d3d7');
    px(g, x - 1, y - 16, 1, 2, '#e4d3d7');
    px(g, x, y - 16, 4, 1, '#e4d3d7');
    px(g, x + 3, y - 15, 2, 1, '#e4d3d7');
  }
  px(g, x - 4, y - 8, 10, 1, '#c8a97a');
  px(g, x + 2, y - 8, 1, 7, '#c8a97a');
  for (let i = 0; i < source.knots; i++) px(g, x + 1, y - 6 + i * 3, 3, 2, '#e6c194');
}
