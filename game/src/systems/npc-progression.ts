import { CHARACTERS, type CharacterDef } from '../data/characters';
import type { Stat } from '../data/stats';
import { JUTSUS } from '../data/jutsus';
import { NPC_HISTORY_LIMIT, type Campaign, type NpcActivity, type NpcActivityKind, type NpcState } from '../state/campaign';
import { npcAgenda } from './npc-agenda';

const DAY_GROWTH: Record<Exclude<NpcActivityKind, 'treino'>, CharacterDef['habits']> = {
  missao: { Percepção: 0.18, Resistência: 0.12 },
  evacuacao: { Percepção: 0.12, Resistência: 0.08 },
  reparos: { Resistência: 0.12, Força: 0.06 },
};

const ACTIVITY_LABELS: Record<NpcActivityKind, string> = {
  treino: 'Treino próprio',
  missao: 'Atividade em expedição',
  evacuacao: 'Apoio à evacuação',
  reparos: 'Apoio aos reparos',
};

interface NpcTechniquePractice {
  id: string;
  initial: number;
  practiceGain: number;
  revealed: (c: Campaign, npc: NpcState) => boolean;
  startsKnown?: boolean;
}

const TECHNIQUE_PRACTICE: Partial<Record<string, NpcTechniquePractice>> = {
  sasuke: {
    id: 'gokakyu', initial: 70, practiceGain: 1.4, startsKnown: true,
    revealed: c => c.era === 'classico',
  },
  naruto: {
    id: 'kage-bunshin', initial: 85, practiceGain: 0.9, startsKnown: true,
    revealed: c => c.era === 'classico' && c.flags['naruto-kage-bunshin'] === true,
  },
  neji: {
    id: 'juken-inicial', initial: 72, practiceGain: 1.1,
    revealed: (c, npc) => c.era === 'classico' && Object.entries(JUTSUS['juken-inicial'].requirements)
      .every(([stat, minimum]) => npc.stats[stat as Stat] >= minimum),
  },
};

export function npcTechniques(c: Campaign, id: string): Record<string, number> {
  const npc = c.npcs[id];
  const techniques = { ...npc?.jutsus };
  const practice = TECHNIQUE_PRACTICE[id];
  if (practice?.startsKnown && npc) {
    if (practice.revealed(c, npc)) techniques[practice.id] = Math.max(practice.initial, techniques[practice.id] ?? 0);
    else delete techniques[practice.id];
  }
  return techniques;
}

const AUTONOMOUS_STAT_GROWTH = 6;
const round = (value: number) => Math.round(value * 100) / 100;

function growStats(npc: NpcState, def: CharacterDef, growth: CharacterDef['habits']) {
  let focus: NpcActivity['focus'];
  for (const [stat, step] of Object.entries(growth) as [Stat, number][]) {
    const before = npc.stats[stat];
    const cap = def.stats[stat] + AUTONOMOUS_STAT_GROWTH;
    if (before >= cap) continue;
    npc.stats[stat] = Math.min(cap, round(before + step));
    const gain = round(npc.stats[stat] - before);
    if (gain > (focus?.gain ?? 0)) focus = { stat, gain };
  }
  return focus;
}

/** Fecha o dia pelo contexto atual. O primeiro registro é a barreira contra reaplicar ganhos no mesmo dia. */
export function advanceNpcDay(c: Campaign) {
  const appointments = new Map(npcAgenda(c, false, 1).map(entry => [entry.id, entry]));
  for (const def of Object.values(CHARACTERS)) {
    const npc = c.npcs[def.id];
    const appointment = appointments.get(def.id);
    if (!npc?.alive || !appointment || (npc.activityHistory?.[0]?.day ?? 0) >= c.day) continue;
    const kind = appointment.duty ?? (appointment.expedition ? 'missao' : 'treino');
    const specialty = TECHNIQUE_PRACTICE[def.id];
    if (kind === 'treino' && !Object.keys(def.habits).length && !def.practice && !specialty) continue;
    const focus = growStats(npc, def, kind === 'treino' ? def.habits : DAY_GROWTH[kind]);
    if (kind === 'treino') {
      for (const [id, amount] of Object.entries(def.practice ?? {})) {
        npc.jutsus[id] = Math.min(100, round((npc.jutsus[id] ?? 0) + amount));
      }
      if (specialty?.revealed(c, npc)) {
        const mastery = npc.jutsus[specialty.id];
        npc.jutsus[specialty.id] = mastery === undefined && !specialty.startsKnown
          ? specialty.initial
          : Math.min(100, round(Math.max(specialty.initial, mastery ?? 0) + specialty.practiceGain));
      }
    }
    const activity: NpcActivity = { day: c.day, kind, focus };
    npc.activityHistory = [activity, ...(npc.activityHistory ?? [])].slice(0, NPC_HISTORY_LIMIT);
  }
}

export function npcActivityLabel(activity: NpcActivity) {
  const focus = activity.focus
    ? ` · ${activity.focus.stat} +${activity.focus.gain.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}`
    : '';
  return ACTIVITY_LABELS[activity.kind] + focus;
}
