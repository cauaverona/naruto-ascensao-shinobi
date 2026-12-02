import { drawCombatEffect } from '../render/combat-effects';
import { ovalpx, px, type G } from '../render/gfx';
import { drawActor, type Actor } from '../render/sprites';
import type { Minigame } from './minigames';

const FLIGHTS = [1.9, 1.65, 1.8, 1.5] as const;
const OPENS = 0.55;
const CLOSES = 0.92;
type Result = 'cedo' | 'tarde' | 'desviou';

export class KaitenDojoTrial implements Minigame {
  readonly presentation = 'hyuga-dojo';
  readonly title = 'Kaiten · Roda defensiva';
  readonly help = 'Use E, Espaço ou o botão. Gire quando o saco entrar na faixa dourada. Desvie três de quatro.';
  done = false;
  score = 0;
  private outcomes: Result[] = [];
  private flying = false;
  private elapsed = 0;

  constructor(private player: Actor, private reduced: boolean) {}

  private get progress() {
    return this.elapsed / FLIGHTS[Math.min(this.outcomes.length, FLIGHTS.length - 1)];
  }

  get actionLabel() {
    return this.flying ? 'Girar · E' : this.outcomes.length ? 'Preparar próximo saco · E' : 'Preparar primeiro saco · E';
  }

  private finish(result: Result) {
    this.flying = false;
    this.elapsed = 0;
    this.outcomes.push(result);
    if (this.outcomes.length === FLIGHTS.length) {
      this.done = true;
      this.score = this.outcomes.filter(item => item === 'desviou').length / FLIGHTS.length;
    }
  }

  press(down: boolean) {
    if (!down || this.done) return;
    if (this.flying) {
      this.finish(this.progress < OPENS ? 'cedo' : this.progress > CLOSES ? 'tarde' : 'desviou');
    } else {
      this.elapsed = 0;
      this.flying = true;
    }
  }

  update(dt: number) {
    this.elapsed += dt;
    if (this.flying && this.progress >= 1) this.finish('tarde');
  }

  status() {
    const round = this.outcomes.length;
    if (this.flying) {
      const cue = this.progress < OPENS ? 'Espere o saco se aproximar' : this.progress <= CLOSES ? 'Agora, gire!' : 'A faixa passou';
      return `Saco ${round + 1}/${FLIGHTS.length} · ${cue}`;
    }
    if (!round) return 'Prepare a base para o primeiro saco';
    const result = this.outcomes.at(-1);
    return `${result === 'desviou' ? 'Desvio limpo' : result === 'cedo' ? 'Girou cedo demais' : 'Girou tarde'} · ${round}/${FLIGHTS.length}`;
  }

  render(g: G, w: number, h: number) {
    const compact = innerHeight <= 490 && innerWidth > innerHeight;
    const region = compact ? Math.round(w * .52) : w;
    const cx = Math.round(region / 2), base = Math.max(76, Math.round(h * (compact ? .55 : .44)));
    const field = Math.min(108, Math.floor((region - 22) / 2));
    const start = field - 15;
    const approach = this.outcomes.length % 2 ? -1 : 1;
    const last = this.outcomes.at(-1);
    px(g, 0, 0, w, h, 'rgba(32,26,42,.57)');
    px(g, cx - field - 2, base - 66, field * 2 + 4, 87, '#2d2837');
    px(g, cx - field, base - 64, field * 2, 83, '#ab99a8');
    px(g, cx - field + 2, base - 62, field * 2 - 4, 79, '#454258');
    for (let i = -4; i <= 4; i++) {
      px(g, cx + i * (field / 4.6) - 4, base - 50, 9, 28, '#807282');
      px(g, cx + i * (field / 4.6) - 3, base - 49, 7, 24, '#a99b9d');
    }
    px(g, cx - field + 2, base - 13, field * 2 - 4, 22, '#8d7e80');
    px(g, cx - field + 2, base - 12, field * 2 - 4, 2, '#c0aea1');
    ovalpx(g, cx, base + 1, 23, 6, '#564e62');
    const maxRange = Math.round(start * (1 - OPENS));
    const minRange = Math.round(start * (1 - CLOSES));
    const leftMark = cx - maxRange;
    const rightMark = cx + minRange;
    for (const x of [leftMark, rightMark]) {
      px(g, x, base + 8, maxRange - minRange, 3, '#e8c986');
      px(g, x, base + 8, maxRange - minRange, 1, '#f6deb1');
    }
    drawActor(g, cx, base, this.player, approach > 0 ? 'right' : 'left', -1, false,
      !this.flying && last === 'desviou' ? 'guard' : 'ready');
    if (this.flying) {
      const x = cx + approach * (1 - this.progress) * start;
      ovalpx(g, x, base, 7, 2, '#695e68');
      ovalpx(g, x, base - 22, 7, 5, '#583d4c');
      ovalpx(g, x, base - 23, 5, 3, '#c09679');
      px(g, x - 2, base - 23, 3, 2, '#e8b895');
    } else if (last === 'desviou' && (this.elapsed < 0.7 || this.done)) {
      drawCombatEffect(g, { kind: 'kaiten', age: Math.min(.36, this.elapsed), duration: .7, side: 0, offset: 0 }, cx, base, 1, this.reduced);
    }
  }
}
