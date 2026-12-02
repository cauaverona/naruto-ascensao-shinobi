import type { Sfx } from '../audio';
import { NARA_LAST_STEP, naraCastResult, naraInReach, naraUnderCover, type NaraPost } from '../data/nara-crossing';
import { drawCombatEffect } from '../render/combat-effects';
import { makeRandom, ovalpx, poly, px, type G } from '../render/gfx';
import { drawActor, type Actor, type CombatPose } from '../render/sprites';
import type { Minigame } from './minigames';

type Sound = (kind: Sfx) => void;
type Frame = { x: number; y: number; w: number; h: number };

function fieldFrame(g: G, w: number, h: number, height: number): Frame {
  const compact = innerHeight <= 490 && innerWidth > innerHeight;
  const area = compact ? Math.round(w * .52) : w;
  const width = Math.min(area - 16, 324);
  if (compact) height = Math.min(Math.round(height * 1.25), h - 24);
  const center = compact ? .5 : h > w || h >= 300 ? .42 : .33;
  const frame = { x: Math.round((area - width) / 2), y: Math.max(8, Math.round(h * center - height / 2)), w: width, h: height };
  const { x, y } = frame;
  px(g, 0, 0, w, h, 'rgba(9,24,20,.57)');
  px(g, x - 4, y - 2, width + 8, height + 8, 'rgba(8,15,12,.72)');
  px(g, x - 3, y - 3, width + 6, height + 6, '#292721');
  px(g, x - 2, y - 2, width + 4, height + 4, '#b2945c');
  px(g, x, y, width, height, '#314239');
  for (const left of [x - 4, x + width - 4]) {
    for (const top of [y - 4, y + height - 4]) {
      px(g, left, top, 8, 8, '#2b3027');
      px(g, left + 1, top + 1, 6, 6, '#dcbd7e');
      px(g, left + 3, top + 3, 2, 2, '#785d3b');
    }
  }
  return frame;
}

function centerText(g: G, text: string, x: number, y: number, size: number, color: string) {
  g.save();
  g.font = '700 ' + size + 'px "Pixelify Sans", sans-serif';
  g.textAlign = 'center';
  g.fillStyle = color;
  g.fillText(text, x, y);
  g.restore();
}

export class NaraCrossingTrial implements Minigame {
  readonly presentation = 'nara-crossing';
  readonly title = 'Entre as sombras da ponte';
  done = false;
  score = 0;
  private step = 0;
  private shown = 0;
  options: Minigame['options'];
  private readonly scout: Actor = {
    role: 'player',
    look: { skin: 'Bronzeada', hair: 'Prateado', cut: 'Curto', coat: 'Musgo', trim: 'Azul' },
  };

  constructor(private post: NaraPost, private player: Actor, private reduced: boolean, private canCast: boolean) {
    this.options = this.choices();
  }

  get castStep() { return this.step; }
  get help() {
    return this.canCast
      ? 'Avance a travessia no seu ritmo. Lance quando a faixa azul estiver sob um pilar e ao alcance da sua sombra.'
      : 'Você pode observar a travessia. Recupere chakra antes de estender a sombra.';
  }

  private choices() {
    return [
      { label: this.step === NARA_LAST_STEP ? 'Repetir a travessia' : 'Observar mais um passo', sub: '1 · Sem custo' },
      ...(this.canCast ? [{ label: 'Estender a sombra', sub: '2 · Executar' }] : []),
    ];
  }

  choose(i: number) {
    if (this.done) return;
    if (i === 0) {
      this.step = this.step === NARA_LAST_STEP ? 0 : this.step + 1;
      if (this.reduced || this.step === 0) this.shown = this.step;
      this.options = this.choices();
    } else if (i === 1 && this.canCast) {
      this.shown = this.step;
      this.done = true;
      this.score = naraCastResult(this.post, this.step).passed ? 1 : 0;
      this.options = undefined;
    }
  }

  press() {}

  update(dt: number) {
    this.shown = Math.min(this.step, this.shown + dt * 5);
  }

  status() {
    if (this.done) return this.score ? 'Mensageiro imobilizado sob o pilar' : 'O mensageiro completou o passo';
    const range = naraInReach(this.post, this.step) ? 'Ao alcance' : 'Fora do alcance';
    const cover = naraUnderCover(this.step) ? 'Faixa azul sob o pilar' : 'Sem cobertura para abordar';
    return `${this.post.label} · Passo ${this.step + 1}/${NARA_LAST_STEP + 1} · ${range} · ${cover}`;
  }

  render(g: G, w: number, h: number) {
    const frame = fieldFrame(g, w, h, Math.min(116, Math.round(h * .52)));
    const interval = Math.floor((frame.w - 36) / 7);
    const left = frame.x + Math.round((frame.w - interval * 6) / 2);
    const feet = frame.y + frame.h - 27;
    const x = (step: number) => left + interval * step;
    px(g, frame.x + 4, feet - 20, frame.w - 8, 37, '#29575b');
    for (let i = 0; i < 10; i++) {
      const shimmerX = frame.x + 10 + (i % 5) * Math.floor((frame.w - 22) / 5) + (i >= 5 ? 7 : 0);
      px(g, shimmerX, feet + (i < 5 ? 10 : -15), 9, 1, '#528787');
      px(g, shimmerX + 4, feet + (i < 5 ? 12 : -13), 7, 1, '#396b6b');
    }
    px(g, x(0) - 10, feet - 8, interval * 6 + 20, 16, '#624731');
    for (let i = 0; i <= NARA_LAST_STEP; i++) {
      const cell = x(i);
      const color = naraUnderCover(i) ? '#49444c' : i % 2 ? '#99704c' : '#af8657';
      px(g, cell - 9, feet - 7, 18, 13, color);
      px(g, cell - 8, feet + 4, 16, 1, '#c4a470');
      if (naraInReach(this.post, i)) {
        px(g, cell - 9, feet + 7, 18, 2, '#b5a8d6');
      }
      if (naraUnderCover(i)) {
        px(g, cell - 7, feet - 16, 4, 11, '#40362b');
        px(g, cell + 4, feet - 16, 4, 11, '#40362b');
      }
      centerText(g, String(i + 1), cell, feet + 21, 11, '#e3d7bc');
    }
    const scoutX = x(this.shown);
    if (this.done && naraInReach(this.post, this.step)) {
      const playerX = x(this.post.lane);
      px(g, Math.min(playerX, scoutX), feet - 3, Math.abs(scoutX - playerX) + 1, 4, '#262138');
      if (this.score) ovalpx(g, scoutX, feet - 1, 10, 3, '#262138');
    }
    drawActor(g, x(this.post.lane), feet - 16, this.player, this.post.lane === 0 ? 'right' : 'left', -1);
    const moving = !this.reduced && this.shown < this.step;
    drawActor(g, scoutX, feet, this.scout, 'right', moving ? Math.floor(this.shown * 10) % 4 : -1);
    if (naraUnderCover(this.step)) {
      px(g, scoutX + 5, feet - 15, 8, 4, '#9fc9e2');
      px(g, scoutX + 6, feet - 15, 5, 1, '#e3ebeb');
    }
  }
}

function notches(g: G, x: number, y: number, results: readonly boolean[], count: number) {
  for (let i = 0; i < count; i++) {
    const left = x + i * 12 - (count - 1) * 6;
    px(g, left - 4, y - 1, 9, 7, '#1d2e27');
    px(g, left - 3, y, 7, 5, results[i] === undefined ? '#777e65' : results[i] ? '#d5dc95' : '#d58465');
  }
}

const SURFACES = [
  { label: 'À beira d’água', base: '#876446', shade: '#6a4e39', grit: '#b08b60', edge: '#497b74' },
  { label: 'Entre as raízes', base: '#98734e', shade: '#755238', grit: '#bd9665', edge: '#697747' },
  { label: 'No cascalho', base: '#9a825f', shade: '#6e6553', grit: '#c6ab81', edge: '#8b9374' },
] as const;
const STATIONS = ['Na curva do riacho', 'Sob o cedro velho', 'Na margem estreita', 'Na subida do abrigo'];
const MARKS = {
  patrol: 'Duas sandálias com o bico voltado para o fundo',
  turn: 'Duas sandálias com os bicos em sentidos opostos',
  paw: 'Pegadas pequenas com três dedos',
  drag: 'Um sulco comprido e irregular',
};
type Mark = keyof typeof MARKS;
const DISTRACTIONS = [['paw', 'drag'], ['turn', 'paw'], ['drag', 'turn'], ['paw', 'turn']] as const;

function footprint(g: G, x: number, y: number, unit: number, forward: boolean) {
  const step = (dx: number, row: number, w: number, color: string) =>
    px(g, x + dx * unit, y + (forward ? row : -row) * unit, w * unit, unit, color);
  step(-2, -4, 4, '#412f27');
  step(-3, -3, 6, '#412f27');
  step(-3, -2, 6, '#412f27');
  step(-2, -1, 4, '#412f27');
  step(-2, 0, 4, '#70523a');
  step(-1, 1, 3, '#412f27');
  step(-1, 2, 3, '#412f27');
  step(-2, 3, 4, '#dac294');
}

function trailSample(g: G, frame: Frame, surface: typeof SURFACES[number], mark: Mark, seed: number) {
  const { x, y, w, h } = frame;
  const random = makeRandom(seed);
  px(g, x, y, w, h, surface.base);
  for (let row = 0; row < h; row += 3) {
    const left = Math.round(4 + Math.sin(row * .16) * 2);
    px(g, x, y + row, left, 3, surface.edge);
    px(g, x + left, y + row, 2, 3, surface.shade);
    px(g, x + w - 4, y + row, 4, 3, surface.shade);
    px(g, x + 8 + random() * Math.max(3, w - 18), y + row, 3, 1, surface.grit);
  }
  for (let i = 0; i < Math.floor(w * h / 58); i++) {
    const pxX = x + 5 + Math.floor(random() * (w - 11));
    const pxY = y + Math.floor(random() * (h - 2));
    px(g, pxX, pxY, i % 3 ? 2 : 3, 1, i % 4 ? surface.grit : surface.shade);
  }
  if (surface === SURFACES[0]) {
    for (let step = 7; step < h - 3; step += 9) {
      px(g, x + 1, y + step, 3, 1, '#97b6a0');
      px(g, x + 3, y + step + 1, 5, 1, '#557d73');
    }
  } else if (surface === SURFACES[1]) {
    const edge = x + w;
    poly(g, [[edge - 3, y], [edge, y], [edge, y + 15], [edge - 7, y + 22], [edge - 13, y + 23], [edge - 6, y + 17]], '#533e32');
    px(g, edge - 6, y + 16, 4, 1, '#ce9c68');
    poly(g, [[x, y + h - 18], [x + 6, y + h - 10], [x + 12, y + h - 6], [x + 5, y + h - 7], [x, y + h - 12]], '#594632');
  } else {
    for (const [stoneX, stoneY] of [[x + 7, y + 9], [x + w - 7, y + h - 10], [x + 9, y + h - 9]]) {
      ovalpx(g, stoneX, stoneY, 4, 2, '#575950');
      px(g, stoneX - 2, stoneY - 1, 4, 1, '#c3bd99');
    }
  }

  const cx = Math.round(x + w / 2), cy = Math.round(y + h * .47);
  const unit = w >= 59 && h >= 78 ? 2 : 1;
  if (mark === 'patrol' || mark === 'turn') {
    footprint(g, cx - 4 * unit, cy + 7 * unit, unit, true);
    footprint(g, cx + 4 * unit, cy - 7 * unit, unit, mark === 'patrol');
  } else if (mark === 'paw') {
    for (const [dx, dy] of [[-4, 9], [4, -5], [-3, -15]]) {
      const stepX = cx + dx * unit, stepY = cy + dy * unit;
      ovalpx(g, stepX, stepY + 2 * unit, 3 * unit, 2 * unit, '#50392e');
      for (const offset of [-3, 0, 3]) px(g, stepX + offset * unit - 1, stepY - 2 * unit, 2 * unit, 2 * unit, '#50392e');
    }
  } else {
    for (let i = -13; i < 16; i++) {
      const left = cx + Math.round(Math.sin(i * .19) * 5);
      px(g, left, cy + i, 3, 1, '#513c32');
      px(g, left + 3, cy + i, 2, 1, surface.grit);
    }
  }
}

export class WoodsTrackingTrial implements Minigame {
  readonly presentation = 'woods-tracks';
  title = 'Na pista da patrulha';
  help = 'Siga as duas marcas de sandália voltadas para o fundo. Acerte 3 dos 4 trechos.';
  done = false;
  score = 0;
  options: Minigame['options'];
  private round = 0;
  private marks: Mark[] = [];
  private results: boolean[] = [];
  private selected: number | null = null;

  constructor(private random: () => number, private sound: Sound) { this.setTrail(); }

  get actionLabel() { return this.selected === null || this.done ? '' : 'Próximo trecho · E'; }

  private setTrail() {
    this.marks = [...DISTRACTIONS[this.round]];
    this.marks.splice(Math.floor(this.random() * 3), 0, 'patrol');
    this.options = this.marks.map((mark, i) => ({ label: String(i + 1), sub: SURFACES[i].label, detail: MARKS[mark] }));
  }

  choose(i: number) {
    if (!this.options || !this.marks[i]) return;
    this.selected = i;
    const correct = this.marks[i] === 'patrol';
    this.results.push(correct);
    this.sound(correct ? 'tick' : 'back');
    this.options = undefined;
    if (this.results.length === STATIONS.length) {
      this.score = this.results.filter(Boolean).length / STATIONS.length;
      this.done = true;
    }
  }

  press(down: boolean) {
    if (!down || this.selected === null || this.done) return;
    this.selected = null;
    this.round++;
    this.setTrail();
  }

  update() {}

  status() {
    if (this.selected === null) return STATIONS[this.round] + ' · Trecho ' + (this.round + 1) + '/4';
    return this.results.at(-1) ? 'Rastro confirmado' : 'Rastro errado. Observe a trilha destacada.';
  }

  render(g: G, w: number, h: number) {
    const frame = fieldFrame(g, w, h, Math.min(130, Math.round(h * .46)));
    const size = Math.floor((frame.w - 24) / 3);
    const height = frame.h - 30;
    const left = frame.x + Math.round((frame.w - (size * 3 + 12)) / 2);
    for (let i = 0; i < this.marks.length; i++) {
      const x = left + i * (size + 6), y = frame.y + 10;
      const mark = this.marks[i];
      const result = this.selected === null ? '#9b9767' : mark === 'patrol' ? '#e7d78d' : i === this.selected ? '#dd9c77' : '#72785c';
      px(g, x - 1, y - 1, size + 2, height + 2, result);
      trailSample(g, { x, y, w: size, h: height }, SURFACES[i], mark, 41 + this.round * 239 + i * 33);
      if (this.selected !== null && mark !== 'patrol') px(g, x, y, size, height, 'rgba(22,23,20,.39)');
      const center = x + Math.round(size / 2);
      px(g, center - 8, y + height - 6, 17, 16, '#292e25');
      px(g, center - 7, y + height - 5, 15, 14, result);
      centerText(g, String(i + 1), center, y + height + 5, 11, '#302f26');
    }
    notches(g, frame.x + Math.round(frame.w / 2), frame.y + frame.h - 8, this.results, STATIONS.length);
  }
}

const THROWS = [
  { windup: 0.75, flight: 1.24 },
  { windup: 0.93, flight: 1.12 },
  { windup: 0.66, flight: 1.05 },
  { windup: 0.82, flight: 0.98 },
  { windup: 0.68, flight: 0.94 },
];
const OPENS = 0.54;
const CLOSES = 0.96;
type Dodge = 'cedo' | 'tarde' | 'troca';

function practiceLog(g: G, x: number, y: number) {
  ovalpx(g, x, y, 13, 4, '#253731');
  px(g, x - 12, y - 10, 18, 8, '#503e32');
  px(g, x - 11, y - 9, 17, 6, '#a06d49');
  px(g, x - 10, y - 8, 14, 1, '#d49b63');
  ovalpx(g, x + 6, y - 6, 5, 4, '#503e32');
  ovalpx(g, x + 6, y - 6, 4, 3, '#dfbc80');
  ovalpx(g, x + 6, y - 6, 2, 1, '#916541');
}

export class WoodsSubstitutionTrial implements Minigame {
  readonly presentation = 'woods-kawarimi';
  title = 'Kawarimi na clareira';
  help = 'Espere o saco de treino entrar na faixa dourada. Use E, Espaço ou o botão para trocar. Acerte 3 de 5.';
  done = false;
  score = 0;
  private phase: 'ready' | 'throw' | 'result' = 'ready';
  private elapsed = 0;
  private results: Dodge[] = [];
  private signaled = false;

  constructor(private player: Actor, private mentor: Actor, private art: HTMLCanvasElement,
    private reduced: boolean, private sound: Sound) {}

  get actionLabel() {
    if (this.phase === 'throw') return 'Usar Kawarimi · E';
    return this.results.length ? 'Preparar próxima troca · E' : 'Preparar primeira troca · E';
  }

  private get setup() { return THROWS[Math.min(THROWS.length - 1, this.results.length)]; }
  private get progress() { return (this.elapsed - this.setup.windup) / this.setup.flight; }

  private finish(result: Dodge) {
    this.phase = 'result';
    this.elapsed = 0;
    this.results.push(result);
    this.sound(result === 'troca' ? 'chakra' : 'impact');
    if (this.results.length === THROWS.length) {
      this.done = true;
      this.score = this.results.filter(value => value === 'troca').length / THROWS.length;
    }
  }

  press(down: boolean) {
    if (!down || this.done) return;
    if (this.phase !== 'throw') {
      this.elapsed = 0;
      this.signaled = false;
      this.phase = 'throw';
      this.sound('strike');
      return;
    }
    this.finish(this.progress < OPENS ? 'cedo' : this.progress > CLOSES ? 'tarde' : 'troca');
  }

  update(dt: number) {
    this.elapsed += dt;
    if (this.phase !== 'throw') return;
    if (!this.signaled && this.progress >= OPENS) {
      this.signaled = true;
      this.sound('tick');
    }
    if (this.progress >= 1) this.finish('tarde');
  }

  status() {
    const round = Math.min(this.results.length + 1, THROWS.length);
    if (this.phase === 'ready') return 'Troca 1/5 · Prepare-se';
    if (this.phase === 'result') {
      const result = this.results.at(-1);
      const verdict = result === 'troca' ? 'Troca limpa' : result === 'cedo' ? 'Cedo demais' : 'Atrasou';
      return verdict + ' · ' + this.results.length + '/5';
    }
    return 'Troca ' + round + '/5 · ' + (this.progress < 0 ? 'Iori ergueu o braço'
      : this.progress < OPENS ? 'Espere o saco se aproximar' : this.progress <= CLOSES ? 'Agora!' : 'A janela fechou');
  }

  render(g: G, w: number, h: number) {
    const frame = fieldFrame(g, w, h, Math.min(143, Math.round(h * .49)));
    const fieldHeight = frame.h - 25;
    const { x, y } = frame;
    const zoom = frame.w >= 200 ? 2 : 1;
    const sourceWidth = Math.round(frame.w / zoom), sourceHeight = Math.round(fieldHeight / zoom);
    g.drawImage(this.art, 596 - Math.floor(sourceWidth / 2), 153 - Math.round(sourceHeight * .84),
      sourceWidth, sourceHeight, x, y, frame.w, fieldHeight);
    px(g, x, y, frame.w, fieldHeight, 'rgba(15,28,24,.33)');
    const center = x + Math.round(frame.w / 2), feet = y + Math.round(fieldHeight * .84);
    const spread = Math.round(frame.w * .23);
    const left = center - spread, right = center + spread;
    // A faixa no chão marca onde a troca deve ocorrer.
    ovalpx(g, right, feet + 1, 12, 4, '#766249');
    px(g, right - 13, feet + 2, 27, 1, '#d8b774');

    const result = this.phase === 'result' ? this.results.at(-1) : undefined;
    const swapped = result === 'troca';
    const flying = this.phase === 'throw' && this.progress >= 0;
    const mentorPose: CombatPose = this.phase === 'throw' ? flying ? 'throw' : 'windup' : 'ready';
    const playerPose: CombatPose = result === 'tarde' ? 'hurt' : swapped ? 'dodge' : 'ready';
    drawActor(g, left, feet, this.mentor, 'right', -1, false, mentorPose);
    if (swapped) {
      practiceLog(g, right, feet);
      drawActor(g, center + Math.round(spread * .17), feet + 2, this.player, 'left', -1, false, playerPose);
      if (this.elapsed < .84) {
        drawCombatEffect(g, { kind: 'smoke', side: 0, age: this.elapsed, duration: .84, offset: 0 }, right, feet, 1, this.reduced);
        drawCombatEffect(g, { kind: 'smoke', side: 1, age: this.elapsed, duration: .76, offset: 0 }, center, feet + 2, .8, this.reduced);
      }
    } else {
      drawActor(g, right, feet, this.player, 'left', -1, false, playerPose);
      if (result && this.elapsed < .54) {
        drawCombatEffect(g, { kind: result === 'cedo' ? 'fizzle' : 'impact', side: 1, age: this.elapsed, duration: .54, offset: 0 },
          right, feet, 1, this.reduced);
      }
    }
    if (flying) {
      const p = Math.min(1, this.progress);
      const bagX = left + 10 + p * (right - left - 10);
      const bagY = feet - 21 - Math.sin(p * Math.PI) * (this.reduced ? 5 : 11);
      if (!this.reduced) {
        px(g, bagX - 11, bagY, 6, 1, '#dcc390');
        px(g, bagX - 6, bagY - 2, 4, 1, '#eddfb1');
      }
      ovalpx(g, bagX, bagY, 5, 4, '#493629');
      ovalpx(g, bagX, bagY, 4, 3, '#c3915e');
      px(g, bagX + 1, bagY - 2, 1, 4, '#eed3a2');
    }
    this.drawTiming(g, frame);
  }

  private drawTiming(g: G, frame: Frame) {
    const width = Math.min(184, frame.w - 20), left = frame.x + Math.round((frame.w - width) / 2);
    const y = frame.y + frame.h - 19;
    px(g, left - 2, y - 2, width + 4, 9, '#202923');
    px(g, left, y, width, 5, '#5f6d59');
    const start = left + Math.round(width * OPENS), end = left + Math.round(width * CLOSES);
    px(g, start, y, end - start, 5, '#d6ab59');
    px(g, start, y, end - start, 1, '#f7e1a1');
    if (this.phase === 'throw') {
      const needle = left + Math.round(Math.max(0, Math.min(1, this.progress)) * width);
      px(g, needle - 2, y - 3, 5, 11, '#293229');
      px(g, needle - 1, y - 2, 3, 9, '#fbf0c9');
    }
    notches(g, frame.x + Math.round(frame.w / 2), y + 10, this.results.map(value => value === 'troca'), THROWS.length);
  }
}
