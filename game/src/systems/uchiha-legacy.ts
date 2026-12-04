import { UCHIHA_CLUES, UCHIHA_WATCHFIRE } from '../data/uchiha-legacy';
import { UCHIHA_COURT_DESK, UCHIHA_COURT_MAP } from '../data/uchiha-courtyard';
import type { MapId } from '../data/characters';
import { JUTSUS } from '../data/jutsus';
import type { Stat } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { learn } from './progression';
import { extraTrainingLeft, spendAction, spendExtraTraining } from './world';

const RESULT = 'uchiha-registro-destino';
export const UCHIHA_RECORD_REWARD = { xp: 65, ryo: 55 };
export const WATCHFIRE_PASS = 0.7;

export const UCHIHA_RECORD = {
  key: 'missao-registro-uchiha',
  title: 'A assinatura na margem',
  offerMap: 'torre',
  steps: [
    { id: 'pistas', label: 'Confira a caixa de rondas no Memorial e o livro no abrigo da floresta.', map: 'torre' },
    { id: 'registro', label: 'Escolha com Aki onde guardar a cópia do registro.', map: 'torre' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Uchiha' && geninStage(c) === 'concluida'
    && (Number(c.flags['classico-capitulo'] ?? 0) >= 11 || Boolean(c.flags['classico-final'])),
  suspended: woodsPatrolClosed,
  reward: { ryo: UCHIHA_RECORD_REWARD.ryo, items: {} },
} as const;

export function uchihaRecordStage(c: Campaign) {
  return UCHIHA_RECORD.eligible(c) ? localMissionState(c, UCHIHA_RECORD) : undefined;
}

export function offerUchihaRecord(c: Campaign) {
  return canAdvanceLocalMission(c, UCHIHA_RECORD, undefined);
}

export function beginUchihaRecord(c: Campaign) {
  return advanceLocalMission(c, UCHIHA_RECORD, undefined);
}

export function uchihaRecordNotes(c: Campaign) {
  return UCHIHA_CLUES.filter(clue => c.flags[clue.id] === true);
}

export function uchihaClueSpots(c: Campaign, map: MapId) {
  if (uchihaRecordStage(c) !== 'pistas' || woodsPatrolClosed(c)) return [];
  return UCHIHA_CLUES.filter(clue => clue.map === map && c.flags[clue.id] !== true);
}

export function recordUchihaClue(c: Campaign, id: string) {
  const clue = uchihaClueSpots(c, c.map).find(item => item.id === id);
  if (!clue || Math.hypot(c.x - clue.x, c.y - clue.y) >= clue.r) return false;
  c.flags[clue.id] = true;
  addLog(c, `Anotou uma pista em ${UCHIHA_RECORD.title}.`);
  return true;
}

export function compareUchihaRecord(c: Campaign, order: string, location: string) {
  return order === 'antes' && location === 'abrigo' && uchihaRecordNotes(c).length === UCHIHA_CLUES.length
    && advanceLocalMission(c, UCHIHA_RECORD, 'pistas');
}

export function finishUchihaRecord(c: Campaign, result: string) {
  if ((result !== 'reservado' && result !== 'arquivo') || !advanceLocalMission(c, UCHIHA_RECORD, 'registro')) return false;
  c.flags[RESULT] = result;
  c.xp += UCHIHA_RECORD_REWARD.xp;
  return true;
}

export function uchihaRecordPlacement(c: Campaign) {
  if (uchihaRecordStage(c) !== 'concluida') return;
  const value = c.flags[RESULT];
  if (value === 'reservado' || value === 'arquivo') return value;
}

export function uchihaRecordLabel(c: Campaign) {
  const stage = uchihaRecordStage(c);
  if (stage === 'concluida') return uchihaRecordPlacement(c) === 'arquivo' ? 'Concluída · Cópia sem nomes no arquivo' : 'Concluída · Registro reservado';
  if (stage && woodsPatrolClosed(c)) return 'Aguarde a reabertura da Torre e da floresta';
  if (stage === 'registro') return UCHIHA_RECORD.steps[1].label;
  if (stage === 'pistas') {
    const notes = uchihaRecordNotes(c).length;
    return notes === UCHIHA_CLUES.length ? 'Leve as duas anotações a Aki na Torre' : `${notes}/${UCHIHA_CLUES.length} registros · Memorial e abrigo da floresta`;
  }
}

export function watchfireTrial(c: Campaign) {
  if (uchihaRecordStage(c) !== 'concluida' || Object.hasOwn(c.jutsus, UCHIHA_WATCHFIRE)) return;
  const technique = JUTSUS[UCHIHA_WATCHFIRE];
  const missing = Object.entries(technique.requirements)
    .filter(([stat, minimum]) => c.stats[stat as Stat] < minimum)
    .map(([stat, minimum]) => `${stat} ${c.stats[stat as Stat]}/${minimum}`);
  return { technique, missing };
}

export function attemptWatchfire(c: Campaign, score: number) {
  const trial = watchfireTrial(c);
  const slot = c.period === 1 ? c.actions > 0 : extraTrainingLeft(c) > 0;
  const local = c.map === 'campo' || (c.map === UCHIHA_COURT_MAP
    && Math.hypot(c.x - UCHIHA_COURT_DESK.x, c.y - UCHIHA_COURT_DESK.y) < UCHIHA_COURT_DESK.r);
  if (!local || woodsPatrolClosed(c) || !slot || !trial || trial.missing.length
    || c.chakra < trial.technique.chakraCost || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.chakra -= trial.technique.chakraCost;
  const passed = score >= WATCHFIRE_PASS;
  if (passed) {
    learn(c, UCHIHA_WATCHFIRE, 30);
    addLog(c, 'Aprendeu a Chama de Vigília com os selos do registro da família.');
  }
  if (c.period === 2) {
    spendExtraTraining(c);
    return { passed, nightfall: false };
  }
  return { passed, nightfall: spendAction(c) };
}
