// Combate estratégico por turnos (seção 15). Lógica pura, sem DOM.
// Cada rodada os dois lados escolhem a ação às cegas; a ordem de execução vem da iniciativa.
// Distância em três zonas, clones ilusórios, substituição oculta, disfarce, defesa, foco de chakra
// e armas com estoque. A IA recebe só informação pública (ver ai.ts).
import { DUEL_STYLES } from './styles';
import { Rng } from '../core/rng';
import { COPYING_ALLOWED, JUTSUS, SHARINGAN_READING, castChance, type Jutsu } from '../data/jutsus';
import { INSECT_LIMIT, senjuBreathRecovery } from '../data/clan-techniques';
import { maxVitals, type StatBlock } from '../data/stats';
import type { Personality, SpriteRole, Look } from '../data/characters';

export type Zone = 0 | 1 | 2;
export type Action =
  | { type: 'taijutsu'; heavy?: boolean } | { type: 'kunai' } | { type: 'shuriken' }
  | { type: 'advance' } | { type: 'retreat' } | { type: 'defend' } | { type: 'focus' }
  | { type: 'jutsu'; id: string } | { type: 'yield' };

export interface Status {
  clones: number;
  /** Substituição preparada. Oculta do adversário. */
  substitution: boolean;
  disguised: boolean;
  defending: boolean;
  focused: boolean;
  chilled: boolean;
  iceGuard?: { capacity: number; expires: number };
  kaiten?: { capacity: number };
  rootedUntil?: number;
  silencedUntil?: number;
  focusLockedUntil?: number;
  exposedUntil?: number;
  liquefiedUntil?: number;
  blurredUntil?: number;
  sharingan?: { tomoe: 2 | 3; expires: number };
  /** Atrás do adversário depois de uma substituição: próximo golpe é crítico. */
  behind: boolean;
}

export interface Fighter {
  id: string;
  name: string;
  side: 0 | 1;
  role: SpriteRole;
  look?: Look;
  stats: StatBlock;
  hp: number; hpMax: number;
  chakra: number; chakraMax: number;
  stamina: number; staminaMax: number;
  jutsus: Record<string, number>;
  items: { kunai: number; shuriken: number };
  insects?: number;
  insectCapacity?: number;
  companion?: { name: string; bond: number };
  sharinganTier?: 2 | 3;
  readingLanded: boolean;
  sawAttack: boolean;
  observedTechniques: string[];
  damageReduction: number;
  status: Status;
  /** Multiplicador de dano (dificuldade). */
  power: number;
  personality?: Personality;
  /** Técnicas do adversário que este lutador já viu funcionar. */
  knowledge: string[];
  /** Usos de cada técnica nesta luta (para treino depois). */
  used: Record<string, number>;
}

export interface Battle {
  fighters: [Fighter, Fighter];
  distance: Zone;
  round: number;
  maxRounds: number;
  rng: number;
  over: null | { winner: 0 | 1; reason: 'ko' | 'yield' | 'time' };
  /** O que cada lado mostrou publicamente na última ação. */
  lastPublic: [string, string];
}

export type Ev =
  | { t: 'act'; who: number; label: string }
  | { t: 'move'; who: number; distance: Zone; dash?: boolean }
  | { t: 'throw'; who: number; weapon: 'kunai' | 'shuriken' }
  | { t: 'strike'; who: number }
  | { t: 'hit'; who: number; amount: number; crit: boolean; guarded: boolean }
  | { t: 'miss'; who: number }
  | { t: 'clone-pop'; who: number }
  | { t: 'substitute'; who: number }
  | { t: 'clones'; who: number; count: number }
  | { t: 'disguise'; who: number }
  | { t: 'reveal'; who: number }
  | { t: 'seals'; who: number }
  | { t: 'technique'; who: number; jutsu: string }
  | { t: 'fail'; who: number; jutsu: string }
  | { t: 'chill' | 'disrupt'; who: number }
  | { t: 'ice-block'; who: number; amount: number }
  | { t: 'kaiten-block'; who: number; amount: number }
  | { t: 'root' | 'silence' | 'exposed' | 'dispel'; who: number }
  | { t: 'swarm-regroup'; who: number }
  | { t: 'liquid-impact' | 'blur'; who: number }
  | { t: 'resist-illusion'; who: number }
  | { t: 'tenketsu'; who: number; drained: number }
  | { t: 'observe-jutsu'; who: number; id: string }
  | { t: 'stamina-recovery'; who: number; amount: number }
  | { t: 'focus'; who: number; amount: number }
  | { t: 'recover'; who: number; amount: number }
  | { t: 'defend'; who: number }
  | { t: 'counter'; who: number; amount: number }
  | { t: 'text'; text: string }
  | { t: 'end'; winner: number; reason: string };

export function freshStatus(): Status {
  return { clones: 0, substitution: false, disguised: false, defending: false, focused: false, chilled: false, behind: false };
}

export interface FighterInput {
  id: string; name: string; role: SpriteRole; look?: Look; stats: StatBlock; jutsus: Record<string, number>;
  items?: { kunai: number; shuriken: number }; vitals?: { hp: number; chakra: number; stamina: number };
  power?: number; personality?: Personality; damageReduction?: number;
  companion?: Fighter['companion'];
  sharinganTier?: 2 | 3;
  insectCapacity?: number;
}

export function makeFighter(input: FighterInput, side: 0 | 1): Fighter {
  const stats = Object.fromEntries(Object.entries(input.stats).map(([k, v]) => [k, Math.floor(v)])) as StatBlock;
  const m = maxVitals(stats);
  const insectCapacity = Object.keys(input.jutsus).some(id => JUTSUS[id]?.insectCost)
    ? Math.max(0, Math.min(INSECT_LIMIT, Math.floor(input.insectCapacity ?? INSECT_LIMIT))) : undefined;
  return {
    id: input.id, name: input.name, side, role: input.role, look: input.look, stats,
    hp: input.vitals?.hp ?? m.hp, hpMax: m.hp, chakra: input.vitals?.chakra ?? m.chakra, chakraMax: m.chakra,
    stamina: input.vitals?.stamina ?? m.stamina, staminaMax: m.stamina,
    jutsus: { ...input.jutsus }, items: { ...(input.items ?? { kunai: 6, shuriken: 10 }) }, status: freshStatus(),
    insects: insectCapacity, insectCapacity, companion: input.companion,
    sharinganTier: input.sharinganTier, readingLanded: false, sawAttack: false, observedTechniques: [],
    damageReduction: input.damageReduction ?? 0, power: input.power ?? 1, personality: input.personality, knowledge: [], used: {},
  };
}

export function startBattle(a: Fighter, b: Fighter, seed: number, distance: Zone = 1, maxRounds = 14): Battle {
  return { fighters: [a, b], distance, round: 0, maxRounds, rng: seed >>> 0, over: null, lastPublic: ['', ''] };
}

export const STAMINA_COST: Record<string, number> = { taijutsu: 4, kunai: 2, shuriken: 2, advance: 2, retreat: 2, defend: 0, focus: 0, jutsu: 0, yield: 0 };

/** Ações válidas no estado atual (usado pela interface e pela IA). */
function recoveryUnavailable(me: Fighter, id: string) {
  if (me.used[id]) return 'Já usada neste duelo';
  if (me.hp >= me.hpMax) return 'PV cheios';
}

function techniqueUnavailable(b: Battle, me: Fighter, j: Jutsu) {
  if (me.status.silencedUntil && j.chakraCost) return 'Fluxo de chakra interrompido';
  if (j.effect === 'kaiten' && me.status.rootedUntil) return 'Giro bloqueado pela sombra';
  if (b.distance < j.range[0] || b.distance > j.range[1]) return 'Fora do alcance';
  if ((j.effect === 'substitution' && me.status.substitution) || (j.effect === 'disguise' && me.status.disguised)
    || (j.effect === 'ice-guard' && me.status.iceGuard)) return 'Já está ativo';
  if (me.chakra < j.chakraCost) return 'Chakra insuficiente';
  if (me.stamina < j.staminaCost) return 'Fôlego insuficiente';
  if (j.healthCost && me.hp <= j.healthCost) return 'PV insuficientes';
  if (j.shurikenCost && me.items.shuriken < j.shurikenCost) return 'Sem shuriken';
  if (j.insectCost && (me.insects ?? 0) < j.insectCost) return me.insectCapacity === 0 ? 'Colônia em reconhecimento' : 'Reagrupe o enxame';
  if (j.needsCompanion && !me.companion) return 'Companheiro indisponível';
  if (j.onHit === 'close' && me.status.rootedUntil) return 'Preso pela sombra';
  if (j.effect === 'recovery') return recoveryUnavailable(me, j.id);
  if (j.effect === 'stamina-recovery' && (me.used[j.id] || me.stamina >= me.staminaMax))
    return me.used[j.id] ? 'Já usada neste duelo' : 'Fôlego cheio';
  if (j.effect === 'liquefy' && me.status.liquefiedUntil) return 'Já está ativo';
  if (j.effect === 'sharingan') {
    if (!me.sharinganTier) return 'Visão de padrões indisponível';
    if (me.status.sharingan) return 'Já está ativo';
  }
  const foe = b.fighters[me.side === 0 ? 1 : 0];
  if (j.effect === 'dispel' && !foe.status.clones && !foe.status.disguised) return 'Sem clones ou disfarce visível';
  if (j.targetHpRatio !== undefined && foe.hp / foe.hpMax > j.targetHpRatio) return 'O rival ainda tem PV demais';
}

export function available(b: Battle, side: 0 | 1): { action: Action; ok: boolean; why?: string }[] {
  const me = b.fighters[side];
  const out: { action: Action; ok: boolean; why?: string }[] = [];
  const rooted = !!me.status.rootedUntil;
  const silenced = !!me.status.silencedUntil;
  const focusLocked = !!me.status.focusLockedUntil;
  const movementBlocked = 'Preso pela sombra';
  out.push({ action: { type: 'taijutsu' }, ok: !rooted || b.distance === 0 || me.status.behind, why: movementBlocked });
  out.push({ action: { type: 'kunai' }, ok: me.items.kunai > 0, why: 'Sem kunai' });
  out.push({ action: { type: 'shuriken' }, ok: me.items.shuriken > 0, why: 'Sem shuriken' });
  out.push({ action: { type: 'advance' }, ok: !rooted && b.distance > 0, why: rooted ? movementBlocked : 'Já está colado' });
  out.push({ action: { type: 'retreat' }, ok: !rooted && b.distance < 2, why: rooted ? movementBlocked : 'Distância máxima' });
  out.push({ action: { type: 'defend' }, ok: true });
  out.push({ action: { type: 'focus' }, ok: !silenced && !focusLocked && (me.chakra < me.chakraMax || (me.insects !== undefined && me.insects < (me.insectCapacity ?? INSECT_LIMIT))),
    why: silenced ? 'Fluxo de chakra interrompido' : focusLocked ? 'Tenketsus bloqueados'
      : me.insectCapacity === 0 ? 'Chakra cheio · Colônia em reconhecimento'
        : me.insects === undefined ? 'Chakra cheio' : 'Chakra e enxame completos' });
  for (const id of Object.keys(me.jutsus)) {
    const j = JUTSUS[id];
    if (!j || !['academia', 'classico'].includes(j.era)) continue;
    const why = techniqueUnavailable(b, me, j);
    out.push({ action: { type: 'jutsu', id }, ok: !why, why });
  }
  return out;
}

export function actionLabel(a: Action): string {
  switch (a.type) {
    case 'taijutsu': return 'Taijutsu';
    case 'kunai': return 'Kunai';
    case 'shuriken': return 'Shuriken';
    case 'advance': return 'Avançar';
    case 'retreat': return 'Recuar';
    case 'defend': return 'Defender';
    case 'focus': return 'Concentrar chakra';
    case 'yield': return 'Render-se';
    case 'jutsu': return JUTSUS[a.id]?.name ?? a.id;
  }
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** Resolve uma rodada completa. Muta a batalha e devolve os eventos para a apresentação. */
export function resolveRound(b: Battle, actions: [Action, Action]): Ev[] {
  if (b.over) return [];
  const rng = new Rng(b.rng);
  const ev: Ev[] = [];
  b.round += 1;
  const init = b.fighters.map((f, i) => f.stats.Velocidade + rng.next() * 3 - (actions[i].type === 'focus' ? 2 : 0) - (f.status.chilled ? 2 : 0));
  const order: (0 | 1)[] = init[0] >= init[1] ? [0, 1] : [1, 0];
  const priority = actions.map((action, i) => {
    if (action.type === 'defend') return true;
    if (action.type !== 'jutsu') return false;
    const technique = JUTSUS[action.id];
    const fighter = b.fighters[i];
    return technique?.effect === 'kaiten' && Object.hasOwn(fighter.jutsus, action.id)
      && !techniqueUnavailable(b, fighter, technique);
  });
  if (priority[order[1]] && !priority[order[0]]) order.reverse();
  b.fighters.forEach((f, i) => {
    f.status.focused = actions[i].type === 'focus' && !f.status.silencedUntil && !f.status.focusLockedUntil;
    f.status.chilled = false;
  });

  for (const side of order) {
    if (b.over) break;
    act(b, side, actions[side], rng, ev);
  }
  for (const f of b.fighters) {
    f.status.focused = false;
    f.status.defending = false;
    if (f.status.kaiten) delete f.status.kaiten;
    if (f.status.iceGuard && b.round >= f.status.iceGuard.expires) delete f.status.iceGuard;
    if (f.status.sharingan && b.round >= f.status.sharingan.expires) delete f.status.sharingan;
    for (const status of ['rootedUntil', 'silencedUntil', 'focusLockedUntil', 'exposedUntil', 'liquefiedUntil', 'blurredUntil'] as const) {
      if ((f.status[status] ?? Infinity) <= b.round) delete f.status[status];
    }
    f.stamina = Math.min(f.staminaMax, f.stamina + 1);
  }
  if (!b.over && b.round >= b.maxRounds) {
    const [p, q] = b.fighters.map((f) => f.hp / f.hpMax);
    b.over = { winner: p >= q ? 0 : 1, reason: 'time' };
    ev.push({ t: 'end', winner: b.over.winner, reason: 'time' });
  }
  b.rng = rng.state;
  return ev;
}

function act(b: Battle, side: 0 | 1, a: Action, rng: Rng, ev: Ev[]) {
  const me = b.fighters[side];
  const foe = b.fighters[side === 0 ? 1 : 0];
  const approach = a.type === 'taijutsu' && b.distance === 2 && !me.status.behind;
  const label = approach ? 'Aproximação' : a.type === 'taijutsu' ? DUEL_STYLES[me.id]?.strike ?? actionLabel(a) : actionLabel(a);
  ev.push({ t: 'act', who: side, label });
  if (me.status.rootedUntil && (a.type === 'advance' || a.type === 'retreat'
    || (a.type === 'taijutsu' && b.distance > 0 && !me.status.behind))) {
    ev.push({ t: 'text', text: `${me.name} está preso pela sombra.` });
    return;
  }
  if ((me.status.silencedUntil || me.status.focusLockedUntil) && a.type === 'focus') {
    ev.push({ t: 'text', text: `${me.name} perdeu a concentração de chakra.` });
    return;
  }
  if ((a.type === 'advance' && b.distance === 0) || (a.type === 'retreat' && b.distance === 2)) {
    ev.push({ t: 'text', text: a.type === 'advance' ? 'Os lutadores já estão frente a frente.' : 'Os lutadores já estão na distância máxima.' });
    b.lastPublic[side] = '';
    return;
  }
  const heavy = !approach && a.type === 'taijutsu' && a.heavy === true;
  const cost = (STAMINA_COST[approach ? 'advance' : a.type] ?? 0) + (heavy ? 2 : 0);
  const exhausted = me.stamina < cost;
  me.stamina = Math.max(0, me.stamina - cost);
  if (a.type !== 'jutsu') me.used[a.type] = (me.used[a.type] ?? 0) + 1;

  switch (a.type) {
    case 'yield':
      b.over = { winner: foe.side, reason: 'yield' };
      ev.push({ t: 'end', winner: foe.side, reason: 'yield' });
      return;
    case 'advance':
      b.distance = (b.distance - 1) as Zone;
      ev.push({ t: 'move', who: side, distance: b.distance });
      b.lastPublic[side] = 'move';
      return;
    case 'retreat':
      b.distance = (b.distance + 1) as Zone;
      ev.push({ t: 'move', who: side, distance: b.distance });
      b.lastPublic[side] = 'move';
      return;
    case 'defend':
      me.status.defending = true;
      me.stamina = Math.min(me.staminaMax, me.stamina + 4);
      ev.push({ t: 'defend', who: side });
      b.lastPublic[side] = 'defend';
      return;
    case 'focus': {
      const amount = Math.min(me.chakraMax - me.chakra, Math.max(3, Math.round(me.chakraMax * 0.28)));
      me.chakra += amount;
      me.stamina = Math.min(me.staminaMax, me.stamina + 2);
      if (amount > 0) ev.push({ t: 'focus', who: side, amount });
      if (me.insects !== undefined && me.insects < (me.insectCapacity ?? INSECT_LIMIT)) {
        me.insects++;
        ev.push({ t: 'swarm-regroup', who: side });
      }
      b.lastPublic[side] = 'focus';
      return;
    }
    case 'jutsu':
      castJutsu(b, side, a.id, rng, ev);
      return;
    case 'taijutsu': {
      if (approach) {
        b.distance = 1;
        ev.push({ t: 'move', who: side, distance: 1, dash: true });
        b.lastPublic[side] = 'move';
        return;
      }
      let dash = false;
      if (b.distance > 0) { dash = true; b.distance = 0; ev.push({ t: 'move', who: side, distance: 0, dash: true }); }
      ev.push({ t: 'strike', who: side });
      const base = (3 + me.stats.Força * 1.1 + me.stats.Taijutsu * 1.3 + rng.int(0, 3))
        * (heavy ? (foe.status.defending ? 0.82 : 1.55) : 1);
      attack(b, side, 'taijutsu', base * (dash ? 0.8 : 1) * (exhausted ? 0.6 : 1), 0.82, rng, ev);
      b.lastPublic[side] = 'attack';
      return;
    }
    case 'kunai': {
      me.items.kunai -= 1;
      if (b.distance === 0) {
        ev.push({ t: 'strike', who: side });
        attack(b, side, 'kunai', (4 + me.stats.Bukijutsu * 1.1 + rng.int(0, 3)) * (exhausted ? 0.6 : 1), 0.8, rng, ev);
      } else {
        ev.push({ t: 'throw', who: side, weapon: 'kunai' });
        attack(b, side, 'kunai', (4 + me.stats.Bukijutsu * 1.25 + rng.int(0, 3)) * (exhausted ? 0.6 : 1), b.distance === 1 ? 0.78 : 0.66, rng, ev);
      }
      b.lastPublic[side] = 'attack';
      return;
    }
    case 'shuriken': {
      me.items.shuriken -= 1;
      ev.push({ t: 'throw', who: side, weapon: 'shuriken' });
      attack(b, side, 'shuriken', (2.5 + me.stats.Bukijutsu * 0.8 + rng.int(0, 2)) * (exhausted ? 0.6 : 1), [0.6, 0.74, 0.84][b.distance], rng, ev);
      b.lastPublic[side] = 'attack';
      return;
    }
  }
}

function castJutsu(b: Battle, side: 0 | 1, id: string, rng: Rng, ev: Ev[]) {
  const me = b.fighters[side];
  const foe = b.fighters[side === 0 ? 1 : 0];
  const j = JUTSUS[id];
  const mastery = me.jutsus[id];
  if (!j || mastery === undefined) return;
  const blocked = techniqueUnavailable(b, me, j);
  if (blocked) { ev.push({ t: 'text', text: `${j.name} · ${blocked}.` }); return; }
  me.chakra -= j.chakraCost;
  me.stamina -= j.staminaCost;
  me.hp -= j.healthCost ?? 0;
  me.items.shuriken -= j.shurikenCost ?? 0;
  if (j.insectCost && me.insects !== undefined) me.insects -= j.insectCost;
  me.used[id] = (me.used[id] ?? 0) + 1;
  if (j.exposesUser) {
    me.status.exposedUntil = b.round + 1;
    ev.push({ t: 'exposed', who: side });
  }
  if (j.effect === 'guard-break') {
    ev.push({ t: 'technique', who: side, jutsu: id });
    attack(b, side, 'taijutsu', (j.power ?? 9) + me.stats[j.attackStat ?? 'Taijutsu'] + Math.floor(mastery / 20), 0.84, rng, ev, undefined, 0.8);
    b.lastPublic[side] = 'attack';
    return;
  }
  if (j.shurikenCost) {
    ev.push({ t: 'technique', who: side, jutsu: id });
    attack(b, side, 'shuriken', (j.power ?? 9) + me.stats.Bukijutsu + Math.floor(mastery / 25), 0.83, rng, ev, j.onHit);
    b.lastPublic[side] = 'attack';
    return;
  }
  if (j.effect === 'kaiten') {
    me.status.kaiten = { capacity: 10 + Math.floor(mastery / 10) };
    ev.push({ t: 'technique', who: side, jutsu: id });
    b.lastPublic[side] = 'defend';
    return;
  }
  ev.push({ t: 'seals', who: side });
  b.lastPublic[side] = 'seals';
  if (j.effect === 'recovery') {
    const capacity = 8 + Math.floor(mastery / 15) + Math.floor(me.stats['Ninjutsu médico'] / 2);
    const amount = Math.min(me.hpMax - me.hp, capacity, 18);
    me.hp += amount;
    ev.push({ t: 'recover', who: side, amount });
    return;
  }
  if (j.effect === 'stamina-recovery') {
    const amount = Math.min(senjuBreathRecovery(mastery), me.staminaMax - me.stamina);
    me.stamina += amount;
    ev.push({ t: 'stamina-recovery', who: side, amount });
    return;
  }
  if (j.effect === 'ice-guard') {
    me.status.iceGuard = { capacity: 10 + Math.floor(mastery / 20), expires: b.round + 1 };
    ev.push({ t: 'technique', who: side, jutsu: id });
    return;
  }
  if (j.effect === 'liquefy') {
    me.status.liquefiedUntil = b.round + 1;
    ev.push({ t: 'technique', who: side, jutsu: id });
    return;
  }
  if (j.effect === 'sharingan' && me.sharinganTier) {
    me.status.sharingan = { tomoe: me.sharinganTier, expires: b.round + 2 };
    ev.push({ t: 'technique', who: side, jutsu: id });
    return;
  }
  if (j.effect === 'dispel') {
    foe.status.clones = 0;
    foe.status.disguised = false;
    ev.push({ t: 'technique', who: side, jutsu: id }, { t: 'dispel', who: foe.side });
    return;
  }
  if (!rng.chance(castChance(mastery, me.stats['Controle de chakra'], j.rank))) {
    ev.push({ t: 'fail', who: side, jutsu: id });
    return;
  }
  if (foe.status.sharingan?.tomoe === 3 && COPYING_ALLOWED.has(id)
    && !Object.hasOwn(foe.jutsus, id) && !foe.observedTechniques.includes(id)) {
    foe.observedTechniques.push(id);
    ev.push({ t: 'observe-jutsu', who: foe.side, id });
  }
  if (j.effect === 'clones') {
    const count = (id === 'kage-bunshin' ? 2 : 1) + (mastery >= 45 ? 1 : 0) + (mastery >= 80 ? 1 : 0);
    me.status.clones = count;
    ev.push({ t: 'clones', who: side, count });
    b.lastPublic[side] = 'clones';
  } else if (j.effect === 'substitution') {
    // Oculto: o adversário só vê os selos.
    me.status.substitution = true;
  } else if (j.effect === 'disguise') {
    me.status.disguised = true;
    ev.push({ t: 'disguise', who: side });
    b.lastPublic[side] = 'disguise';
  } else if (j.effect === 'damage') {
    ev.push({ t: 'technique', who: side, jutsu: id });
    if (j.scattersClone && foe.status.clones > 0) {
      foe.status.clones--;
      ev.push({ t: 'clone-pop', who: foe.side });
    }
    const cooperation = j.needsCompanion && me.companion ? Math.floor(me.companion.bond / 20) : 0;
    const reserve = j.reservePower && me.stamina >= j.reservePower.remaining ? j.reservePower.bonus : 0;
    if (reserve) ev.push({ t: 'text', text: `${me.name} usou o fôlego restante para ganhar impulso.` });
    const stat = j.attackStat === 'Percepção' ? perception(me) : me.stats[j.attackStat ?? 'Ninjutsu'];
    const hit = attack(b, side, 'jutsu', (j.power ?? 12) + stat + cooperation + reserve, b.distance === 1 ? 0.8 : 0.68,
      rng, ev, j.onHit, 0.5, j.visual === 'illusion' || j.category === 'Genjutsu', j.category === 'Taijutsu');
    if (hit && id === SHARINGAN_READING) me.readingLanded = true;
    b.lastPublic[side] = 'attack';
  }
}

function learnTech(f: Fighter, tech: string) {
  if (!f.knowledge.includes(tech)) f.knowledge.push(tech);
}

function perception(f: Fighter) {
  return f.stats.Percepção + (f.status.sharingan ? f.status.sharingan.tomoe === 3 ? 4 : 2 : 0);
}

function attack(b: Battle, side: 0 | 1, kind: 'taijutsu' | 'kunai' | 'shuriken' | 'jutsu', raw: number, baseHit: number, rng: Rng, ev: Ev[],
  onHit?: Jutsu['onHit'], guardFactor = 0.5, illusion = false, taijutsuArt = false) {
  const me = b.fighters[side];
  const foe = b.fighters[side === 0 ? 1 : 0];
  if (foe.status.sharingan) foe.sawAttack = true;
  const blurred = !!me.status.blurredUntil;
  delete me.status.blurredUntil;
  let crit = false;
  if (me.status.behind || me.status.disguised) {
    crit = true;
    if (me.status.disguised) ev.push({ t: 'reveal', who: side });
    me.status.behind = false;
    me.status.disguised = false;
  }
  // Clones: o atacante pode acertar uma ilusão.
  if (foe.status.clones > 0) {
    const pierce = clamp((perception(me) - foe.stats['Controle de chakra']) * 0.07 + (me.knowledge.includes('bunshin') ? 0.12 : 0), 0, 0.7);
    const odds = (foe.status.clones / (foe.status.clones + 1)) * (1 - pierce);
    if (rng.chance(odds)) {
      foe.status.clones -= 1;
      learnTech(me, 'bunshin');
      ev.push({ t: 'clone-pop', who: foe.side });
      return;
    }
  }
  let hit = baseHit + (me.stats.Velocidade - foe.stats.Velocidade) * 0.03 + (kind === 'taijutsu' ? 0 : (perception(me) - 3) * 0.015);
  if (foe.status.disguised) hit -= 0.35;
  if (foe.status.defending) hit -= 0.08;
  if (blurred) hit -= 0.22;
  if (crit) hit += 0.25;
  if (!rng.chance(clamp(hit, 0.1, 0.97))) {
    ev.push({ t: 'miss', who: foe.side });
    maybeCounter(b, foe, me, kind, rng, ev);
    return;
  }
  // Substituição: anula o golpe e coloca o defensor atrás do atacante.
  if (foe.status.substitution) {
    foe.status.substitution = false;
    foe.status.behind = true;
    learnTech(me, 'kawarimi');
    ev.push({ t: 'substitute', who: foe.side });
    return;
  }
  let dmg = raw * me.power;
  if (crit) dmg *= 1.6;
  if (foe.status.defending) dmg *= guardFactor;
  if (foe.status.focused) dmg *= 1.25;
  if (foe.status.exposedUntil) dmg *= 1.2;
  if (kind === 'shuriken') dmg = dmg * (b.distance === 2 ? 1.1 : 1);
  let amount = incomingDamage(foe, dmg, kind !== 'jutsu', ev);
  if (foe.status.kaiten && !illusion && amount > 0) {
    const melee = kind === 'taijutsu' || taijutsuArt;
    const physical = melee || kind !== 'jutsu';
    const capacity = physical ? foe.status.kaiten.capacity : Math.floor(foe.status.kaiten.capacity / 2);
    const absorbed = Math.min(amount, capacity);
    amount -= absorbed;
    delete foe.status.kaiten;
    ev.push({ t: 'kaiten-block', who: foe.side, amount: absorbed });
    if (!amount && melee && b.distance === 0) {
      b.distance = 1;
      ev.push({ t: 'move', who: side, distance: b.distance });
    }
  }
  if (!amount) {
    maybeCounter(b, foe, me, kind, rng, ev);
    return;
  }
  foe.hp = Math.max(0, foe.hp - amount);
  if (foe.status.disguised) { foe.status.disguised = false; ev.push({ t: 'reveal', who: foe.side }); }
  ev.push({ t: 'hit', who: foe.side, amount, crit, guarded: foe.status.defending });
  if (onHit === 'return-shuriken' && !foe.status.defending) {
    me.items.shuriken++;
    ev.push({ t: 'text', text: `A shuriken voltou para ${me.name}.` });
  }
  if (foe.hp <= 0) {
    b.over = { winner: side, reason: 'ko' };
    ev.push({ t: 'end', winner: side, reason: 'ko' });
    return true;
  }
  if (illusion && onHit && !foe.status.defending && foe.status.sharingan?.tomoe === 3) {
    ev.push({ t: 'resist-illusion', who: foe.side });
    onHit = undefined;
  }
  if ((onHit === 'chill' || onHit === 'slow') && !foe.status.defending) {
    foe.status.chilled = true;
    ev.push({ t: onHit === 'slow' ? 'disrupt' : 'chill', who: foe.side });
  }
  if ((onHit === 'drain' || onHit === 'siphon') && !foe.status.defending && foe.chakra > 0) {
    const drained = Math.min(5, foe.chakra);
    foe.chakra -= drained;
    ev.push({ t: 'text', text: `${foe.name} perdeu ${drained} CH com o golpe.` });
    if (onHit === 'siphon') {
      const recovered = Math.min(3, drained, me.chakraMax - me.chakra);
      me.chakra += recovered;
      if (recovered > 0) ev.push({ t: 'focus', who: side, amount: recovered });
    }
  }
  if (!foe.status.defending) {
    if (onHit === 'root') {
      foe.status.rootedUntil = b.round + 1;
      ev.push({ t: 'root', who: foe.side });
    } else if (onHit === 'silence') {
      foe.status.silencedUntil = b.round + 1;
      foe.status.focused = false;
      ev.push({ t: 'silence', who: foe.side });
    } else if (onHit === 'tenketsu') {
      const drained = Math.min(4, foe.chakra);
      foe.chakra -= drained;
      foe.status.focusLockedUntil = b.round + 1;
      foe.status.focused = false;
      ev.push({ t: 'tenketsu', who: foe.side, drained });
    } else if (onHit === 'push' && b.distance < 2) {
      b.distance = (b.distance + 1) as Zone;
      ev.push({ t: 'move', who: foe.side, distance: b.distance });
    } else if (onHit === 'close' && b.distance > 0) {
      b.distance = (b.distance - 1) as Zone;
      ev.push({ t: 'move', who: side, distance: b.distance, dash: true });
    } else if (onHit === 'scorch' && foe.stamina > 0) {
      const lost = Math.min(6, foe.stamina);
      foe.stamina -= lost;
      ev.push({ t: 'text', text: `${foe.name} perdeu ${lost} RES com a brasa.` });
    } else if (onHit === 'blur') {
      foe.status.blurredUntil = b.round + 1;
      ev.push({ t: 'blur', who: foe.side });
    }
  }
  maybeCounter(b, foe, me, kind, rng, ev);
  return true;
}

function incomingDamage(fighter: Fighter, raw: number, physical: boolean, ev: Ev[]) {
  if (physical && fighter.status.liquefiedUntil) {
    raw *= 0.35;
    delete fighter.status.liquefiedUntil;
    ev.push({ t: 'liquid-impact', who: fighter.side });
  }
  const amount = Math.max(1, Math.round(raw * (1 - fighter.damageReduction)));
  if (!fighter.status.iceGuard) return amount;
  const absorbed = Math.min(amount, fighter.status.iceGuard.capacity);
  delete fighter.status.iceGuard;
  ev.push({ t: 'ice-block', who: fighter.side, amount: absorbed });
  return amount - absorbed;
}

function maybeCounter(b: Battle, defender: Fighter, attacker: Fighter, kind: string, rng: Rng, ev: Ev[]) {
  if (!defender.status.defending || kind !== 'taijutsu' || b.over || b.distance !== 0) return;
  if (defender.stats.Taijutsu < attacker.stats.Taijutsu - 1 || !rng.chance(0.35)) return;
  const damage = (2 + defender.stats.Taijutsu * 0.8) * defender.power;
  const amount = incomingDamage(attacker, damage, true, ev);
  if (!amount) return;
  attacker.hp = Math.max(0, attacker.hp - amount);
  ev.push({ t: 'counter', who: defender.side, amount });
  if (attacker.hp <= 0) {
    b.over = { winner: defender.side, reason: 'ko' };
    ev.push({ t: 'end', winner: defender.side, reason: 'ko' });
  }
}
