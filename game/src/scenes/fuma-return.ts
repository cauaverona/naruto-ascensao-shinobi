import { fumaCatchLane, type FumaLane } from '../data/fuma-return';
import { ovalpx, px, type G } from '../render/gfx';
import { drawActor, type Actor } from '../render/sprites';
import type { Minigame } from './minigames';

const LANES = ['alta', 'baixa'] as const;
const THROWS = [
  { label: 'Lançar por cima', sub: '1 · Curva alta' },
  { label: 'Lançar por baixo', sub: '2 · Curva baixa' },
];
const CATCHES = [
  { label: 'Receber acima', sub: '1 · Faixa alta' },
  { label: 'Receber abaixo', sub: '2 · Faixa baixa' },
];
const flightTime = .72;

export class FumaReturnTrial implements Minigame {
  readonly title = 'Shuriken de Retorno';
  readonly presentation = 'fuma-return';
  readonly help = 'Passe pelo anel e mude para a faixa oposta na volta.';
  done = false;
  score = 0;
  options: Minigame['options'] = THROWS;
  private phase: 'mira' | 'ida' | 'receber' | 'volta' = 'mira';
  private arc?: FumaLane;
  private catch?: FumaLane;
  private age = 0;

  constructor(readonly station: { lane: FumaLane }, private player: Actor, private reduced: boolean,
    private launch: () => boolean, private miss = 'Shuriken caiu na trilha') {}

  choose(index: number) {
    const lane = LANES[index];
    if (!lane || this.done || !this.options) return;
    if (this.phase === 'mira') {
      if (!this.launch()) { this.done = true; this.options = undefined; return; }
      this.arc = lane;
      this.phase = 'ida';
    } else if (this.phase === 'receber') {
      this.catch = lane;
      this.phase = 'volta';
    } else return;
    this.age = 0;
    this.options = undefined;
  }

  update(dt: number) {
    if (this.done || (this.phase !== 'ida' && this.phase !== 'volta')) return;
    this.age += dt;
    if (this.age < (this.reduced ? .23 : flightTime)) return;
    if (this.phase === 'ida' && this.arc === this.station.lane) {
      this.phase = 'receber';
      this.options = CATCHES;
    } else {
      this.done = true;
      this.score = this.phase === 'volta' && this.catch === fumaCatchLane(this.station.lane) ? 1 : 0;
    }
  }

  press() {}

  status() {
    if (this.done) return this.score ? 'Anel acertado · Shuriken na mão' : this.miss;
    if (this.phase === 'mira') return `Anel na faixa ${this.station.lane} · Escolha a curva`;
    if (this.phase === 'ida') return 'Acompanhe o arco do lançamento';
    if (this.phase === 'receber') return 'Anel acertado · Em qual faixa você espera a volta?';
    return 'Recebendo a shuriken';
  }

  render(g: G, w: number, h: number) {
    const compact = innerHeight <= 490 && innerWidth > innerHeight;
    const space = Math.round(w * (compact ? .52 : 1));
    const width = Math.min(270, space - 14), left = Math.round((space - width) / 2);
    const cy = Math.max(52, Math.round(h * (compact ? .47 : .35)));
    const start = left + Math.round(width * .17), end = left + Math.round(width * .83);
    const row = (lane: FumaLane) => cy + (lane === 'alta' ? -19 : 19);
    px(g, 0, 0, w, h, 'rgba(23,31,27,.62)');
    px(g, left - 2, cy - 46, width + 4, 96, '#282d27');
    px(g, left, cy - 44, width, 92, '#b28e65');
    px(g, left + 2, cy - 42, width - 4, 88, '#5a6148');
    for (let i = 0; i < 22; i++) {
      const x = left + 5 + (i * 41) % (width - 12);
      px(g, x, cy - 37 + (i * 23) % 80, 3, 1, i % 3 ? '#697054' : '#858467');
    }
    for (const lane of LANES) {
      const y = row(lane);
      ovalpx(g, start, y, 11, 4, this.catch === lane ? '#efd39d' : '#9eab80');
      for (let i = 1; i <= 14; i++) {
        const progress = i / 15;
        const x = start + (end - start) * progress;
        const py = cy + (y - cy) * (.32 + progress * .68) + Math.sin(progress * Math.PI) * (lane === 'alta' ? -9 : 9);
        px(g, x, py, 3, 1, lane === this.arc ? '#efd29c' : '#a8a589');
      }
      px(g, end - 1, y + 1, 3, 15, '#75573c');
      if (lane === this.station.lane) {
        ovalpx(g, end, y, 9, 8, '#604c36');
        ovalpx(g, end, y, 7, 6, '#efcf8f');
        ovalpx(g, end, y, 4, 3, '#555f46');
      } else {
        px(g, end - 6, y - 6, 13, 12, '#524638');
        px(g, end - 5, y - 5, 11, 10, '#947657');
        px(g, end - 4, y - 4, 3, 7, '#bc9c6e');
      }
    }
    drawActor(g, start, (this.catch ? row(this.catch) : cy) - 1, this.player, 'right', -1, false, 'ready');
    if (!this.arc || this.done) return;
    const time = this.reduced ? .55 : Math.min(1, this.age / flightTime);
    const direction = this.arc === 'alta' ? -1 : 1;
    const returning = this.phase === 'volta';
    const atRing = this.phase === 'receber';
    const x = atRing ? end : returning ? end - (end - start) * time : start + (end - start) * time;
    const y = atRing ? row(this.arc) : returning
      ? row(this.arc) + (row(fumaCatchLane(this.arc)) - row(this.arc)) * time
      : cy + direction * (19 * time + 10 * Math.sin(time * Math.PI));
    px(g, x - 1, y - 4, 3, 9, '#343543');
    px(g, x - 4, y - 1, 9, 3, '#343543');
    px(g, x, y - 3, 1, 7, '#c6d4d3');
    px(g, x - 3, y, 7, 1, '#c6d4d3');
    px(g, x, y, 1, 1, '#4c5960');
  }
}
