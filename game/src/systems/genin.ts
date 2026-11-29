import { PATROL_POSTS, SEAL_CASES, SEAL_CLUES } from '../data/genin-assignments';
import { MISSION_OFFERS, SUPPLIES, type MissionOffer } from '../data/genin-missions';
import { SUPPORT, type Tactic } from '../data/squad';
import { CHARACTERS, GUY_TEAM } from '../data/characters';
import type { Stat, StatBlock } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { bond, teamAffinity } from './relations';

export const GENIN_STAGES = [
  'encontro', 'sinos', 'suprimentos-ordem', 'suprimentos', 'entrega', 'tora-ordem', 'busca', 'retorno',
  'selo-ordem', 'selo-pistas', 'patrulha-ordem', 'patrulha-rota', 'patrulha-relato', 'ondas', 'concluida',
] as const;
export type GeninStage = (typeof GENIN_STAGES)[number];

export { MISSION_OFFERS, SUPPLIES, type MissionOffer } from '../data/genin-missions';

export const GEAR = {
  luvas: { name: 'Luvas de treino', price: 35, stat: 'Taijutsu', bonus: 2 },
  bolsa: { name: 'Bolsa de arremesso', price: 40, stat: 'Bukijutsu', bonus: 2 },
  colete: { name: 'Colete acolchoado', price: 45, reduction: 0.15 },
} satisfies Record<string, { name: string; price: number } & ({ stat: Stat; bonus: number } | { reduction: number })>;
export type GearId = keyof typeof GEAR;

export function geninStage(c: Campaign): GeninStage | null {
  if ((c.rank !== 'Genin' && c.rank !== 'Chūnin') || !c.flags['academia-concluida']) return null;
  const value = GENIN_STAGES.find((stage) => stage === c.flags['genin-etapa']);
  if ((value === 'ondas' || value === 'concluida') && !c.flags['patrulha-concluida']) return 'selo-ordem';
  return value ?? 'encontro';
}

export function pendingMission(c: Campaign): MissionOffer | undefined {
  const stage = geninStage(c);
  if (stage && Object.hasOwn(MISSION_OFFERS, stage)) return stage as MissionOffer;
}

export function missionDeferred(c: Campaign) {
  const stage = pendingMission(c);
  return stage !== undefined && c.flags['genin-missao-adiada'] === stage;
}

export function deferMission(c: Campaign, offer: MissionOffer) {
  if (pendingMission(c) !== offer || missionDeferred(c)) return false;
  c.flags['genin-missao-adiada'] = offer;
  addLog(c, `Missão D adiada: ${MISSION_OFFERS[offer].name}.`);
  return true;
}

export function acceptMission(c: Campaign, offer: MissionOffer, ally = '') {
  if (pendingMission(c) !== offer) return false;
  const { active, name } = MISSION_OFFERS[offer];
  c.flags['genin-etapa'] = active;
  delete c.flags['genin-missao-adiada'];
  delete c.flags['genin-missao-pausada'];
  if (offer === 'selo-ordem' && ally && teamMembers(c).includes(ally)) c.flags['selo-apoio'] = ally;
  addLog(c, `Missão D aceita: ${name}.`);
  return true;
}

export function senseiId(c: Campaign) {
  const assigned = String(c.flags.sensei ?? '');
  if (['kakashi', 'asuma', 'kurenai', 'naomi', 'guy'].includes(assigned)) return assigned;
  return c.events['formacao-equipes'] === 'jogador-time7' ? 'kakashi' : 'naomi';
}

export function teamMembers(c: Campaign) {
  return [...new Set(String(c.flags.equipe ?? '').split(','))]
    .filter((id) => CHARACTERS[id]?.classmate || GUY_TEAM.some((member) => member === id)).slice(0, 2)
    .filter(id => id !== 'sasuke' || c.flags['classico-final'] !== 'partiu');
}

export function supportAffinity(c: Campaign, id: string) {
  const member = c.npcs[id];
  return member?.alive && teamMembers(c).includes(id) ? teamAffinity(member.bond) : 0;
}

export function beginGenin(c: Campaign) {
  if (geninStage(c) !== 'encontro') return false;
  c.era = 'classico';
  c.flags['genin-etapa'] = 'sinos';
  c.inventory.luvas = Math.max(1, c.inventory.luvas ?? 0);
  addLog(c, `${CHARACTERS[senseiId(c)].name} apresentou a equipe e entregou luvas de treino.`);
  return true;
}

export function resolveBells(c: Campaign, score: number, shared: boolean) {
  if (geninStage(c) !== 'sinos' || !shared || score < 1 / 3) return false;
  c.flags['genin-etapa'] = 'suprimentos-ordem';
  c.flags['genin-sinos-score'] = Math.round(score * 100);
  c.xp += score >= 0.6 ? 70 : 50;
  for (const id of [...teamMembers(c), senseiId(c)]) bond(c, id, { confianca: 8, respeito: 4 }, 'Trabalhou junto no teste dos sinos.');
  addLog(c, 'Equipe aprovada no teste dos sinos. Suprimentos do campo está disponível.');
  return true;
}

export function activeAssignment(c: Campaign) {
  const stage = geninStage(c);
  if (!stage) return;
  const offer = (Object.keys(MISSION_OFFERS) as MissionOffer[]).find((id) => {
    const mission = MISSION_OFFERS[id];
    return stage === mission.active || stage === mission.report;
  });
  if (!offer) return;
  const mission = MISSION_OFFERS[offer];
  const objectives: { label: string; done: boolean }[] = mission.objectives.map(({ id, label }) => ({ label, done: Boolean(c.flags[id]) }));
  if (mission.reportObjective) objectives.push({ label: mission.reportObjective, done: stage === mission.report });
  return { offer, mission, objectives, ready: stage === mission.report || objectives.every(({ done }) => done) };
}

export function assignmentPaused(c: Campaign) {
  const offer = c.flags['genin-missao-pausada'];
  if (typeof offer !== 'string' || !Object.hasOwn(MISSION_OFFERS, offer)) return false;
  const mission = MISSION_OFFERS[offer as MissionOffer];
  const stage = geninStage(c);
  return stage === mission.active || (stage !== null && stage === mission.report);
}

export function pauseAssignment(c: Campaign, paused: boolean) {
  const assignment = activeAssignment(c);
  if (!assignment || assignmentPaused(c) === paused) return false;
  if (paused) c.flags['genin-missao-pausada'] = assignment.offer;
  else delete c.flags['genin-missao-pausada'];
  return true;
}

export function pendingSupplies(c: Campaign) {
  return SUPPLIES.filter(({ id }) => !c.flags[id]);
}

export function collectSupply(c: Campaign, id: string) {
  const mission = MISSION_OFFERS['suprimentos-ordem'];
  if (assignmentPaused(c) || geninStage(c) !== mission.active || !pendingSupplies(c).some((item) => item.id === id)) return false;
  c.flags[id] = true;
  if (!pendingSupplies(c).length) c.flags['genin-etapa'] = mission.report;
  return true;
}

export function turnInSupplies(c: Campaign) {
  return finishAssignment(c, 'suprimentos-ordem');
}

export const TORA_TRAILS = [
  { id: 'rastro-oeste', x: 185, y: 325, r: 22, label: 'Pegadas no barro', shelter: { x: 90, y: 345, name: 'o lago' } },
  { id: 'rastro-norte', x: 286, y: 167, r: 22, label: 'Ramo partido', shelter: { x: 355, y: 188, name: 'a sombra da cerca' } },
  { id: 'rastro-sul', x: 491, y: 342, r: 22, label: 'Pelos na grama', shelter: { x: 562, y: 364, name: 'a moita do sul' } },
] as const;

export function toraRoute(c: Campaign) {
  const team = teamMembers(c);
  const variation = team.join('').split('').reduce((sum, letter) => sum + letter.charCodeAt(0), c.seed);
  return TORA_TRAILS[variation % TORA_TRAILS.length];
}

export function setToraPlan(c: Campaign, ally: string) {
  if (assignmentPaused(c) || geninStage(c) !== 'busca' || c.flags['tora-rastro'] || (ally && (!teamMembers(c).includes(ally) || !SUPPORT[ally]))) return false;
  c.flags['tora-rastro'] = true;
  c.flags['tora-apoio'] = ally;
  if (ally) addLog(c, `${CHARACTERS[ally].name} encontrou a pista de Tora perto de ${toraRoute(c).shelter.name}.`);
  return true;
}

export function toraTactic(c: Campaign): Tactic | undefined {
  const ally = String(c.flags['tora-apoio'] ?? '');
  return teamMembers(c).includes(ally) ? SUPPORT[ally]?.tactic : undefined;
}

export function rescueTora(c: Campaign) {
  if (assignmentPaused(c) || geninStage(c) !== 'busca') return false;
  c.flags['genin-etapa'] = MISSION_OFFERS['tora-ordem'].report;
  const ally = String(c.flags['tora-apoio'] ?? '');
  if (toraTactic(c)) bond(c, ally, { confianca: 5 }, 'Pôs em prática meu plano para pegar Tora.');
  return true;
}

export function turnInTora(c: Campaign) {
  return finishAssignment(c, 'tora-ordem');
}

export function sealCase(c: Campaign) {
  return SEAL_CASES[c.seed % SEAL_CASES.length];
}

export function recordSealClue(c: Campaign, id: string) {
  if (assignmentPaused(c) || geninStage(c) !== 'selo-pistas' || c.flags[id] || !SEAL_CLUES.some((clue) => clue.id === id)) return false;
  c.flags[id] = true;
  return true;
}

export function sealClueCount(c: Campaign) {
  return SEAL_CLUES.filter(({ id }) => c.flags[id]).length;
}

export function solveSealCase(c: Campaign, destination: string) {
  if (sealClueCount(c) !== SEAL_CLUES.length || destination !== sealCase(c).destination || !finishAssignment(c, 'selo-ordem')) return false;
  c.flags['selo-destino'] = destination;
  const ally = String(c.flags['selo-apoio'] ?? '');
  if (teamMembers(c).includes(ally)) bond(c, ally, { respeito: 4 }, 'Ajudou a cruzar as pistas da encomenda.');
  return true;
}

export function nextPatrolPost(c: Campaign) {
  return PATROL_POSTS.find(({ id }) => !c.flags[id]);
}

export function checkPatrolPost(c: Campaign, id: string) {
  if (assignmentPaused(c) || geninStage(c) !== 'patrulha-rota' || nextPatrolPost(c)?.id !== id) return false;
  c.flags[id] = true;
  return true;
}

export function settlePatrolDuel(c: Campaign, won: boolean) {
  if (assignmentPaused(c) || geninStage(c) !== 'patrulha-rota' || nextPatrolPost(c) || !won) return false;
  c.flags['genin-etapa'] = MISSION_OFFERS['patrulha-ordem'].report;
  return true;
}

export function reportPatrol(c: Campaign) {
  if (!finishAssignment(c, 'patrulha-ordem', c.flags['ondas-postura'] ? 'concluida' : undefined)) return false;
  c.flags['patrulha-concluida'] = true;
  return true;
}

export function finishGenin(c: Campaign, approach: 'investigar' | 'aceitar') {
  if (geninStage(c) !== 'ondas') return false;
  c.flags['ondas-postura'] = approach;
  c.flags['genin-etapa'] = 'concluida';
  addLog(c, `A equipe conheceu o cliente do País das Ondas. Você decidiu ${approach === 'investigar' ? 'conferir os riscos antes de partir' : 'aceitar a escolta'}.`);
  return true;
}

function finishAssignment(c: Campaign, offer: MissionOffer, next?: GeninStage) {
  const mission = MISSION_OFFERS[offer];
  if (assignmentPaused(c) || geninStage(c) !== (mission.report ?? mission.active)) return false;
  c.flags['genin-etapa'] = next ?? mission.next;
  c.flags[`relato-rank-d:${offer}`] = c.day;
  delete c.flags['genin-missao-pausada'];
  const { name: title, reward: ryo } = mission;
  c.ryo += ryo;
  c.xp += 80;
  c.reputation += 3;
  for (const id of teamMembers(c)) bond(c, id, { amizade: 3, confianca: 4 }, `Concluiu comigo a missão ${title}.`);
  addLog(c, `Missão D concluída: ${title} (+${ryo} ryō).`);
  return true;
}

export function equippedGear(c: Campaign): GearId | undefined {
  return (Object.keys(GEAR) as GearId[]).find((id) => id === c.flags.equipado && c.inventory[id] > 0);
}

export function combatStats(c: Campaign): StatBlock {
  const id = equippedGear(c);
  if (!id) return c.stats;
  const gear = GEAR[id];
  if (!('stat' in gear)) return c.stats;
  return { ...c.stats, [gear.stat]: c.stats[gear.stat] + gear.bonus };
}
