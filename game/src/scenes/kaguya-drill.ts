import { BRACE_OPTIONS, braceSide, type BraceLoad, type BraceSide } from '../data/kaguya-drill';
import { ovalpx, poly, px, type G } from '../render/gfx';
import type { Minigame } from './minigames';

export class StretcherBraceTrial implements Minigame {
  readonly title = 'Escoramento da maca';
  readonly presentation = 'kaguya-drill';
  readonly help = 'Sustente o lado que desce. Se a maca estiver nivelada, apoie no centro.';
  readonly options = BRACE_OPTIONS.map(({ label, sub }) => ({ label, sub }));
  readonly answers: BraceSide[] = [];
  done = false;
  score = 0;

  constructor(private readonly loads: readonly BraceLoad[]) {}

  update() {}
  press() {}

  choose(index: number) {
    const option = BRACE_OPTIONS[index];
    if (this.done || !option) return;
    const expected = braceSide(this.loads[this.answers.length]);
    this.answers.push(option.id);
    if (option.id !== expected) this.done = true;
    else if (this.answers.length === this.loads.length) { this.done = true; this.score = 1; }
  }

  status() {
    if (this.done) return this.score ? 'Maca apoiada' : 'A maca voltou ao cavalete';
    const [left, right] = this.loads[this.answers.length];
    return `Ajuste ${this.answers.length + 1}/${this.loads.length} · Esquerda: ${left} · Direita: ${right}`;
  }

  render(g: G, w: number, h: number) {
    const compact = innerHeight <= 490 && innerWidth > innerHeight;
    const space = Math.round(w * (compact ? .52 : 1));
    const width = Math.min(181, space - 20), x = Math.round((space - width) / 2);
    const y = Math.max(14, Math.round(h * (compact ? .18 : .13)));
    const [left, right] = this.loads[Math.min(this.answers.length, this.loads.length - 1)];
    const slope = (left - right) * 4;
    const x1 = x + 19, x2 = x + width - 20, middle = Math.round((x1 + x2) / 2);
    const leftY = y + 52 + slope, rightY = y + 52 - slope;
    px(g, 0, 0, w, h, 'rgba(23,25,21,.57)');
    px(g, x, y, width, 95, '#463529');
    px(g, x + 2, y + 2, width - 4, 91, '#a2825a');
    px(g, x + 5, y + 5, width - 10, 85, '#4b5948');
    for (const [end, anchor, count] of [[x1, leftY, left], [x2, rightY, right]]) {
      for (let i = 0; i < count; i++) {
        px(g, end - 8, anchor - 8 - i * 7, 16, 6, '#806749');
        px(g, end - 7, anchor - 8 - i * 7, 14, 1, '#d1af73');
        px(g, end + 2, anchor - 7 - i * 7, 2, 4, '#ba9867');
      }
    }
    poly(g, [[x1 - 10, leftY], [x2 + 10, rightY], [x2 + 10, rightY + 5], [x1 - 10, leftY + 5]], '#8d744b');
    poly(g, [[x1, leftY], [x2, rightY], [x2, rightY + 2], [x1, leftY + 2]], '#e5cb92');
    poly(g, [[middle - 15, y + 77], [middle, y + 54], [middle + 15, y + 77]], '#87674a');
    ovalpx(g, middle, y + 80, 25, 4, '#3a4335');
    px(g, middle - 12, y + 77, 24, 3, '#ad8857');
  }
}
