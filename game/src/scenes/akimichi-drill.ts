import { drawCombatEffect } from '../render/combat-effects';
import { ovalpx, px, type G } from '../render/gfx';
import { drawActor, type Actor } from '../render/sprites';
import type { Minigame } from './minigames';

const CIRCUIT = [
  { name: 'Reta de terra firme', target: true },
  { name: 'Curva com cascalho', target: false },
  { name: 'Reta das estacas', target: true },
  { name: 'Subida com alvo', target: true },
  { name: 'Passagem estreita', target: false },
  { name: 'Reta de chegada', target: true },
] as const;
const HIT_GOAL = CIRCUIT.filter(part => part.target).length;
const MAX_BREATH = 10;
const EXPANSION = 4;
const RECOVERY = 3;

export class AkimichiDrill implements Minigame {
  readonly presentation = 'akimichi-track';
  readonly title = 'Circuito da expansão';
  readonly help = 'Derrube três fardos. Recupere fôlego entre as expansões e passe devagar pelas curvas.';
  done = false;
  score = 0;
  options: Minigame['options'];
  private section = 0;
  private breath = 8;
  private hits = 0;
  private last = '';
  private rollAge?: number;

  constructor(private player: Actor, private reduced: boolean) { this.options = this.choices(); }

  private choices() {
    return [
      { label: 'Avançar respirando', sub: `1 · Recupera até ${RECOVERY} de fôlego` },
      ...(this.breath >= EXPANSION ? [{ label: 'Expandir e rolar', sub: `2 · Gasta ${EXPANSION} de fôlego` }] : []),
    ];
  }

  choose(index: number) {
    if (this.done || !this.options?.[index]) return;
    const part = CIRCUIT[this.section];
    if (index === 1) {
      this.breath -= EXPANSION;
      this.rollAge = 0;
      if (part.target) this.hits++;
      this.last = part.target ? 'Fardo derrubado' : 'A roda perdeu impulso no desvio';
    } else {
      this.breath = Math.min(MAX_BREATH, this.breath + RECOVERY);
      this.rollAge = undefined;
      this.last = 'Recuperou o fôlego';
    }
    this.section++;
    if (this.section === CIRCUIT.length) {
      this.done = true;
      this.score = this.hits / HIT_GOAL;
      this.options = undefined;
    } else this.options = this.choices();
  }

  press() {}

  update(dt: number) {
    if (this.rollAge !== undefined) this.rollAge += dt;
  }

  status() {
    const part = CIRCUIT[this.section];
    const round = part ? `Trecho ${this.section + 1}/${CIRCUIT.length} · ${part.name} · ${part.target ? 'Alvo à frente' : 'Sem alvo'} · ` : '';
    return `${round}Fôlego ${this.breath}/${MAX_BREATH} · ${this.hits}/${HIT_GOAL} fardos` + (this.last ? ` · ${this.last}` : '');
  }

  render(g: G, w: number, h: number) {
    const compact = innerHeight <= 490 && innerWidth > innerHeight;
    const area = compact ? Math.round(w * .52) : w;
    const radius = Math.min(144, Math.floor(area / 2) - 12);
    const cx = Math.round(area / 2), feet = Math.max(79, Math.round(h * (compact ? .57 : .43)));
    const left = cx - radius, width = radius * 2;
    px(g, 0, 0, w, h, 'rgba(38,28,20,.56)');
    px(g, left - 3, feet - 72, width + 6, 101, '#3d3028');
    px(g, left - 1, feet - 70, width + 2, 97, '#ba935e');
    px(g, left + 2, feet - 67, width - 4, 91, '#56614c');
    const rolling = this.rollAge !== undefined && this.rollAge < .66;
    const active = Math.min(rolling ? this.section - 1 : this.section, CIRCUIT.length - 1);
    const part = CIRCUIT[active];
    const road = part.target ? '#bb9369' : '#928678';
    for (let i = 0; i < 6; i++) {
      const x = left + Math.round((i + .5) * width / 6);
      px(g, x - 6, feet - 56, 12, 5, i < this.section ? '#a4a478' : i === this.section ? '#f0cf86' : '#7a7c68');
    }
    px(g, left + 2, feet - 25, width - 4, 34, '#72614e');
    px(g, left + 2, feet - 24, width - 4, 30, road);
    for (let i = 0; i < 22; i++) {
      const x = left + 4 + (i * 29 + this.section * 41) % (width - 12);
      const y = feet - 20 + (i * 17) % 22;
      px(g, x, y, i % 3 + 2, 1, i % 3 ? '#9d7758' : '#dab287');
    }
    const target = cx + Math.round(radius * .48);
    const knocked = this.rollAge !== undefined && this.rollAge >= .48 && (rolling || this.done);
    if (part.target && !knocked) {
      ovalpx(g, target + 2, feet, 16, 4, '#896a51');
      px(g, target - 13, feet - 24, 25, 25, '#685042');
      px(g, target - 12, feet - 23, 23, 21, '#b88d57');
      for (const x of [target - 7, target + 5]) px(g, x, feet - 22, 2, 19, '#765948');
      px(g, target - 10, feet - 22, 19, 2, '#e2ba78');
    } else if (part.target) {
      for (let i = 0; i < 5; i++) px(g, target - 11 + i * 6, feet - (i % 3) * 4, 5, 2, '#deb576');
    } else {
      for (let i = 0; i < 4; i++) {
        const x = target - 14 + i * 9, y = feet - 9 + (i % 2) * 4;
        ovalpx(g, x, y, 6, 3, '#696153');
        px(g, x - 3, y - 2, 4, 2, '#ada08a');
      }
    }
    const start = cx - Math.round(radius * .49);
    if (rolling && this.rollAge !== undefined) {
      const progress = Math.min(1, this.rollAge / .6);
      const x = this.reduced ? start + (target - start) * .5 : start + (target - start) * progress;
      drawCombatEffect(g, { kind: 'expansion-roll', age: this.rollAge, duration: .76, side: 0, offset: 0 }, x, feet, 1, this.reduced);
    } else {
      drawActor(g, start, feet, this.player, 'right', -1, false, 'ready');
    }
    for (let i = 0; i < MAX_BREATH; i++) {
      px(g, cx - 40 + i * 8, feet + 14, 6, 5, i < this.breath ? '#eec57d' : '#745c4d');
    }
  }
}
