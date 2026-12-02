import { ovalpx, px, type G } from '../render/gfx';
import type { Minigame } from './minigames';

const MARKS = ['Folha', 'Meia-lua', 'Onda', 'Nó'] as const;
const CHANNELS = ['Norte', 'Centro', 'Sul'] as const;
const TOTAL = 4;
type Pair = [number, number];

function sequence(pair: Pair) { return pair.map(mark => MARKS[mark]).join(' e '); }

export class YamanakaListenTrial implements Minigame {
  readonly presentation = 'yamanaka-signal';
  readonly title = 'Pulso Mental · Escuta da ronda';
  done = false;
  score = 0;
  options: Minigame['options'];
  private round = 0;
  private correct = 0;
  private confirmed = 0;
  private preview = true;
  private first: Pair[] = [];
  private second: Pair[] = [];

  constructor(private random: () => number, private exposed: boolean) { this.begin(); }

  get help() {
    return this.exposed ? 'Compare as duas escutas lado a lado. Confirme o canal que se manteve.'
      : 'Memorize os três canais na primeira escuta. Na segunda, confirme qual manteve a sequência.';
  }

  private begin() {
    this.correct = Math.floor(this.random() * CHANNELS.length);
    this.first = CHANNELS.map(() => {
      const first = Math.floor(this.random() * MARKS.length);
      return [first, (first + 1 + Math.floor(this.random() * (MARKS.length - 1))) % MARKS.length];
    });
    this.second = this.first.map(([a, b], i) => {
      if (i === this.correct) return [a, b];
      return this.random() < .5 ? [(a + 1) % MARKS.length, b] : [a, (b + 1) % MARKS.length];
    });
    this.preview = true;
    this.options = [{ label: 'Ouvir o segundo pulso', sub: '1 · Comparar' }];
  }

  choose(index: number) {
    if (this.done || !this.options?.[index]) return;
    if (this.preview) {
      this.preview = false;
      this.options = CHANNELS.map((label, i) => ({
        label,
        sub: this.exposed ? `${sequence(this.first[i])} → ${sequence(this.second[i])}` : sequence(this.second[i]),
      }));
      return;
    }
    if (index === this.correct) this.confirmed++;
    this.round++;
    if (this.round === TOTAL) {
      this.done = true;
      this.score = this.confirmed / TOTAL;
      this.options = undefined;
    } else this.begin();
  }

  press() {}
  update() {}

  status() {
    if (this.done) return `${this.confirmed}/${TOTAL} sinais confirmados`;
    if (!this.preview) return `Escuta ${this.round + 1}/${TOTAL} · Qual canal manteve a sequência?`;
    const signals = CHANNELS.map((label, i) => `${label}: ${sequence(this.first[i])}`);
    return `Escuta ${this.round + 1}/${TOTAL} · ${signals.join(' · ')}`;
  }

  render(g: G, w: number, h: number) {
    const compact = innerHeight <= 490 && innerWidth > innerHeight;
    const area = compact ? Math.round(w * .52) : w;
    const width = Math.min(285, area - 24);
    const x = Math.round((area - width) / 2);
    const y = Math.max(12, Math.round(h * (compact ? .25 : .12)));
    px(g, 0, 0, w, h, 'rgba(27,26,44,.53)');
    px(g, x - 4, y - 4, width + 8, 102, '#332b43');
    px(g, x - 2, y - 2, width + 4, 98, '#aea0ae');
    px(g, x, y, width, 94, '#4b465e');
    const entries = this.preview ? this.first : this.second;
    const comparison = !this.preview && this.exposed;
    const stride = width / CHANNELS.length;
    for (let i = 0; i < CHANNELS.length; i++) {
      const left = x + Math.round(i * stride);
      const center = left + Math.round(stride / 2);
      px(g, left + 3, y + 6, Math.floor(stride) - 6, 82, '#71697f');
      px(g, left + 4, y + 7, Math.floor(stride) - 8, 80, '#39364b');
      px(g, left + 7, y + 27, Math.floor(stride) - 14, 1, '#85798a');
      g.save();
      g.textAlign = 'center';
      g.font = '700 12px "Pixelify Sans", sans-serif';
      g.fillStyle = '#f2debc';
      g.fillText(CHANNELS[i], center, y + 21);
      g.restore();
      const offset = Math.min(16, Math.round(stride * .23));
      if (comparison) {
        this.mark(g, center - offset, y + 44, this.first[i][0], '#ad9aae');
        this.mark(g, center + offset, y + 44, this.first[i][1], '#ad9aae');
      }
      const nextY = y + (comparison ? 69 : 57);
      this.mark(g, center - offset, nextY, entries[i][0], '#e0cdb8');
      this.mark(g, center + offset, nextY, entries[i][1], '#e0cdb8');
    }
  }

  private mark(g: G, x: number, y: number, id: number, color: string) {
    ovalpx(g, x, y, 9, 8, '#292938');
    if (id === 0) {
      for (let i = 0; i < 5; i++) px(g, x - i, y + i - 3, 6, 2, color);
      px(g, x - 4, y + 4, 1, 1, color);
    } else if (id === 1) {
      ovalpx(g, x, y, 5, 5, color);
      ovalpx(g, x + 2, y - 2, 4, 4, '#292938');
    } else if (id === 2) {
      for (let i = -5; i <= 5; i++) px(g, x + i, y + Math.round(Math.sin(i * .64) * 2), 2, 2, color);
    } else {
      px(g, x - 5, y - 1, 11, 3, color);
      px(g, x - 1, y - 5, 3, 11, color);
      px(g, x, y, 1, 1, '#292938');
    }
  }
}
