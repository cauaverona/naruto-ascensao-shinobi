import { ovalpx, px, type G } from '../render/gfx';
import type { SignalPulse } from '../systems/sarutobi-post';
import type { Minigame } from './minigames';

const SYMBOLS = [
  { pulse: 'ponto', label: '●', sub: 'Ponto' },
  { pulse: 'traco', label: '━', sub: 'Traço' },
  { pulse: 'duplo', label: '● ●', sub: 'Duplo' },
] as const;

export class WatchSignalGame implements Minigame {
  readonly presentation = 'sarutobi-post';
  readonly title = 'Código da ronda';
  readonly help = 'Observe os sinais da esquerda para a direita. Avance quando estiver pronto para repeti-los.';
  options: NonNullable<Minigame['options']> = [{ label: '→', sub: 'Repetir o código' }];
  done = false;
  score = 0;
  readonly response: SignalPulse[] = [];
  private reading = true;

  constructor(private readonly code: readonly SignalPulse[]) {}

  update() {}
  press() {}

  choose(index: number) {
    if (this.done) return;
    if (this.reading) {
      if (index !== 0) return;
      this.reading = false;
      this.options = SYMBOLS.map(({ label, sub }) => ({ label, sub }));
      return;
    }
    const symbol = SYMBOLS[index];
    if (!symbol) return;
    const expected = this.code[this.response.length];
    this.response.push(symbol.pulse);
    if (symbol.pulse !== expected) this.done = true;
    else if (this.response.length >= this.code.length) { this.done = true; this.score = 1; }
    if (this.done) this.options = [];
  }

  status() {
    if (this.done) return this.score ? 'Código confirmado' : 'O código não conferiu';
    if (this.reading) return this.code.map(pulse => SYMBOLS.find(symbol => symbol.pulse === pulse)?.sub).join(' · ');
    return `Repetição · ${this.response.length}/${this.code.length}`;
  }

  render(g: G, w: number, h: number) {
    px(g, 0, 0, w, h, 'rgba(30,25,27,.65)');
    const y = Math.round(h * .32), width = Math.min(40, Math.floor(w / 7)), gap = width + 11;
    const start = Math.round(w / 2 - ((this.code.length - 1) * gap) / 2);
    for (let i = 0; i < this.code.length; i++) {
      const x = start + i * gap;
      const pulse = this.reading || this.done ? this.code[i] : this.response[i];
      const shade = this.done && !this.score ? '#b96752' : '#f6d395';
      px(g, x - width / 2 - 3, y - 17, width + 6, 34, '#392b2b');
      px(g, x - width / 2, y - 14, width, 28, '#78604e');
      px(g, x - width / 2 + 2, y - 12, width - 4, 24, '#473735');
      px(g, x - width / 2 + 3, y - 9, width - 6, 1, '#a47853');
      if (pulse === 'ponto') ovalpx(g, x, y, 4, 4, shade);
      if (pulse === 'traco') px(g, x - 8, y - 2, 16, 4, shade);
      if (pulse === 'duplo') {
        ovalpx(g, x - 5, y, 3, 3, shade);
        ovalpx(g, x + 5, y, 3, 3, shade);
      }
    }
  }
}
