import { SARUTOBI_BEACON, SARUTOBI_WINDSOCK } from '../data/sarutobi-signal';
import { ovalpx, px, type G } from './gfx';

type SignalProp = { id: string; x: number; y: number };

export function drawSarutobiSignal(g: G, prop: SignalProp, time: number, wind: -1 | 1, lit: boolean) {
  const { id, x, y } = prop;
  ovalpx(g, x, y, 11, 3, '#414135');
  if (id === SARUTOBI_WINDSOCK.id) {
    const tip = wind * (10 + Math.round(Math.sin(time * 5)));
    px(g, x - 1, y - 22, 3, 22, '#614537');
    px(g, x + 1, y - 22, 1, 19, '#a38459');
    px(g, x - 2, y - 24, 5, 3, '#dbbb77');
    px(g, x + Math.min(0, tip), y - 22, Math.abs(tip) + 1, 4, '#a44339');
    px(g, x + Math.min(0, tip), y - 22, Math.abs(tip), 1, '#ec9663');
    px(g, x + tip, y - 19, 2, 2, '#e7b477');
    return;
  }
  if (id === SARUTOBI_BEACON.id) {
    px(g, x - 2, y - 17, 4, 17, '#614839');
    px(g, x - 6, y - 20, 12, 11, '#554538');
    px(g, x - 4, y - 19, 8, 8, '#a87346');
    px(g, x - 3, y - 18, 6, 6, '#f6be66');
    px(g, x - 1, y - 16, 2, 3, '#fff0a3');
    px(g, x - 8, y - 21, 16, 2, '#655141');
    return;
  }
  px(g, x - 5, y - 4, 10, 4, '#63584b');
  px(g, x - 10, y - 10, 20, 5, '#6c6560');
  px(g, x - 9, y - 11, 18, 3, '#998273');
  px(g, x - 7, y - 10, 14, 2, lit ? '#db7545' : '#534d48');
  if (!lit) return;

  const sway = Math.round(Math.sin(time * 7));
  px(g, x - 5, y - 13, 10, 3, '#c7633e');
  px(g, x - 3, y - 16, 6, 4, '#ec9a50');
  px(g, x + sway, y - 18, 2, 5, '#fbe49a');
  for (let i = 0; i < 5; i++) {
    const rise = (i * 5 + time * 10) % 26;
    const drift = wind * rise * .52;
    const size = 2 + Math.floor(rise / 6);
    ovalpx(g, x + drift + sway, y - 17 - rise, size, 2, rise < 12 ? '#d4b59a' : '#a9a096');
  }
}
