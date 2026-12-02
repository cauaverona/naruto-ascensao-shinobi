import { ovalpx, poly, px, type G } from '../render/gfx';
import type { Minigame } from './minigames';

const POINTS = ['Alto esquerdo', 'Alto direito', 'Baixo esquerdo', 'Baixo direito'] as const;
const PAIRS = [[0, 3], [1, 2], [2, 1], [3, 0]] as const;

export class JukenDojoTrial implements Minigame {
  readonly presentation = 'hyuga-dojo';
  readonly title = 'Jūken no tatami';
  readonly help = 'Memorize a ordem das duas marcas e repita de memória. Acerte três das quatro palmas.';
  done = false;
  score = 0;
  options: Minigame['options'];
  private readonly pairs: (typeof PAIRS)[number][];
  private hits = 0;
  private strikes = 0;
  private preview = true;
  private pulse = 0;
  private lastHit?: { point: number; correct: boolean };

  constructor(random: () => number, private reduced: boolean) {
    const first = Math.floor(random() * PAIRS.length);
    const second = (first + 1 + Math.floor(random() * (PAIRS.length - 1))) % PAIRS.length;
    this.pairs = [PAIRS[first], PAIRS[second]];
    this.options = this.previewOptions();
  }

  private get pair() { return this.pairs[Math.min(1, Math.floor(this.strikes / 2))]; }

  private previewOptions() {
    return [{ label: 'Repetir de memória', sub: '1 · Começar' }];
  }

  status() {
    if (this.done) return `${this.hits}/4 palmas nas marcas certas`;
    if (this.preview) return `Série ${Math.floor(this.strikes / 2) + 1}/2 · ${POINTS[this.pair[0]]}, depois ${POINTS[this.pair[1]]}`;
    const result = !this.lastHit ? '' : this.lastHit.correct ? ' · Palma anterior no ponto' : ' · Palma anterior fora do ponto';
    return `Escolha a palma ${this.strikes % 2 + 1}/2 da série ${Math.floor(this.strikes / 2) + 1}${result}`;
  }

  choose(index: number) {
    if (this.done || !this.options?.[index]) return;
    if (this.preview) {
      this.preview = false;
      this.lastHit = undefined;
      this.options = POINTS.map((label, i) => ({ label, sub: `Tecla ${i + 1}` }));
      return;
    }
    const correct = index === this.pair[this.strikes % 2];
    if (correct) this.hits++;
    this.lastHit = { point: index, correct };
    this.pulse = 1;
    this.strikes++;
    if (this.strikes === 4) {
      this.done = true;
      this.score = this.hits / 4;
      this.options = undefined;
    } else if (this.strikes % 2 === 0) {
      this.preview = true;
      this.options = this.previewOptions();
    }
  }

  press() {}

  update(dt: number) { this.pulse = Math.max(0, this.pulse - dt * (this.reduced ? 1.5 : 2.3)); }

  render(g: G, w: number, h: number) {
    const sideBySide = innerHeight <= 490 && innerWidth > innerHeight;
    const region = sideBySide ? Math.round(w * .52) : w;
    const x = Math.round(region / 2);
    const y = Math.max(48, Math.round(h * (sideBySide ? .49 : .36)));
    const width = Math.min(178, region - 20);
    px(g, 0, 0, w, h, 'rgba(33,27,42,.58)');
    px(g, x - width / 2, y - 45, width, 92, '#292637');
    px(g, x - width / 2 + 2, y - 43, width - 4, 88, '#b5a0bc');
    px(g, x - width / 2 + 4, y - 41, width - 8, 84, '#45445a');
    for (let i = -2; i <= 2; i++) {
      px(g, x + i * 26 - 7, y + 29, 15, 2, '#686078');
      px(g, x + i * 26 - 5, y + 31, 12, 1, '#817185');
    }
    ovalpx(g, x, y + 30, 40, 6, '#342d41');
    px(g, x - 17, y + 20, 34, 10, '#76584d');
    px(g, x - 7, y + 19, 12, 12, '#ac8269');
    const silhouette = [[x - 32, y - 24], [x - 18, y - 32], [x + 17, y - 32], [x + 31, y - 24],
      [x + 23, y + 21], [x - 24, y + 21]];
    poly(g, silhouette, '#4e3c42');
    poly(g, [[x - 27, y - 22], [x - 17, y - 28], [x + 16, y - 28], [x + 27, y - 22],
      [x + 20, y + 16], [x - 20, y + 16]], '#b4846b');
    for (const dx of [-10, 0, 9]) px(g, x + dx, y - 25, 1, 41, '#c89576');
    for (let i = 0; i < POINTS.length; i++) {
      const pxX = x + (i % 2 ? 14 : -14), pxY = y + (i < 2 ? -16 : 2);
      const order = this.preview ? this.pair.findIndex(point => point === i) + 1 : 0;
      const last = this.lastHit?.point === i && this.pulse > 0 ? this.lastHit : undefined;
      const color = last ? last.correct ? '#b8e5dc' : '#e5a48c' : order ? '#f5dfab' : '#8d7b94';
      ovalpx(g, pxX, pxY, 7, 6, '#564951');
      ovalpx(g, pxX, pxY, 5, 4, color);
      if (order) {
        px(g, pxX - 2, pxY - 2, 1, 5, '#553e53');
        if (order === 2) px(g, pxX + 1, pxY - 2, 1, 5, '#553e53');
      } else px(g, pxX - 1, pxY, 3, 1, '#494451');
      if (last) {
        const reach = this.reduced ? 9 : Math.round(7 + (1 - this.pulse) * 9);
        for (const offset of [-reach, reach]) {
          px(g, pxX + offset - 1, pxY, 3, 1, color);
          px(g, pxX, pxY + offset, 1, 2, color);
        }
      }
    }
  }
}
