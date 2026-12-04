import { ovalpx, px } from './gfx';
import type { Dir } from './sprites';

const COLORS: Record<string, string> = {
  d: '#342c28', b: '#765337', m: '#a47348',
  l: '#d3a576', w: '#f2ddaf', r: '#a85043',
};
const AKAMARU_COLORS: Record<string, string> = {
  d: '#393136', b: '#877767', m: '#bdab8c',
  l: '#e5d4b1', w: '#fff2cf', r: '#a85043',
};

const SIDE = [
  '...........dd...',
  '..........dbd...',
  '.d.......dbld...',
  'dbd.....dbmldd..',
  '.dbdddddddlwddd.',
  '..dmmmlbbdrbwwd.',
  '...dlllmmddwdd..',
  '...dmlmmmwbdd...',
  '...dddddddd.....',
];
const FRONT = [
  '...dd......dd...',
  '...dbd....dbd...',
  '...dbllddllbd...',
  '...dbldlldlbd...',
  '....dlwlwld.....',
  '....dwwdwwd.....',
  '.....drrrd......',
  '.....dwbwd......',
  '.....ddddd......',
];
const BACK = [
  '...dd......dd...',
  '...dbd....dbd...',
  '...dbllddllbd...',
  '...dbllllllbd...',
  '....dlmmmbd.....',
  '....dmmmmmd.....',
  '.....drrrd......',
  '.....dbmddd.....',
  '.....dddbbd.....',
];

export function drawInuzukaCompanion(g: CanvasRenderingContext2D, x: number, y: number, dir: Dir, frame: number, akamaru = false) {
  const side = dir === 'right' || dir === 'left';
  const rows = side ? SIDE : dir === 'down' ? FRONT : BACK;
  const flipped = dir === 'left';
  const step = frame === 0 ? -1 : frame === 2 ? 1 : 0;
  const palette = akamaru ? AKAMARU_COLORS : COLORS;
  ovalpx(g, x, y, 7, 2, '#3a3b2e');
  const draw = (col: number, row: number, ink: string) =>
    px(g, Math.round(x) + (flipped ? 15 - col : col) - 8, Math.round(y) + row - 11, 1, 1, palette[ink]);
  rows.forEach((row, i) => {
    for (let col = 0; col < row.length; col++) if (row[col] !== '.') draw(col, i, row[col]);
  });
  for (const [index, col] of (side ? [4, 10] : [6, 9]).entries()) {
    const foot = col + (index === 0 ? step : -step);
    draw(col, 9, 'b');
    draw(foot, 9, 'd');
    draw(foot, 10, 'd');
    draw(foot + 1, 10, 'w');
  }
}
