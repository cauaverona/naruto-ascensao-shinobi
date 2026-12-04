import { ECHO_RHYTHMS, ECHO_TONES, type BellSound, type EchoRound } from '../data/kurama-room';
import { ovalpx, poly, px, type G } from '../render/gfx';
import type { Minigame } from './minigames';

const NAMES = ['Esquerda', 'Centro', 'Direita'];
const READ = [{ label: 'Ouvir as sinetas', sub: 'Toque inicial e retorno' }];
const describe = (sound: BellSound) => `${ECHO_RHYTHMS[sound.rhythm].name}, ${ECHO_TONES[sound.tone].name.toLowerCase()}`;

export function paintEchoBell(g: G, x: number, y: number, highlight: string, half = 10) {
  const shape = [[x - half, y], [x - half + 3, y - 4], [x - half + 4, y - 12],
    [x - half + 7, y - 17], [x + half - 7, y - 17], [x + half - 4, y - 12], [x + half - 3, y - 4], [x + half, y]];
  poly(g, shape, '#3d343c');
  poly(g, [[x - half + 2, y - 1], [x - half + 5, y - 6], [x - half + 6, y - 12], [x - 3, y - 15],
    [x + 3, y - 15], [x + half - 5, y - 10], [x + half - 4, y - 5], [x + half - 2, y - 1]], '#a9845b');
  px(g, x - half + 1, y - 2, half * 2 - 1, 2, highlight);
  px(g, x - 4, y - 12, 3, 7, '#d9bf84');
  px(g, x - 2, y + 1, 4, 3, '#e0bc7a');
  px(g, x - 1, y - 22, 2, 5, '#857e72');
}

export class KuramaListeningTrial implements Minigame {
  readonly title = 'Toques e reflexos';
  readonly presentation = 'kurama-room';
  readonly help = 'Escolha a sineta que repete o ritmo e o timbre do primeiro toque.';
  options: NonNullable<Minigame['options']> = READ;
  done = false;
  score = 0;
  answer = -1;
  private listening = false;
  private pulse = 0;

  constructor(readonly round: EchoRound, private readonly reduced: boolean, private readonly play: (round: EchoRound) => void) {}

  update(dt: number) { this.pulse += dt; }
  press() {}

  choose(index: number) {
    if (this.done) return;
    if (!this.listening) {
      if (index !== 0) return;
      this.listening = true;
      this.options = this.round.start.map((note, i) => ({
        label: NAMES[i], sub: `${describe(note)} → ${describe(this.round.reply[i])}`,
        detail: `Primeiro toque: ${describe(note)}. Retorno: ${describe(this.round.reply[i])}.`,
      }));
      this.options.push({ label: 'Ouvir de novo', sub: 'Repetir os seis sinais' });
      this.pulse = 0;
      this.play(this.round);
      return;
    }
    if (index === 3) { this.pulse = 0; this.play(this.round); return; }
    if (index < 0 || index > 2) return;
    this.answer = index;
    this.score = Number(index === this.round.source);
    this.done = true;
  }

  status() {
    if (this.done) return this.score ? 'Sineta real identificada' : 'O retorno mudou. Esse era um reflexo.';
    return this.listening ? 'Compare as três sinetas · 1–3 escolhem · 4 repete' : 'Ouça o toque inicial e o retorno de cada sineta';
  }

  render(g: G, w: number, h: number) {
    const compact = innerHeight <= 490 && innerWidth > innerHeight;
    const space = Math.round(w * (compact ? .52 : 1)), width = Math.min(198, space - 16);
    const x = Math.round((space - width) / 2), y = Math.max(14, Math.round(h * (compact ? .15 : .13)));
    px(g, 0, 0, w, h, 'rgba(29,23,32,.59)');
    px(g, x, y, width, 88, '#332936');
    px(g, x + 2, y + 2, width - 4, 84, '#ae8c68');
    px(g, x + 4, y + 4, width - 8, 80, '#52536a');
    const gap = Math.floor((width - 18) / 3);
    for (let i = 0; i < 3; i++) {
      const left = x + 9 + i * gap, center = left + Math.floor(gap / 2);
      px(g, left + 1, y + 8, gap - 2, 70, '#3f4157');
      px(g, left + 3, y + 9, gap - 6, 1, '#79768a');
      const active = this.listening && this.pulse < 2.9 && Math.floor(this.pulse / .43) % 3 === i;
      if (active) ovalpx(g, center, y + 30, this.reduced ? 15 : 14 + Math.round(2 * Math.sin(this.pulse * 12)), 12, '#5e5e76');
      paintEchoBell(g, center, y + 44, '#e5c684');
      if (!this.listening) continue;
      const rows = [this.round.start[i], this.round.reply[i]];
      for (const [j, note] of rows.entries()) {
        const rowY = y + 56 + j * 12, color = ECHO_TONES[note.tone].color;
        const marks = note.rhythm ? (note.rhythm === 1 ? [-4, 4] : [-8, 8]) : [0];
        for (const offset of marks) ovalpx(g, center + offset, rowY, 2, 2, color);
      }
    }
  }
}
