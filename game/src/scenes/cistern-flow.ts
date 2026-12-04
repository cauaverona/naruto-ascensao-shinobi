import { FLOW_CHANNELS, type CisternFlowReading } from '../data/cistern-flow';
import { ovalpx, px, type G } from '../render/gfx';
import type { Minigame } from './minigames';

export class CisternFlowTrial implements Minigame {
  readonly title = 'Canais da cisterna';
  readonly presentation = 'cistern-flow';
  readonly help = 'Leia a vazão da câmara. A passagem deve ter a largura da corrente.';
  readonly options = FLOW_CHANNELS.map(({ label, sub }) => ({ label, sub }));
  readonly answers: number[] = [];
  done = false;
  score = 0;
  private time = 0;

  constructor(private readonly readings: readonly CisternFlowReading[], private readonly reduced: boolean) {}

  update(dt: number) { this.time += dt; }
  press() {}

  choose(index: number) {
    if (this.done || !FLOW_CHANNELS[index]) return;
    const { level, drift } = this.readings[this.answers.length];
    this.answers.push(index);
    if (index !== level + drift) this.done = true;
    else if (this.answers.length === this.readings.length) {
      this.done = true;
      this.score = 1;
    }
  }

  status() {
    if (this.done) return this.score ? 'Vazão estabilizada' : 'A água voltou para a câmara';
    const { level, drift } = this.readings[this.answers.length];
    const change = drift > 0 ? ' · Pulso de subida: +1 faixa'
      : drift < 0 ? ' · Pulso de recuo: −1 faixa' : '';
    return `Leitura ${this.answers.length + 1}/${this.readings.length} · ${FLOW_CHANNELS[level].sub}${change}`;
  }

  render(g: G, w: number, h: number) {
    const compact = innerHeight <= 490 && innerWidth > innerHeight;
    const space = Math.round(w * (compact ? .52 : 1));
    const width = Math.min(195, space - 18), x = Math.round((space - width) / 2);
    const y = Math.max(14, Math.round(h * (compact ? .19 : .12)));
    const reading = this.readings[Math.min(this.answers.length, this.readings.length - 1)];
    const { color, pipes } = FLOW_CHANNELS[reading.level];
    px(g, 0, 0, w, h, 'rgba(15,26,26,.58)');
    px(g, x, y, width, 99, '#1c2e2b');
    px(g, x + 2, y + 2, width - 4, 95, '#697869');
    px(g, x + 5, y + 5, width - 10, 89, '#344a43');
    for (let column = 0; column < width - 14; column += 12) {
      px(g, x + 7 + column, y + 8 + column % 7, 5, 1, '#76917b');
    }
    const center = x + Math.round(width * .24);
    ovalpx(g, center, y + 48, 21, 24, '#253934');
    ovalpx(g, center, y + 48, 18, 21, '#688173');
    ovalpx(g, center, y + 48, 15, 17, '#25494b');
    const rise = pipes * 7;
    px(g, center - 11, y + 60 - rise, 22, rise, color);
    for (let j = 0; j < pipes; j++) {
      const bubble = this.reduced ? 0 : Math.floor(this.time * (18 + j * 3)) % rise;
      px(g, center - 8 + j * 7, y + 58 - bubble, 2, 2, '#e5f6cc');
    }
    const right = x + width - 12, start = center + 28;
    FLOW_CHANNELS.forEach(({ pipes: size }, index) => {
      const lineY = y + 25 + index * 22;
      const depth = 5 + size * 2;
      px(g, start, lineY - 3, right - start, depth + 6, '#253833');
      px(g, start + 2, lineY - 1, right - start - 4, depth + 2, '#896f51');
      px(g, start + 5, lineY + 1, right - start - 10, depth - 2, '#1a2b28');
      if (this.done && this.score && index === reading.level + reading.drift) {
        px(g, start + 6, lineY + 2, right - start - 12, depth - 4, color);
      }
      for (let step = 0; step < size; step++) px(g, right - 11 - step * 5, lineY - 4, 2, 3, '#d5b987');
    });
  }
}
