import { px } from './gfx';

export type EffectKind = 'impact' | 'smoke' | 'log' | 'chakra' | 'guard' | 'fizzle' | 'slash' | 'fire' | 'ice' | 'frost'
  | 'sand' | 'sand-guard' | 'water-shark' | 'heavy-slash' | 'serpent' | 'rasengan' | 'scalpel' | 'illusion' | 'stone' | 'web' | 'twin' | 'recovery';
export const PROJECTILE_EFFECTS: ReadonlySet<EffectKind> = new Set(['fire', 'ice', 'sand', 'water-shark', 'serpent', 'rasengan', 'stone', 'web', 'twin']);
export interface CombatEffect {
  kind: EffectKind;
  side: number;
  age: number;
  duration: number;
  offset: number;
  accent?: string;
}

export function drawCombatEffect(g: CanvasRenderingContext2D, effect: CombatEffect, x: number, feet: number, scale: number, reduced: boolean) {
  const { kind, side, duration, age } = effect;
  const t = Math.min(1, age / duration);
  const facing = side === 0 ? 1 : -1;
  const ramp = 1 - Math.pow(1 - t, 2);
  const pixel = (dx: number, dy: number, w: number, h: number, color: string) =>
    px(g, x + dx * scale, feet + dy * scale, w * scale, h * scale, color);
  const span = (dx: number, dy: number, width: number, height: number, color: string) =>
    pixel(facing === 1 ? dx : -dx - width + 1, dy, width, height, color);

  g.save();
  g.globalAlpha = (reduced ? 0.65 : 1) * Math.min(1, (1 - t) * 2.4);
  if (kind === 'recovery') {
    const radius = 10 + ramp * (reduced ? 3 : 8);
    for (let i = 0; i < 16; i++) {
      const angle = i * Math.PI / 8;
      pixel(Math.cos(angle) * radius, -12 + Math.sin(angle) * radius * 0.36, 3, 1, '#8acf9c');
    }
    for (let i = 0; i < 8; i++) {
      const height = (i % 4) * 4 + ramp * (reduced ? 10 : 29);
      const dx = (i % 2 ? 1 : -1) * (7 + (i % 3) * 3);
      pixel(dx, -8 - height, 2, 2, i % 3 ? '#a5e2ac' : '#eef6c9');
    }
    pixel(-1, -27, 3, 7, '#eef6c9');
    pixel(-3, -25, 7, 3, '#daf1b7');
  } else if (kind === 'log') {
    const lift = Math.sin(t * Math.PI) * (reduced ? 2 : 8);
    pixel(-8, -12 - lift, 16, 9, '#563a2d');
    pixel(-7, -11 - lift, 13, 6, '#9e613d');
    pixel(3, -12 - lift, 6, 9, '#dab37e');
    pixel(4, -10 - lift, 3, 5, '#906244');
    pixel(-5, -10 - lift, 8, 1, '#e1a770');
  } else if (kind === 'ice' || kind === 'frost') {
    const travel = kind === 'ice';
    for (let i = 0; i < (travel ? 5 : 9); i++) {
      const dx = travel ? -i * 4 * facing : Math.cos(i * 2.399) * (4 + ramp * (reduced ? 6 : 16));
      const dy = travel ? -27 + Math.sin(i * 2.1) * 7 : -18 + Math.sin(i * 2.399) * ramp * 14;
      pixel(dx, dy, travel ? 8 : 4, 2, '#75b6db');
      pixel(dx + (travel ? 3 * facing : 1), dy - 2, travel ? 4 : 2, 2, '#b4e4f0');
      pixel(dx + (travel ? 4 * facing : 1), dy - 3, 2, 1, '#effbfc');
    }
  } else if (kind === 'fire') {
    const lead = (1 - t) * 9 * facing;
    for (let i = 0; i < 14; i++) {
      const a = i * 2.399;
      const r = (4 + t * 10) * (0.4 + (i % 5) * 0.16);
      const dx = lead + Math.cos(a) * r;
      const dy = -28 + Math.sin(a) * r * 0.65;
      pixel(dx, dy, i % 3 + 3, i % 3 + 3, ['#824138', '#d76039', '#f59150', '#f6ce78'][i % 4]);
    }
  } else if (kind === 'serpent') {
    for (let snake = 0; snake < 3; snake++) {
      const colors = ['#786991', '#a28cb7', '#b7b27d'];
      const head = -24 + snake * (reduced ? 4 : 7);
      for (let i = 0; i < 19; i++) {
        span(-i, head + Math.round(Math.sin(i * 0.36 + t * 3) * (2 + snake)), 3, 3, colors[snake]);
      }
      span(1, head - 1, 5, 4, colors[snake]);
      span(4, head - 1, 1, 1, '#f4d9ac');
    }
  } else if (kind === 'rasengan') {
    const r = 5 + Math.sin(t * Math.PI) * 4;
    for (let row = -Math.floor(r); row <= Math.floor(r); row++) {
      const width = Math.max(1, Math.round(Math.sqrt(Math.max(0, r * r - row * row))));
      span(-width, -24 + row, width * 2 + 1, 1, '#5c9fd0');
      if (width > 2) span(1 - width, -24 + row, width * 2 - 2, 1, row % 3 ? '#9ed8ee' : '#d7f6fa');
    }
    for (let i = 0; i < 9; i++) {
      const a = i * 2.399 + (reduced ? 0 : t * 8);
      span(Math.cos(a) * (r + 3), -24 + Math.sin(a) * (r + 3), 3, 1, '#e4f8ec');
    }
  } else if (kind === 'illusion' || kind === 'web') {
    const thread = kind === 'web';
    for (let i = 0; i < 32; i++) {
      const a = i * Math.PI / 16;
      const r = (thread ? 5 : 13) + ramp * (reduced ? 6 : 10);
      span(Math.cos(a) * r, -23 + Math.sin(a) * r, 3, thread ? 1 : 2,
        thread ? (i % 3 ? '#d9c9ac' : '#f4e6cc') : (i % 3 ? '#a85887' : '#f1bec2'));
      if (thread) span(Math.cos(a) * r * .55, -23 + Math.sin(a) * r * .55, 2, 1, '#efe0ca');
    }
  } else if (kind === 'stone') {
    for (let i = 0; i < 4; i++) {
      const lift = Math.round(3 + (i + 2) * 3 * Math.sin(Math.PI * t));
      const dx = 5 - i * 7;
      span(dx - 3, -lift - 1, 7, lift + 1, '#59443c');
      span(dx - 2, -lift, 5, lift - 1, i % 2 ? '#9e7359' : '#bb9370');
      span(dx - 1, -lift - 1, 4, 1, '#e0b692');
    }
  } else if (kind === 'scalpel' || kind === 'twin') {
    for (let i = 0; i < 13; i++) {
      const a = (i - 6) * .15;
      const r = 11 + 4 * ramp;
      span(3 + Math.cos(a) * r, -23 + Math.sin(a) * r, 4, 2,
        kind === 'twin' ? (i % 2 ? '#b3a4d0' : '#e8d8e8') : (i % 2 ? '#63b99e' : '#c9f7e8'));
    }
  } else if (kind === 'sand-guard') {
    for (let row = 0; row < 28; row++) {
      const edge = Math.round(16 - Math.pow((row - 12) / 6, 2));
      const width = 4 + Math.floor(row / 5);
      span(edge - width, row - 33, width + 2, 1, '#77523c');
      span(edge - width + 1, row - 33, width, 1, row % 4 === 0 ? '#edc180' : '#b88855');
      if (row % 3 === 0) span(edge + 2 + row % 2, row - 34, 1, 1, '#f8dba0');
    }
    span(5, -4, 15, 2, '#9f744c');
    span(2, -2, 23, 1, '#c49662');
  } else if (kind === 'sand') {
    for (let column = 0; column < 27; column++) {
      const rise = Math.max(3, Math.round(5 + 15 * Math.pow(Math.sin(column / 27 * Math.PI), 2) * (0.4 + ramp * 0.6)));
      const dx = column - 18;
      span(dx, -rise - 1, 1, rise, '#8f5c3f');
      span(dx, -rise, 1, Math.max(1, rise - 3), column % 4 === 0 ? '#dbab6b' : '#bb8953');
      span(dx, -rise - 1, 1, 2, '#f3c888');
      if (column % 3 === 0) span(dx + 3, -rise - 4 - column % 5, 2, 1, '#eac088');
    }
    span(-24, -3, 25, 2, '#9e7149');
  } else if (kind === 'water-shark') {
    // Focinho, barbatana e cauda em degraus sobre o rastro de espuma.
    for (let row = 0; row < 13; row++) {
      const front = 17 - Math.abs(6 - row) * 2;
      const back = -14 + Math.abs(6 - row);
      span(back, row - 28, front - back, 1, '#277da0');
      span(back + 1, row - 28, front - back - 2, 1, row < 4 ? '#a8e4e7' : row < 8 ? '#58b8d0' : '#348eaf');
    }
    for (let row = 0; row < 7; row++) span(-5 - Math.floor(row / 2), -35 + row, 2 + row, 1, row < 4 ? '#78cbdf' : '#b8ebeb');
    span(7, -24, 2, 1, '#123e58');
    span(8, -20, 6, 1, '#d5f4ec');
    for (let i = 0; i < 11; i++) span(-16 - i, -20 + Math.cos(i + t * 7) * 5, 3, 1, i % 2 ? '#95dce1' : '#3c94b3');
  } else if (kind === 'heavy-slash') {
    for (let i = 0; i < 24; i++) {
      const a = -1.36 + i * 0.105;
      const r = 15 + 11 * ramp;
      const dx = 4 + Math.cos(a) * r;
      const dy = -23 + Math.sin(a) * r;
      span(dx - 3, dy, 6, 3, effect.accent ?? '#abb9c4');
      span(dx - 1, dy - 1, 4, 1, '#e5eef1');
    }
  } else if (kind === 'guard' || kind === 'slash') {
    for (let i = 0; i < 10; i++) {
      const a = -1.18 + i * 0.26;
      const radius = kind === 'slash' ? 13 + ramp * 7 : 13;
      const dx = (4 + Math.cos(a) * radius) * facing;
      const color = i % 3 ? effect.accent ?? '#f3d89d' : '#fff3cb';
      pixel(dx, -24 + Math.sin(a) * 14, kind === 'guard' ? 3 : 2, 2, color);
      if (kind === 'guard' && i % 2 === 0) pixel(dx - 3 * facing, -24 + Math.sin(a) * 14, 2, 1, '#a9d4c7');
    }
  } else {
    const count = kind === 'smoke' ? 12 : 9;
    const smoke = kind === 'smoke';
    const colors = smoke ? ['#788a92', '#b6c7c7', '#ecddc5'] :
      kind === 'impact' ? ['#fff1bd', '#f6b166', '#ca654d'] :
      kind === 'fizzle' ? ['#988c85', '#d0b39e', '#f1cfad'] : ['#355c7b', '#6fb1be', '#bee7d8'];
    for (let i = 0; i < count; i++) {
      const a = i * 2.399 + (kind === 'chakra' ? t : 0);
      const radius = (smoke ? 4 : 7) + (reduced ? 5 : 16) * ramp * (0.5 + (i % 4) * 0.15);
      const dx = Math.cos(a) * radius;
      const dy = (smoke ? -16 : -26) + Math.sin(a) * radius * 0.74 - (smoke ? t * 6 : 0);
      const size = smoke ? 3 + (i % 4) : 1 + (i % 3);
      pixel(dx - size / 2, dy, size, size, colors[i % colors.length]);
      if (smoke && size > 4) pixel(dx - size / 2 + 1, dy - 1, size - 2, 1, colors[2]);
    }
  }
  g.restore();
}

