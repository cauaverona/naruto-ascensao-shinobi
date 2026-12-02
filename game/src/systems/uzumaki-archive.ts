import { UZUMAKI_SEAL } from '../data/clan-techniques';
import { JUTSUS } from '../data/jutsus';
import { TOWER_RECEPTION } from '../data/hokage-tower';
import type { MapId } from '../data/characters';
import { addLog, type Campaign } from '../state/campaign';
import { geninStage } from './genin';
import { woodsPatrolClosed } from './konoha-forest';
import { advanceLocalMission, canAdvanceLocalMission, localMissionState } from './local-missions';
import { practice, train } from './progression';
import { woodsSearch } from './woods-search';

export const UZUMAKI_MARK = { id: 'uzumaki-marco', x: 300, y: 321, r: 18, label: 'Marco da margem sul' };
export const UZUMAKI_VEIL = { id: 'uzumaki-fecho', x: 603, y: 228, r: 18, label: 'Fecho coberto de chakra' };
export const UZUMAKI_CHEST = { ...UZUMAKI_VEIL, id: 'uzumaki-cofre', label: 'Cofre da antiga patrulha' };
export const UZUMAKI_FIELD_COST = JUTSUS[UZUMAKI_SEAL].chakraCost;
export const UZUMAKI_FIELD_PASS = 0.75;
export const UZUMAKI_NOTE = 'No marco, a espiral inteira guarda o papel da umidade. A espiral interrompida se repete duas vezes e esconde a fechadura.';
export const UZUMAKI_REWARD = { xp: 55, ryo: 55, practice: 14, fuinjutsu: 1 };

export const UZUMAKI_ARCHIVE = {
  key: 'missao-fecho-da-margem',
  title: 'O fecho da margem',
  offerMap: 'torre',
  steps: [
    { id: 'marco', label: 'Leia o marco na trilha da ponte sul da Floresta de Konoha.', map: 'bosque' },
    { id: 'fecho', label: 'Aplique o Selo de Dissipação ao fecho na encosta do outro lado do rio.', map: 'bosque' },
    { id: 'cofre', label: 'Abra o cofre revelado e confira o que restou.', map: 'bosque' },
    { id: 'relato', label: 'Entregue o caderno recuperado a Aki na Torre do Hokage.', map: 'torre' },
  ],
  eligible: (c: Campaign) => c.era === 'classico' && c.profile.clan === 'Uzumaki'
    && Object.hasOwn(c.jutsus, UZUMAKI_SEAL) && geninStage(c) === 'concluida',
  suspended: (c: Campaign) => woodsPatrolClosed(c) || woodsSearch(c) === 'escolta',
  reward: { ryo: UZUMAKI_REWARD.ryo, items: {} },
} as const;

export function uzumakiArchiveStage(c: Campaign) {
  return UZUMAKI_ARCHIVE.eligible(c) ? localMissionState(c, UZUMAKI_ARCHIVE) : undefined;
}

function near(c: Campaign, spot: { x: number; y: number; r: number }) {
  return Math.hypot(c.x - spot.x, c.y - spot.y) < spot.r;
}

export function offerUzumakiArchive(c: Campaign) {
  return near(c, TOWER_RECEPTION) && canAdvanceLocalMission(c, UZUMAKI_ARCHIVE, undefined);
}

export function startUzumakiArchive(c: Campaign) {
  return offerUzumakiArchive(c) && advanceLocalMission(c, UZUMAKI_ARCHIVE, undefined);
}

export function uzumakiArchiveSpots(c: Campaign, map: MapId) {
  if (map !== 'bosque' || UZUMAKI_ARCHIVE.suspended(c)) return [];
  switch (uzumakiArchiveStage(c)) {
    case 'marco': return [UZUMAKI_MARK];
    case 'fecho': return [UZUMAKI_VEIL];
    case 'cofre': return [UZUMAKI_CHEST];
    default: return [];
  }
}

export function readUzumakiMark(c: Campaign) {
  if (!near(c, UZUMAKI_MARK) || !advanceLocalMission(c, UZUMAKI_ARCHIVE, 'marco')) return false;
  addLog(c, 'Registrou a diferença entre as duas espirais da patrulha.');
  return true;
}

export function attemptUzumakiVeil(c: Campaign, layer: 'inteira' | 'interrompida', score: number) {
  if (!near(c, UZUMAKI_VEIL) || !canAdvanceLocalMission(c, UZUMAKI_ARCHIVE, 'fecho')
    || c.chakra < UZUMAKI_FIELD_COST || !Number.isFinite(score) || score < 0 || score > 1) return;
  c.chakra -= UZUMAKI_FIELD_COST;
  const passed = layer === 'interrompida' && score >= UZUMAKI_FIELD_PASS;
  if (passed) advanceLocalMission(c, UZUMAKI_ARCHIVE, 'fecho');
  return { passed };
}

export function recoverUzumakiLedger(c: Campaign) {
  if (!near(c, UZUMAKI_CHEST) || !advanceLocalMission(c, UZUMAKI_ARCHIVE, 'cofre')) return false;
  addLog(c, 'Recolheu o caderno de manutenção do cofre da patrulha.');
  return true;
}

export function finishUzumakiArchive(c: Campaign) {
  if (!near(c, TOWER_RECEPTION) || !advanceLocalMission(c, UZUMAKI_ARCHIVE, 'relato')) return;
  const previousXp = c.xp;
  c.xp += UZUMAKI_REWARD.xp;
  const gains = train(c, 'Fūinjutsu', UZUMAKI_REWARD.fuinjutsu);
  const mastery = practice(c, UZUMAKI_SEAL, UZUMAKI_REWARD.practice);
  return { gains, mastery, xp: c.xp - previousXp };
}

export function uzumakiArchiveLabel(c: Campaign) {
  const stage = uzumakiArchiveStage(c);
  if (!stage) return;
  if (stage === 'concluida') return 'Concluída · Caderno recuperado e entregue ao arquivo';
  if (UZUMAKI_ARCHIVE.suspended(c)) return 'Aguarde a guarda liberar o acesso à floresta e à Torre';
  return UZUMAKI_ARCHIVE.steps.find(step => step.id === stage)?.label;
}
