import { SEARCH_BYPASS, SEARCH_CLUES, SEARCH_IORI, SEARCH_THREAT, TRACKING_SCROLL } from '../src/data/woods-search';
import { CISTERN_DRAIN, CISTERN_ENTRY, CISTERN_EXIT, CISTERN_MOUTH, CISTERN_RECORD, CISTERN_REST, CISTERN_RETURN,
  CISTERN_SIZE, CISTERN_TABLET, CISTERN_WHEEL, onCisternFloor } from '../src/data/woods-cistern';
import { canEnterCistern, cisternDrained, cisternDrainOpen, cisternJournal, lowerCisternWater,
  openCisternDrain, readCisternRecord, restInCistern } from '../src/systems/woods-cistern';
import { finishWoodsEscort, finishWoodsSearch, passWoodsThreat, recordSearchClue, scoutWoodsThreat, startWoodsEscort,
  startWoodsSearch, woodsSearch, woodsSearchSpots } from '../src/systems/woods-search';
import { attemptWoodsSubstitution, passWoodsObservation, startWoodsMentorship, WOODS_MENTOR,
  woodsMentorPresent, woodsMentorship, woodsMentorshipLabel } from '../src/systems/woods-mentorship';
import { onWoodsFloor, RANGER_SHELTER, RESIN_SITES, SHELTER_WALL, SUPPLY_CACHE, SUPPLY_MARK, TRACKING_GLADE, WOODS_BOUNDS, WOODS_ENTRY, WOODS_EXIT,
  WOODS_HERBS, WOODS_TENTEN, woodsRecoveryPoint } from '../src/data/konoha-forest';
import { deliverWoodsSupply, exchangeWoodsResin, finishHerbMission, gatherWoodsHerb, herbMission, inspectWoodsSupply,
  startHerbMission, useWoodsCompress, WOODS_COMPRESS, WOODS_RESIN, woodsPatrolClosed, woodsSupply, woodsSupplyLabel,
  woodsSupplySpots } from '../src/systems/konoha-forest';
import { describe, it, expect } from 'vitest';
import { newCampaign, type Campaign, type Profile } from '../src/state/campaign';
import { deleteSlot, decode, importSlot, readSlot, writeSlot, memoryStore, slotKey, LAST_SLOT_KEY } from '../src/state/save';
import { academyMorning, CLASS_RETAKE_DAY, dueEvents, eventsForPhase, extraTrainingLeft, npcGraduationLabel, resolveEvent, retakeDay, sleep, startAfternoon, spendAction, spendExtraTraining, WORLD_EVENTS } from '../src/systems/world';
import { train, statCost, applyTraining, learn } from '../src/systems/progression';
import { PATROL_POSTS, SEAL_CLUES } from '../src/data/genin-assignments';
import { EXAM_DAY, graduationGrade } from '../src/data/academy';
import { ACADEMY_STATS, combatPower, maxVitals } from '../src/data/stats';
import { GUARD_BREAK, HYOTON, HYOTON_GUARD, JUTSUS, MEDICAL_PALM, SHARINGAN_FOCUS, SHARINGAN_READING } from '../src/data/jutsus';
import { completeSharinganCopy, completeSharinganTrial, sharinganBattle, sharinganCopies, sharinganStage, sharinganTrial } from '../src/systems/sharingan';
import {
  ABURAME_SWARM, AKIMICHI_EXPANSION, AKIMICHI_ROLL, CHINOIKE_GAZE, FUMA_RETURN, HOZUKI_WATER, INUZUKA_DASH, KAGUYA_SPUR,
  KURAMA_VEIL, NARA_SHADOW, SARUTOBI_EMBERS, SENJU_BREATH, UZUMAKI_SEAL, YAMANAKA_PULSE,
} from '../src/data/clan-techniques';
import { clanLesson, completeClanLesson, inuzukaCompanion, localClanLesson, practiceWithCompanion } from '../src/systems/clan-training';
import { akimichiRollLesson, completeAkimichiRollLesson } from '../src/systems/akimichi-roll';
import { YAMANAKA_LISTEN_POSTS, YAMANAKA_RETURN_POSTS } from '../src/data/yamanaka-signal';
import { ABURAME_RETURN, ABURAME_ROUTES } from '../src/data/aburame-scout';
import { INUZUKA_TRAILS } from '../src/data/inuzuka-patrol';
import { SENJU_CROSSINGS, SENJU_LOAD, SENJU_SHELTER } from '../src/data/senju-delivery';
import { SARUTOBI_BEACON, SARUTOBI_POSTS, SARUTOBI_WINDSOCK } from '../src/data/sarutobi-signal';
import {
  castSarutobiSignal, confirmSarutobiReply, finishSarutobiSignal, recordSarutobiWind,
  sarutobiSignalReport, sarutobiSignalSpots, sarutobiSignalStage, sarutobiTailwind, startSarutobiSignal,
} from '../src/systems/sarutobi-signal';
import {
  breatheDuringSenjuDelivery, finishSenjuCrossing, finishSenjuDelivery, secureSenjuCrossing, senjuDeliverySpots,
  senjuDeliveryStage, startSenjuDelivery, takeSenjuLoad, unloadSenjuRemedies,
} from '../src/systems/senju-delivery';
import {
  checkInuzukaScent, finishInuzukaPatrol, inuzukaPatrolCompanion, inuzukaPatrolReport, inuzukaPatrolScentNotes,
  inuzukaPatrolSpots, inuzukaPatrolStage, inuzukaScentIsFresh, secureInuzukaBag, startInuzukaPatrol,
} from '../src/systems/inuzuka-patrol';
import {
  aburameCapacity, aburameChosenRoute, aburameNeedsPrep, aburameScoutNotes, aburameScoutSpots, aburameScoutStage,
  collectAburameScouts, dispatchAburameScouts, finishAburameScout, startAburameScout, verifyAburameRoute,
} from '../src/systems/aburame-scout';
import {
  attemptYamanakaListen, finishYamanakaSignal, offerYamanakaSignal, reportYamanakaSignal, startYamanakaSignal,
  yamanakaReport, yamanakaSignalSpots, yamanakaSignalStage,
} from '../src/systems/yamanaka-signal';
import { trainingFor } from '../src/data/training';
import { attemptYukiGuard, awakenHyoton, awakenOcular, byakuganLesson, completeByakuganLesson,
  knowsByakuganScan, ocularTrial, yukiGuardTrial, yukiTrial } from '../src/systems/heritage';
import { CHAPTERS } from '../src/data/classic';
import { GROUP_IDS } from '../src/data/invasion';
import { FOREST_AMBUSH, ITACHI_ENCOUNTER, SOUND_FOUR, TSUNADE_CONTACTS } from '../src/data/classic-encounters';
import { onForestFloor } from '../src/data/forest-map';
import { onSunaFloor } from '../src/data/sand-frontier-map';
import { onValleyFloor, VALLEY_ENTRY, VALLEY_MAP_FLAG, VALLEY_SASUKE } from '../src/data/valley-map';
import { canReconcile, classicChapter, recordForestAmbush, resolveChapter } from '../src/systems/classic';
import { followsRoutine, ichirakuService, worldPhase } from '../src/systems/narrative';
import { fileTowerAssignmentReport, towerAdministration, towerFieldArchive, towerMissionDesk } from '../src/systems/hokage-tower';
import { TOWER_ENTRY, TOWER_RECEPTION } from '../src/data/hokage-tower';
import { UCHIHA_CLUES, UCHIHA_WATCHFIRE } from '../src/data/uchiha-legacy';
import { HYUGA_KAITEN, HYUGA_LOOKOUTS, HYUGA_PALMS, HYUGA_WARD } from '../src/data/hyuga-patrol';
import {
  attemptHyugaPalms, attemptHyugaScan, finishHyugaPatrol, hyugaPalmsTrial, hyugaPatrolNotes,
  hyugaPatrolSpots, hyugaPatrolStage, releaseHyugaWard, startHyugaPatrol,
} from '../src/systems/hyuga-patrol';
import {
  UZUMAKI_CHEST, UZUMAKI_MARK, UZUMAKI_VEIL, attemptUzumakiVeil, finishUzumakiArchive,
  offerUzumakiArchive, readUzumakiMark, recoverUzumakiLedger, startUzumakiArchive, uzumakiArchiveSpots, uzumakiArchiveStage,
} from '../src/systems/uzumaki-archive';
import { NARA_LOOKOUT, NARA_POSTS } from '../src/data/nara-crossing';
import {
  HYUGA_DOJO_BOARD, HYUGA_DOJO_BOUNDS, HYUGA_DOJO_DOOR, HYUGA_DOJO_ENTRY, HYUGA_DOJO_EXIT, HYUGA_DOJO_TARGET,
  HYUGA_DOJO_WALLS, HYUGA_HINATA_POST, HYUGA_NEJI_POST,
} from '../src/data/hyuga-dojo';
import {
  canEnterHyugaDojo, completeDojoPractice, dojoPracticeUsed, hyugaDojoPracticeOptions, kaitenLesson, learnKaitenAtDojo,
} from '../src/systems/hyuga-dojo';
import { blocked, type GameMap } from '../src/render/maps/types';
import {
  castNaraCrossing, finishNaraCrossing, naraCrossingSpots, naraCrossingStage, naraSuccessfulPost,
  offerNaraCrossing, readNaraLookout, startNaraCrossing,
} from '../src/systems/nara-crossing';
import {
  UCHIHA_RECORD_REWARD, attemptWatchfire, beginUchihaRecord, compareUchihaRecord, finishUchihaRecord, offerUchihaRecord,
  recordUchihaClue, uchihaClueSpots, uchihaRecordLabel, uchihaRecordNotes, uchihaRecordPlacement, uchihaRecordStage, watchfireTrial,
} from '../src/systems/uchiha-legacy';
import { MEMORIAL_GUIDE, MEMORIAL_VISITOR } from '../src/data/memorial';
import { finishLegacy, legacyStage, memorialOpen, memorialRecords, readLegacyStone, recordLegacyPractice, startLegacy } from '../src/systems/memorial';
import { HOSPITAL_ENTRY } from '../src/data/hospital';
import {
  canStartFirstCare, enrollMedicalCourse, finishFirstCare, firstCare, hearHospitalPatient, hospital, hospitalCare, medicalCourse,
  receiveHospitalCare, recordHospitalPractice, recordMedicalCalibration, recordMedicalExam, startFirstCare,
} from '../src/systems/hospital';
import { npcAgenda, recordTeamDeployment } from '../src/systems/npc-agenda';
import { deliverReliefSupplies, receiveReliefTreatment, reliefPost, reliefTreatment } from '../src/systems/relief-post';
import { advanceNpcDay, npcTechniques } from '../src/systems/npc-progression';
import { finishSparringReview, friendlyBattleResult, recordSparring, sparringReview } from '../src/systems/sparring';
import { chooseAction } from '../src/combat/ai';
import { available, makeFighter, resolveRound, startBattle } from '../src/combat/engine';
import { Rng } from '../src/core/rng';
import { completeCounterstepDrill, completeFieldDrill, counterstepDrill, fieldDrill } from '../src/systems/field-mentoring';
import { talk } from '../src/content/dialogue';
import {
  advanceLocalMission, bridgeShipment, canAdvanceLocalMission, ICHIRAKU_MISSION, ichirakuCourtesy,
  localMissionState, localMissionsSuspended, RELIEF_RESUPPLY, useIchirakuCourtesy,
} from '../src/systems/local-missions';
import { completeForestRoute, findSpareScroll, forestExamSpots, forestRoute, forestScrollStatus, gradeWrittenExam, writtenExam, writtenPassed } from '../src/systems/chunin';
import { guyPreference, requestGuyTeam } from '../src/systems/team-guy';
import { ToraGame } from '../src/scenes/tora';
import { CHARACTERS, GUY_TEAM, CLASSMATES } from '../src/data/characters';
import { answerConversation, conversation } from '../src/content/conversations';
import { supportAffinity } from '../src/systems/genin';
import { departForWaves, followRoadTracks, pendingWaveStops, reachRoadCamp, recordWaveStop, wavesStage } from '../src/systems/waves';
import { atEvacuationCheckpoint, chooseInvasionRoute, escortGroup, evacuationCount, groupSafe, invasionRoute, invasionSpots,
  reachEvacuationCheckpoint, rescueEvacuationGroup, secureInvasionRoute, startEvacuation } from '../src/systems/invasion';
import { nextTsunadeContact, pendingSunaGuards, recordSunaGuard, recordSunaLead, recordTsunadeContact, SUNA_GUARDS, SUNA_LEADS, sunaLead, sunaLeadReady } from '../src/systems/suna';
import { AKATSUKI_CLUES, AKATSUKI_ROUTES, akatsukiSpots, chooseAkatsukiRoute, finishNarutoEscort,
  narutoSafety, openAkatsukiPassage, recordAkatsukiClue, recordItachiEncounter, startNarutoEscort } from '../src/systems/akatsuki';
import { RESCUE_BRIEFING, RESCUE_EXIT, RESCUE_PATHS, chooseRescueRoute, confirmRescueTrail, defeatSoundMember, formRescueTeam,
  prepareRescueApproach, rescueGuide, rescueRoute, rescueSpots, rescueWins } from '../src/systems/rescue';
import { VALE_LOOKOUT, VALE_REST, recordValleyDuel, restAtValley, turnInValleyReport,
  valleyEnding, valleyReportPending, valleySpots, visitValleyLookout } from '../src/systems/valley';
import {
  acceptMission, activeAssignment, assignmentPaused, beginGenin, checkPatrolPost, collectSupply, combatStats, deferMission, finishGenin, geninStage,
  missionDeferred, MISSION_OFFERS, pauseAssignment, pendingMission, pendingSupplies, type MissionOffer,
  recordSealClue, reportPatrol, rescueTora, resolveBells, sealCase, senseiId, setToraPlan, settlePatrolDuel,
  solveSealCase, SUPPLIES, teamMembers, toraRoute, toraTactic, turnInSupplies, turnInTora,
} from '../src/systems/genin';

const profile: Profile = {
  name: 'Kenji', sex: 'Masculino', village: 'Konoha', clan: 'Sem clã', element: 'Fogo', talent: 'Taijutsu',
  attribute: 'Velocidade', past: 'Família de artesãos', skin: 'Clara', hair: 'Preto', cut: 'Curto', coat: 'Índigo',
  trim: 'Laranja', accessory: 'Nenhum', mark: 'Nenhuma', band: 'Azul',
};
const fresh = (fidelity: Campaign['settings']['fidelity'] = 'equilibrado', seed = 42) =>
  newCampaign(profile, { difficulty: 'normal', fidelity }, seed);

describe('A ronda do ponto cego', () => {
  function genin() {
    const c = fresh();
    Object.assign(c, { version: '0.5.51', map: 'campo', era: 'classico', rank: 'Genin', period: 1, day: 20 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    c.profile.clan = 'Hyūga';
    c.jutsus['juken-inicial'] = 45;
    return decode(JSON.stringify(c));
  }

  it('exige a visão de campo e preserva cada descoberta entre tentativas e recargas', () => {
    let c = genin();
    const [north, south] = HYUGA_LOOKOUTS;
    const { xp, ryo, actions } = c;
    expect(startHyugaPatrol(c)).toBe(false);
    c.flags['byakugan-visao-de-campo'] = true;
    c.profile.clan = 'Uchiha';
    expect(startHyugaPatrol(c)).toBe(false);
    c.profile.clan = 'Hyūga';
    expect(startHyugaPatrol(c)).toBe(true);
    expect(startHyugaPatrol(c)).toBe(false);
    expect(hyugaPatrolSpots(c)).toEqual([north, south]);
    expect(attemptHyugaScan(c, south.id, 1)).toBeUndefined();
    Object.assign(c, { map: 'bosque', x: south.x, y: south.y, chakra: 4 });
    expect(attemptHyugaScan(c, north.id, 1)).toBeUndefined();
    expect(attemptHyugaScan(c, south.id, 1)).toBeUndefined();
    c.chakra = 20;
    expect(attemptHyugaScan(c, south.id, NaN)).toBeUndefined();
    expect(attemptHyugaScan(c, south.id, 0.5)).toEqual({ passed: false });
    expect(c.chakra).toBe(15);
    expect(hyugaPatrolNotes(c)).toEqual([]);
    expect(attemptHyugaScan(c, south.id, 0.75)).toEqual({ passed: true });
    c = decode(JSON.stringify(c));
    expect(hyugaPatrolNotes(c)).toEqual([south]);
    expect(attemptHyugaScan(c, south.id, 1)).toBeUndefined();
    expect(c.chakra).toBe(10);
    Object.assign(c, { x: north.x, y: north.y });
    c.flags['bosque-iori'] = 'escolta';
    expect(hyugaPatrolSpots(c)).toEqual([]);
    expect(attemptHyugaScan(c, north.id, 1)).toBeUndefined();
    c.flags['bosque-iori'] = 'relato';
    expect(attemptHyugaScan(c, north.id, 1)).toEqual({ passed: true });
    expect(hyugaPatrolSpots(c)).toEqual([HYUGA_WARD]);
    expect(releaseHyugaWard(c, 'desvio')).toBe(false);
    Object.assign(c, { x: HYUGA_WARD.x, y: HYUGA_WARD.y });
    expect(releaseHyugaWard(c, 'luz')).toBe(false);
    expect(releaseHyugaWard(c, 'desvio')).toBe(true);
    expect(finishHyugaPatrol(c)).toBe(false);
    c.map = 'campo';
    const { amizade, confianca } = c.npcs.hinata.bond;
    expect(finishHyugaPatrol(c)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(finishHyugaPatrol(c)).toBe(false);
    expect(hyugaPatrolStage(c)).toBe('concluida');
    expect(c).toMatchObject({ xp: xp + 70, ryo: ryo + 60, actions });
    expect(c.npcs.hinata.bond).toMatchObject({ amizade: amizade + 3, confianca: confianca + 4 });
  });

  it('habilita a prática de Neji após a ronda e aplica os custos uma vez por tentativa', () => {
    const c = genin();
    c.flags['byakugan-visao-de-campo'] = true;
    expect(hyugaPalmsTrial(c)).toBeUndefined();
    c.flags['missao-ronda-hyuga'] = 'concluida';
    Object.assign(c.stats, { 'Percepção': 6, Taijutsu: 5, 'Controle de chakra': 5 });
    expect(hyugaPalmsTrial(c)?.missing).toEqual(['Palma do Jūken 45/50%']);
    c.jutsus['juken-inicial'] = 50;
    Object.assign(c, { actions: 3, chakra: 18, stamina: 15 });
    c.period = 2;
    expect(attemptHyugaPalms(c, 1)).toBeUndefined();
    c.period = 1;
    expect(attemptHyugaPalms(c, 0.5)).toEqual({ passed: false, nightfall: false });
    expect(c).toMatchObject({ actions: 2, chakra: 12, stamina: 10 });
    expect(attemptHyugaPalms(c, 2 / 3)).toEqual({ passed: true, nightfall: false });
    expect(c).toMatchObject({ actions: 1, chakra: 6, stamina: 5 });
    const restored = decode(JSON.stringify(c));
    expect(restored.jutsus[HYUGA_PALMS]).toBe(35);
    expect(attemptHyugaPalms(restored, 1)).toBeUndefined();
  });
});

describe('O fecho da margem', () => {
  function veteran() {
    const c = fresh();
    c.profile.clan = 'Uzumaki';
    learn(c, UZUMAKI_SEAL, 35);
    Object.assign(c, { version: '0.5.52', era: 'classico', map: 'torre', rank: 'Genin',
      day: 20, period: 1, x: TOWER_RECEPTION.x, y: TOWER_RECEPTION.y + 8 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return decode(JSON.stringify(c));
  }

  it('oferece a investigação depois da formação a quem já aprendeu o Selo de Dissipação', () => {
    const c = veteran();
    expect(offerUzumakiArchive(c)).toBe(true);
    expect(uzumakiArchiveSpots(c, 'bosque')).toEqual([]);
    c.profile.clan = 'Sem clã';
    expect(offerUzumakiArchive(c)).toBe(false);
    c.profile.clan = 'Uzumaki';
    delete c.jutsus[UZUMAKI_SEAL];
    expect(offerUzumakiArchive(c)).toBe(false);
    learn(c, UZUMAKI_SEAL, 35);
    c.flags['genin-etapa'] = 'ondas';
    expect(offerUzumakiArchive(c)).toBe(false);
    c.flags['genin-etapa'] = 'concluida';
    c.x = TOWER_ENTRY.x;
    expect(offerUzumakiArchive(c)).toBe(false);
    c.x = TOWER_RECEPTION.x;
    expect(startUzumakiArchive(c)).toBe(true);
    expect(startUzumakiArchive(c)).toBe(false);
    expect(uzumakiArchiveSpots(c, 'torre')).toEqual([]);
    expect(uzumakiArchiveSpots(c, 'bosque')).toEqual([UZUMAKI_MARK]);
  });

  it('guarda a inscrição e o cofre revelado, cobra as tentativas e aplica o avanço de selamento uma vez', () => {
    let c = veteran();
    const { xp, ryo, actions, period } = c;
    c.statXp['Fūinjutsu'] = 0;
    c.stats['Fūinjutsu'] = 2;
    expect(startUzumakiArchive(c)).toBe(true);
    Object.assign(c, { map: 'bosque', x: UZUMAKI_VEIL.x, y: UZUMAKI_VEIL.y, chakra: 23 });
    expect(recoverUzumakiLedger(c)).toBe(false);
    expect(attemptUzumakiVeil(c, 'interrompida', 1)).toBeUndefined();
    Object.assign(c, { x: UZUMAKI_MARK.x, y: UZUMAKI_MARK.y });
    expect(readUzumakiMark(c)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(uzumakiArchiveSpots(c, 'bosque')).toEqual([UZUMAKI_VEIL]);
    expect(attemptUzumakiVeil(c, 'interrompida', 1)).toBeUndefined();
    Object.assign(c, { x: UZUMAKI_VEIL.x, y: UZUMAKI_VEIL.y });
    c.flags['bosque-iori'] = 'escolta';
    expect(uzumakiArchiveSpots(c, 'bosque')).toEqual([]);
    expect(attemptUzumakiVeil(c, 'interrompida', 1)).toBeUndefined();
    c.flags['bosque-iori'] = 'relato';
    expect(attemptUzumakiVeil(c, 'interrompida', NaN)).toBeUndefined();
    expect(c.chakra).toBe(23);
    expect(attemptUzumakiVeil(c, 'inteira', 1)).toEqual({ passed: false });
    expect(attemptUzumakiVeil(c, 'interrompida', 0.5)).toEqual({ passed: false });
    expect(c.chakra).toBe(11);
    expect(uzumakiArchiveStage(c)).toBe('fecho');
    c.chakra = 5;
    expect(attemptUzumakiVeil(c, 'interrompida', 1)).toBeUndefined();
    c.chakra = 11;
    expect(attemptUzumakiVeil(c, 'interrompida', 0.75)).toEqual({ passed: true });
    c = decode(JSON.stringify(c));
    expect(c).toMatchObject({ chakra: 5, actions, period });
    expect(uzumakiArchiveSpots(c, 'bosque')).toEqual([UZUMAKI_CHEST]);
    expect(recoverUzumakiLedger(c)).toBe(true);
    expect(recoverUzumakiLedger(c)).toBe(false);
    expect(finishUzumakiArchive(c)).toBeUndefined();
    Object.assign(c, { map: 'torre', x: TOWER_RECEPTION.x, y: TOWER_RECEPTION.y + 8 });
    expect(finishUzumakiArchive(c)).toMatchObject({ gains: 1, xp: 65 });
    c = decode(JSON.stringify(c));
    expect(c).toMatchObject({ xp: xp + 65, ryo: ryo + 55, actions, period });
    expect(c.stats['Fūinjutsu']).toBe(3);
    expect(c.jutsus[UZUMAKI_SEAL]).toBe(44.9);
    expect(uzumakiArchiveStage(c)).toBe('concluida');
    expect(finishUzumakiArchive(c)).toBeUndefined();
  });
});

describe('Dojô Hyūga', () => {
  function graduate() {
    const c = fresh();
    Object.assign(c, { version: '0.5.54', era: 'classico', rank: 'Genin', map: 'rua', x: HYUGA_DOJO_DOOR.x,
      y: HYUGA_DOJO_DOOR.y + 8, day: 20, period: 0 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    c.profile.clan = 'Hyūga';
    learn(c, 'juken-inicial', 45);
    return c;
  }

  it('ensina Kaiten após dominar as duas técnicas e compartilha o limite diário do tatami', () => {
    let c = graduate();
    Object.assign(c, { version: '0.5.55', map: 'dojo-hyuga', ...HYUGA_DOJO_ENTRY, chakra: 24, stamina: 20 });
    Object.assign(c.stats, { Taijutsu: 7, Percepção: 6, 'Controle de chakra': 7, Resistência: 5 });
    expect(kaitenLesson(c)).toBeUndefined();
    learn(c, HYUGA_PALMS, 35);
    expect(kaitenLesson(c)?.missing).toEqual(['Palma do Jūken 45/60%', 'Duas Palmas 35/45%']);
    expect(learnKaitenAtDojo(c, 1)).toBeUndefined();
    c.jutsus['juken-inicial'] = 60;
    c.jutsus[HYUGA_PALMS] = 45;
    expect(kaitenLesson(c)?.missing).toEqual([]);
    c.period = 1;
    expect(learnKaitenAtDojo(c, 1)).toBeUndefined();
    c.period = 0;
    const actions = c.actions;
    expect(learnKaitenAtDojo(c, 0.5)).toEqual({ passed: false });
    expect(c).toMatchObject({ chakra: 16, stamina: 15, actions });
    expect(dojoPracticeUsed(c)).toBe(false);
    expect(learnKaitenAtDojo(c, 0.75)).toEqual({ passed: true });
    c = decode(JSON.stringify(c));
    expect(c).toMatchObject({ chakra: 8, stamina: 10, period: 0, actions });
    expect(kaitenLesson(c)).toBeUndefined();
    expect(c.jutsus[HYUGA_KAITEN]).toBe(35);
    expect(completeDojoPractice(c, HYUGA_KAITEN, 1)).toBeUndefined();
    sleep(c);
    expect(completeDojoPractice(c, HYUGA_KAITEN, 1)?.passed).toBe(true);
  });

  it('dá acesso depois da graduação e encaixa os instrutores sem tirar a agenda de treino anterior', () => {
    const c = graduate();
    c.era = 'academia';
    expect(canEnterHyugaDojo(c)).toBe(false);
    c.era = 'classico';
    expect(canEnterHyugaDojo(c)).toBe(true);
    expect(npcAgenda(c)).toContainEqual(expect.objectContaining({ id: 'neji', ...HYUGA_NEJI_POST }));
    expect(npcAgenda(c)).toContainEqual(expect.objectContaining({ id: 'hinata', ...HYUGA_HINATA_POST }));
    const afternoon = npcAgenda(c, false, 1);
    for (const id of ['neji', 'hinata']) {
      expect(afternoon.filter(npc => npc.id === id)).toEqual([expect.objectContaining({ map: 'campo' })]);
    }
    c.x -= 50;
    expect(canEnterHyugaDojo(c)).toBe(false);
    c.x = HYUGA_DOJO_DOOR.x;
    c.flags.equipe = 'neji,tenten';
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'som');
    c.flags['equipe-em-campo'] = 'som';
    expect(npcAgenda(c).find(npc => npc.id === 'neji')).not.toMatchObject({ map: 'dojo-hyuga' });
  });

  it('liga a entrada ao tatami, aos instrutores, ao quadro e à saída usando as colisões reais', () => {
    const map = { bounds: HYUGA_DOJO_BOUNDS, walls: HYUGA_DOJO_WALLS } as GameMap;
    const todo: [number, number][] = [[HYUGA_DOJO_ENTRY.x, HYUGA_DOJO_ENTRY.y]];
    const reachable = new Set<string>(todo.map(pair => pair.join(',')));
    for (const [x, y] of todo) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const next: [number, number] = [x + dx, y + dy];
      const key = next.join(',');
      if (reachable.has(key) || blocked(map, ...next)) continue;
      reachable.add(key);
      todo.push(next);
    }
    for (const point of [HYUGA_DOJO_TARGET, HYUGA_DOJO_BOARD, HYUGA_NEJI_POST, HYUGA_HINATA_POST]) {
      expect(reachable.has(`${point.x},${point.y}`)).toBe(true);
    }
    expect(reachable.has(`${HYUGA_DOJO_ENTRY.x},${HYUGA_DOJO_EXIT.y}`)).toBe(true);
    expect(blocked(map, HYUGA_DOJO_TARGET.x, 125)).toBe(true);
  });

  it('conserva a prática e o local ao recarregar, gasta recursos e permite uma conclusão por manhã', () => {
    let c = graduate();
    expect(completeDojoPractice(c, 'juken-inicial', 1)).toBeUndefined();
    Object.assign(c, { map: 'dojo-hyuga', ...HYUGA_DOJO_ENTRY, chakra: 20, stamina: 18 });
    const { actions } = c;
    expect(hyugaDojoPracticeOptions(c)).toEqual(['juken-inicial']);
    expect(completeDojoPractice(c, HYUGA_PALMS, 1)).toBeUndefined();
    c.profile.clan = 'Uchiha';
    expect(completeDojoPractice(c, 'juken-inicial', 1)).toBeUndefined();
    c.profile.clan = 'Hyūga';
    expect(completeDojoPractice(c, 'juken-inicial', 0.5)).toEqual({ passed: false, mastery: 0 });
    expect(c).toMatchObject({ chakra: 14, stamina: 14, actions, period: 0 });
    expect(dojoPracticeUsed(c)).toBe(false);
    learn(c, HYUGA_PALMS, 35);
    expect(completeDojoPractice(c, HYUGA_PALMS, 0.75)?.passed).toBe(true);
    c = decode(JSON.stringify(c));
    expect(c).toMatchObject({ map: 'dojo-hyuga', chakra: 8, stamina: 10, period: 0, actions });
    expect(c.jutsus[HYUGA_PALMS]).toBe(43.9);
    expect(dojoPracticeUsed(c)).toBe(true);
    expect(completeDojoPractice(c, 'juken-inicial', 1)).toBeUndefined();
    sleep(c);
    expect(dojoPracticeUsed(c)).toBe(false);
    expect(completeDojoPractice(c, 'juken-inicial', 1)?.passed).toBe(true);
  });
});

describe('Entre as sombras da ponte', () => {
  function scout() {
    const c = fresh();
    c.profile.clan = 'Nara';
    learn(c, NARA_SHADOW, 35);
    Object.assign(c, { version: '0.5.53', era: 'classico', map: 'campo', rank: 'Genin', day: 20, period: 1 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return decode(JSON.stringify(c));
  }

  it('usa o instrutor da rotina, o selo de formação e a técnica aprendida para oferecer a missão', () => {
    const c = scout();
    expect(npcAgenda(c).find(point => point.id === 'shikamaru')).toMatchObject({ map: 'campo', x: 151, y: 260 });
    expect(offerNaraCrossing(c)).toBe(true);
    expect(naraCrossingSpots(c, 'bosque')).toEqual([]);
    c.profile.clan = 'Uzumaki';
    expect(startNaraCrossing(c)).toBe(false);
    c.profile.clan = 'Nara';
    c.period = 0;
    expect(startNaraCrossing(c)).toBe(false);
    c.period = 1;
    delete c.jutsus[NARA_SHADOW];
    expect(startNaraCrossing(c)).toBe(false);
    learn(c, NARA_SHADOW, 35);
    expect(startNaraCrossing(c)).toBe(true);
    expect(startNaraCrossing(c)).toBe(false);
    expect(naraCrossingSpots(c, 'bosque')).toEqual([NARA_LOOKOUT]);
  });

  it.each([[NARA_POSTS[0], 1, 2], [NARA_POSTS[1], 5, 4]] as const)
    ('permite usar a posição %o, guarda o resultado e paga uma única vez', (post, litStep, coveredStep) => {
      let c = scout();
      const { xp, ryo, actions } = c;
      const { respeito, confianca } = c.npcs.shikamaru.bond;
      expect(startNaraCrossing(c)).toBe(true);
      Object.assign(c, { map: 'bosque', x: post.x, y: post.y, chakra: 30 });
      expect(castNaraCrossing(c, post.id, coveredStep)).toBeUndefined();
      Object.assign(c, { x: NARA_LOOKOUT.x, y: NARA_LOOKOUT.y });
      expect(readNaraLookout(c)).toBe(true);
      expect(naraCrossingSpots(c, 'campo')).toEqual([]);
      expect(naraCrossingSpots(c, 'bosque')).toEqual(NARA_POSTS);
      expect(castNaraCrossing(c, post.id, coveredStep)).toBeUndefined();
      Object.assign(c, { x: post.x, y: post.y, period: 2 });
      expect(castNaraCrossing(c, post.id, coveredStep)).toBeUndefined();
      c.period = 1;
      c.flags['bosque-iori'] = 'escolta';
      expect(naraCrossingSpots(c, 'bosque')).toEqual([]);
      expect(castNaraCrossing(c, post.id, coveredStep)).toBeUndefined();
      c.flags['bosque-iori'] = 'relato';
      expect(castNaraCrossing(c, post.id, 1.5)).toBeUndefined();
      expect(c.chakra).toBe(30);
      expect(castNaraCrossing(c, post.id, 3)).toEqual({ passed: false, reached: false });
      expect(castNaraCrossing(c, post.id, litStep)).toEqual({ passed: false, reached: true });
      expect(c.chakra).toBe(16);
      expect(naraCrossingStage(c)).toBe('travessia');
      expect(castNaraCrossing(c, post.id, coveredStep)).toEqual({ passed: true, reached: true });
      c = decode(JSON.stringify(c));
      expect(c.chakra).toBe(9);
      expect(naraSuccessfulPost(c)).toEqual(post);
      expect(castNaraCrossing(c, post.id, coveredStep)).toBeUndefined();
      expect(finishNaraCrossing(c)).toBeUndefined();
      c.map = 'campo';
      expect(finishNaraCrossing(c)).toBeDefined();
      c = decode(JSON.stringify(c));
      expect(finishNaraCrossing(c)).toBeUndefined();
      expect(naraCrossingStage(c)).toBe('concluida');
      expect(c).toMatchObject({ xp: xp + 70, ryo: ryo + 55, actions });
      expect(c.jutsus[NARA_SHADOW]).toBe(44.9);
      expect(c.npcs.shikamaru.bond).toMatchObject({ respeito: respeito + 4, confianca: confianca + 3 });
    });
});

describe('Circuito da expansão Akimichi', () => {
  it('habilita o circuito depois da primeira expansão e aplica os custos, a aprovação e a recarga', () => {
    let c = fresh();
    Object.assign(c, { version: '0.5.56', era: 'classico', rank: 'Genin', map: 'campo', period: 1, actions: 2,
      day: 20, chakra: 14, stamina: 22 });
    c.profile.clan = 'Akimichi';
    Object.assign(c.stats, { Força: 7, Resistência: 6, 'Controle de chakra': 5 });
    expect(akimichiRollLesson(c)).toBeUndefined();
    learn(c, AKIMICHI_EXPANSION, 45);
    expect(akimichiRollLesson(c)?.missing).toEqual(['Impacto de Expansão 45/50%']);
    expect(completeAkimichiRollLesson(c, 1)).toBeUndefined();
    c.jutsus[AKIMICHI_EXPANSION] = 50;
    expect(akimichiRollLesson(c)?.missing).toEqual([]);
    c.map = 'rua';
    expect(completeAkimichiRollLesson(c, 1)).toBeUndefined();
    c.map = 'campo';
    expect(completeAkimichiRollLesson(c, 0.5)).toEqual({ passed: false, nightfall: false });
    expect(c).toMatchObject({ chakra: 10, stamina: 14, actions: 1 });
    expect(c.jutsus[AKIMICHI_ROLL]).toBeUndefined();
    expect(completeAkimichiRollLesson(c, 0.75)).toEqual({ passed: true, nightfall: true });
    c = decode(JSON.stringify(c));
    expect(c).toMatchObject({ chakra: 6, stamina: 6, actions: 0, period: 2 });
    expect(c.jutsus[AKIMICHI_ROLL]).toBe(35);
    expect(akimichiRollLesson(c)).toBeUndefined();
    expect(completeAkimichiRollLesson(c, 1)).toBeUndefined();
  });
});

describe('A pausa no sinal', () => {
  function scout() {
    const c = fresh();
    c.profile.clan = 'Yamanaka';
    Object.assign(c, { version: '0.5.57', era: 'classico', rank: 'Genin', map: 'campo', period: 1, actions: 3, day: 20 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('só revela os postos ao Yamanaka iniciado e cobra fôlego somente quando falha na posição exposta', () => {
    let c = scout();
    expect(offerYamanakaSignal(c)).toBe(false);
    learn(c, YAMANAKA_PULSE, 35);
    c.profile.clan = 'Uchiha';
    expect(offerYamanakaSignal(c)).toBe(false);
    c.profile.clan = 'Yamanaka';
    expect(startYamanakaSignal(c)).toBe(true);
    expect(startYamanakaSignal(c)).toBe(false);
    expect(yamanakaSignalSpots(c, 'bosque')).toEqual(YAMANAKA_LISTEN_POSTS);
    const [cover, open] = YAMANAKA_LISTEN_POSTS;
    Object.assign(c, { map: 'bosque', x: cover.x, y: cover.y, chakra: 24, stamina: 10 });
    expect(attemptYamanakaListen(c, open.id, 1)).toBeUndefined();
    expect(attemptYamanakaListen(c, cover.id, Infinity)).toBeUndefined();
    expect(attemptYamanakaListen(c, cover.id, 0.5)).toEqual({ passed: false, lost: 0 });
    expect(c).toMatchObject({ chakra: 16, stamina: 10, actions: 3 });
    Object.assign(c, { x: open.x, y: open.y });
    c.flags['bosque-iori'] = 'escolta';
    expect(yamanakaSignalSpots(c, 'bosque')).toEqual([]);
    expect(attemptYamanakaListen(c, open.id, 1)).toBeUndefined();
    c.flags['bosque-iori'] = 'relato';
    expect(attemptYamanakaListen(c, open.id, 0.5)).toEqual({ passed: false, lost: 4 });
    expect(c).toMatchObject({ chakra: 8, stamina: 6, actions: 3 });
    expect(attemptYamanakaListen(c, open.id, 0.75)).toEqual({ passed: true, lost: 0 });
    c = decode(JSON.stringify(c));
    expect(yamanakaSignalStage(c)).toBe('aviso');
    expect(yamanakaSignalSpots(c, 'bosque')).toEqual(YAMANAKA_RETURN_POSTS);
    expect(attemptYamanakaListen(c, open.id, 1)).toBeUndefined();
  });

  it.each(YAMANAKA_RETURN_POSTS)('registra a rota $route, paga seus efeitos uma vez e mantém o relato no save', post => {
    let c = scout();
    learn(c, YAMANAKA_PULSE, 35);
    const { xp, ryo, reputation, actions } = c;
    const trust = c.npcs.ino.bond.confianca;
    const [cover] = YAMANAKA_LISTEN_POSTS;
    const mental = post.route === 'mensagem';
    expect(startYamanakaSignal(c)).toBe(true);
    Object.assign(c, { map: 'bosque', x: cover.x, y: cover.y, chakra: mental ? 15 : 8 });
    expect(attemptYamanakaListen(c, cover.id, 1)).toEqual({ passed: true, lost: 0 });
    expect(reportYamanakaSignal(c, post.id)).toBe(false);
    Object.assign(c, { x: post.x, y: post.y });
    if (mental) {
      c.chakra = 3;
      expect(reportYamanakaSignal(c, post.id)).toBe(false);
      expect(yamanakaSignalStage(c)).toBe('aviso');
      c.chakra = 7;
    }
    expect(reportYamanakaSignal(c, post.id)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(yamanakaReport(c)).toBe(post.route);
    expect(reportYamanakaSignal(c, post.id)).toBe(false);
    expect(c.chakra).toBe(mental ? 3 : 0);
    expect(finishYamanakaSignal(c)).toBeUndefined();
    c.map = 'campo';
    expect(finishYamanakaSignal(c)?.reputation).toBe(mental ? 0 : 2);
    c = decode(JSON.stringify(c));
    expect(yamanakaSignalStage(c)).toBe('concluida');
    expect(finishYamanakaSignal(c)).toBeUndefined();
    expect(c).toMatchObject({ xp: xp + 70, ryo: ryo + 55, reputation: reputation + (mental ? 0 : 2), actions });
    expect(c.npcs.ino.bond.confianca).toBe(trust + (mental ? 5 : 2));
    expect(c.jutsus[YAMANAKA_PULSE]).toBe(43.5);
  });
});

describe('Por baixo das folhas', () => {
  function scout(seed = 42) {
    const c = fresh('equilibrado', seed);
    c.profile.clan = 'Aburame';
    Object.assign(c, { version: '0.5.58', era: 'classico', rank: 'Genin', map: 'campo', period: 1, actions: 3, day: 20 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('preserva as porções enviadas no save e só libera as pistas quando a colônia retorna à pedra', () => {
    let c = scout();
    expect(startAburameScout(c)).toBe(false);
    expect(aburameCapacity(c)).toBe(2);
    learn(c, ABURAME_SWARM, 35);
    expect(startAburameScout(c)).toBe(true);
    const [north, south] = ABURAME_ROUTES;
    expect(aburameScoutSpots(c, 'bosque')).toEqual([north.launch, south.launch]);
    Object.assign(c, { map: 'bosque', x: north.launch.x, y: north.launch.y, chakra: 12 });
    expect(dispatchAburameScouts(c, south.launch.id)).toBe(false);
    expect(dispatchAburameScouts(c, north.launch.id)).toBe(true);
    expect(dispatchAburameScouts(c, north.launch.id)).toBe(false);
    expect(aburameCapacity(c)).toBe(1);
    expect(aburameScoutNotes(c)).toEqual([]);
    expect(aburameScoutSpots(c, 'bosque')).toEqual([south.launch, ABURAME_RETURN]);
    Object.assign(c, { x: south.launch.x, y: south.launch.y });
    expect(dispatchAburameScouts(c, south.launch.id)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(c).toMatchObject({ chakra: 6, actions: 3 });
    expect(aburameCapacity(c)).toBe(0);
    expect(collectAburameScouts(c)).toEqual([]);
    Object.assign(c, { x: ABURAME_RETURN.x, y: ABURAME_RETURN.y });
    c.flags['bosque-iori'] = 'escolta';
    expect(aburameScoutSpots(c, 'bosque')).toEqual([]);
    expect(collectAburameScouts(c)).toEqual([]);
    c.flags['bosque-iori'] = 'relato';
    expect(collectAburameScouts(c)).toEqual([north, south]);
    expect(collectAburameScouts(c)).toEqual([]);
    expect(aburameCapacity(c)).toBe(2);
    expect(aburameScoutSpots(c, 'bosque')).toEqual([north.crossing, south.crossing]);
  });

  it.each([[42, 0, 4], [43, 0, 0], [42, 1, 0]] as const)
    ('permite verificar só a saída reconhecida e aplica o custo da rota (%s, %s)', (seed, selected, cost) => {
      let c = scout(seed);
      learn(c, ABURAME_SWARM, 35);
      expect(startAburameScout(c)).toBe(true);
      const route = ABURAME_ROUTES[selected];
      const other = ABURAME_ROUTES[selected === 0 ? 1 : 0];
      expect(aburameNeedsPrep(c, route)).toBe(cost > 0);
      const { xp, ryo } = c;
      Object.assign(c, { map: 'bosque', x: route.launch.x, y: route.launch.y });
      expect(dispatchAburameScouts(c, route.launch.id)).toBe(true);
      Object.assign(c, { x: route.crossing.x, y: route.crossing.y });
      expect(verifyAburameRoute(c, route.crossing.id)).toBe(false);
      Object.assign(c, { x: ABURAME_RETURN.x, y: ABURAME_RETURN.y });
      expect(collectAburameScouts(c)).toEqual([route]);
      Object.assign(c, { x: other.crossing.x, y: other.crossing.y });
      expect(verifyAburameRoute(c, other.crossing.id)).toBe(false);
      Object.assign(c, { x: route.crossing.x, y: route.crossing.y, stamina: 0 });
      if (cost) expect(verifyAburameRoute(c, route.crossing.id)).toBe(false);
      c.stamina = 10;
      expect(verifyAburameRoute(c, route.crossing.id)).toBe(true);
      expect(verifyAburameRoute(c, route.crossing.id)).toBe(false);
      c = decode(JSON.stringify(c));
      expect(aburameChosenRoute(c)).toEqual(route);
      expect(c.stamina).toBe(10 - cost);
      expect(finishAburameScout(c)).toBeUndefined();
      c.map = 'campo';
      expect(finishAburameScout(c)?.mastery).toBe(8.5);
      expect(finishAburameScout(c)).toBeUndefined();
      expect(c).toMatchObject({ xp: xp + 70, ryo: ryo + 55, actions: 3 });
      expect(aburameScoutStage(c)).toBe('concluida');
    });
});

describe('Rastro de cânfora', () => {
  function patrol(seed = 42) {
    const c = fresh('equilibrado', seed);
    c.profile.clan = 'Inuzuka';
    Object.assign(c, { version: '0.5.59', map: 'campo', era: 'classico', rank: 'Genin', period: 1, day: 20, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8, 'inuzuka-companheiro': 'Kumo', 'inuzuka-vinculo': 36 });
    return c;
  }

  it('requer um companheiro e mantém as pistas e a suspensão da patrulha ao recarregar', () => {
    let c = patrol();
    expect(startInuzukaPatrol(c)).toBe(false);
    learn(c, INUZUKA_DASH, 35);
    c.period = 0;
    expect(startInuzukaPatrol(c)).toBe(false);
    c.period = 1;
    expect(startInuzukaPatrol(c)).toBe(true);
    expect(startInuzukaPatrol(c)).toBe(false);
    expect(inuzukaPatrolCompanion(c)).toBeUndefined();
    const [north, south] = INUZUKA_TRAILS;
    expect(inuzukaPatrolSpots(c, 'bosque')).toEqual([north.scent, south.scent]);
    Object.assign(c, { map: 'bosque', x: north.scent.x, y: north.scent.y });
    expect(inuzukaPatrolCompanion(c)).toEqual({ name: 'Kumo', bond: 36 });
    expect(checkInuzukaScent(c, south.scent.id)).toBeUndefined();
    expect(checkInuzukaScent(c, north.scent.id)).toEqual(north);
    expect(checkInuzukaScent(c, north.scent.id)).toBeUndefined();
    c = decode(JSON.stringify(c));
    expect(inuzukaPatrolScentNotes(c)).toEqual([north]);
    expect(inuzukaPatrolSpots(c, 'bosque')).toEqual([south.scent]);
    Object.assign(c, { x: south.scent.x, y: south.scent.y });
    c.flags['bosque-iori'] = 'escolta';
    expect(inuzukaPatrolCompanion(c)).toBeUndefined();
    expect(inuzukaPatrolSpots(c, 'bosque')).toEqual([]);
    expect(checkInuzukaScent(c, south.scent.id)).toBeUndefined();
    c.flags['bosque-iori'] = 'relato';
    expect(checkInuzukaScent(c, south.scent.id)).toEqual(south);
    expect(inuzukaPatrolSpots(c, 'bosque')).toEqual([north.bank, south.bank]);
    expect(c.actions).toBe(3);
  });

  it.each([[42, 0, 'dupla'], [43, 1, 'guarda']] as const)
    ('exige a margem indicada pelos rastros e aplica o desfecho apenas uma vez (%s, %s, %s)', (seed, index, choice) => {
      let c = patrol(seed);
      learn(c, INUZUKA_DASH, 35);
      expect(startInuzukaPatrol(c)).toBe(true);
      const target = INUZUKA_TRAILS[index], other = INUZUKA_TRAILS[index === 0 ? 1 : 0];
      expect(inuzukaScentIsFresh(c, target)).toBe(true);
      expect(inuzukaScentIsFresh(c, other)).toBe(false);
      Object.assign(c, { map: 'bosque', x: target.bank.x, y: target.bank.y });
      expect(secureInuzukaBag(c, target.bank.id, choice)).toBe(false);
      for (const trail of INUZUKA_TRAILS) {
        Object.assign(c, { x: trail.scent.x, y: trail.scent.y });
        expect(checkInuzukaScent(c, trail.scent.id)).toEqual(trail);
      }
      Object.assign(c, { x: other.bank.x, y: other.bank.y });
      expect(secureInuzukaBag(c, other.bank.id, choice)).toBe(false);
      Object.assign(c, { x: target.bank.x, y: target.bank.y, stamina: 0 });
      expect(secureInuzukaBag(c, target.bank.id, 'dupla')).toBe(false);
      const duo = choice === 'dupla';
      c.stamina = duo ? 4 : 0;
      expect(secureInuzukaBag(c, target.bank.id, choice)).toBe(true);
      expect(secureInuzukaBag(c, target.bank.id, choice)).toBe(false);
      c = decode(JSON.stringify(c));
      expect(c.stamina).toBe(0);
      expect(inuzukaPatrolCompanion(c)).toEqual({ name: 'Kumo', bond: duo ? 42 : 36 });
      expect(inuzukaCompanion(c)?.bond).toBe(duo ? 42 : 36);
      expect(inuzukaPatrolReport(c)).toEqual({ trail: target, choice });
      expect(finishInuzukaPatrol(c)).toBeUndefined();
      const { xp, ryo, reputation } = c;
      const trust = c.npcs.kiba.bond.confianca;
      c.map = 'campo';
      expect(finishInuzukaPatrol(c)).toEqual({ reputation: duo ? 0 : 1, mastery: 8.5 });
      expect(finishInuzukaPatrol(c)).toBeUndefined();
      expect(inuzukaPatrolStage(c)).toBe('concluida');
      expect(c).toMatchObject({ xp: xp + 65, ryo: ryo + 50, reputation: reputation + (duo ? 0 : 1), actions: 3 });
      expect(c.npcs.kiba.bond.confianca).toBe(trust + 4);
    });
});

describe('Remédios para o abrigo', () => {
  function courier() {
    const c = fresh('equilibrado', 60);
    c.profile.clan = 'Senju';
    Object.assign(c, { version: '0.5.60', map: 'hospital', era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  function at(c: Campaign, point: { x: number; y: number }) {
    Object.assign(c, { map: 'bosque', x: point.x, y: point.y });
  }

  it('exige o treino com Kaede, guarda a carga e suspende a tarefa durante a escolta', () => {
    const c = courier();
    expect(startSenjuDelivery(c)).toBe(false);
    learn(c, SENJU_BREATH, 35);
    c.period = 2;
    expect(startSenjuDelivery(c)).toBe(false);
    c.period = 1;
    expect(startSenjuDelivery(c)).toBe(true);
    expect(startSenjuDelivery(c)).toBe(false);
    expect(senjuDeliverySpots(c, 'bosque')).toEqual([SENJU_LOAD]);
    at(c, SENJU_LOAD);
    c.stamina = 4;
    expect(takeSenjuLoad(c)).toBe(false);
    c.stamina = 10;
    c.flags['bosque-iori'] = 'escolta';
    expect(takeSenjuLoad(c)).toBe(false);
    expect(senjuDeliverySpots(c, 'bosque')).toEqual([]);
    c.flags['bosque-iori'] = 'relato';
    expect(takeSenjuLoad(c)).toBe(true);
    expect(takeSenjuLoad(c)).toBe(false);
    expect(c.stamina).toBe(5);
    expect(senjuDeliverySpots(decode(JSON.stringify(c)), 'bosque')).toEqual(SENJU_CROSSINGS);
  });

  it('recupera só o fôlego que falta, uma vez em toda a entrega e sem cobrar se o chakra não alcançar', () => {
    let c = courier();
    learn(c, SENJU_BREATH, 60);
    expect(startSenjuDelivery(c)).toBe(true);
    at(c, SENJU_LOAD);
    expect(takeSenjuLoad(c)).toBe(true);
    const [north, south] = SENJU_CROSSINGS;
    at(c, north);
    const max = maxVitals(c.stats).stamina;
    c.stamina = max;
    c.chakra = 12;
    expect(breatheDuringSenjuDelivery(c, north.id)).toBe(0);
    expect(c.chakra).toBe(12);
    c.stamina -= 3;
    c.chakra = 7;
    expect(breatheDuringSenjuDelivery(c, north.id)).toBe(0);
    c.chakra = 12;
    expect(breatheDuringSenjuDelivery(c, south.id)).toBe(0);
    expect(breatheDuringSenjuDelivery(c, north.id)).toBe(3);
    expect(c.chakra).toBe(4);
    expect(c.stamina).toBe(max);
    c = decode(JSON.stringify(c));
    at(c, south);
    c.chakra = 16;
    c.stamina = 5;
    expect(breatheDuringSenjuDelivery(c, south.id)).toBe(0);
    expect(c).toMatchObject({ stamina: 5, chakra: 16, actions: 3 });
  });

  it.each([0, 1] as const)('atravessa pela rota %s, exige a conferência e entrega o recibo uma única vez', index => {
    let c = courier();
    learn(c, SENJU_BREATH, 35);
    expect(startSenjuDelivery(c)).toBe(true);
    const route = SENJU_CROSSINGS[index];
    at(c, SENJU_LOAD);
    Object.assign(c, { stamina: index === 0 ? 7 : 10, chakra: 10 });
    expect(takeSenjuLoad(c)).toBe(true);
    at(c, route);
    if (index === 0) {
      expect(secureSenjuCrossing(c, route.id)).toBe(false);
      expect(breatheDuringSenjuDelivery(c, route.id)).toBe(8);
    }
    expect(secureSenjuCrossing(c, route.id)).toBe(true);
    expect(c.stamina).toBe(index === 0 ? 1 : 0);
    expect(senjuDeliverySpots(c, 'bosque')).toEqual([route.landing]);
    at(c, SENJU_SHELTER);
    expect(unloadSenjuRemedies(c)).toBe(false);
    const other = SENJU_CROSSINGS[index === 0 ? 1 : 0].landing;
    at(c, other);
    expect(finishSenjuCrossing(c, other.id)).toBe(false);
    c = decode(JSON.stringify(c));
    at(c, route.landing);
    expect(finishSenjuCrossing(c, route.landing.id)).toBe(true);
    at(c, SENJU_SHELTER);
    expect(unloadSenjuRemedies(c)).toBe(true);
    expect(unloadSenjuRemedies(c)).toBe(false);
    expect(finishSenjuDelivery(c)).toBeUndefined();
    const { xp, ryo, reputation } = c;
    const compresses = c.inventory[WOODS_COMPRESS.id] ?? 0;
    Object.assign(c, { map: 'hospital', period: 2 });
    expect(finishSenjuDelivery(c)).toBeUndefined();
    c.period = 0;
    expect(finishSenjuDelivery(c)).toEqual({ reputation: index === 0 ? 1 : 0, mastery: 8.5 });
    expect(finishSenjuDelivery(c)).toBeUndefined();
    expect(senjuDeliveryStage(c)).toBe('concluida');
    expect(c).toMatchObject({ xp: xp + 65, ryo: ryo + 55, reputation: reputation + (index === 0 ? 1 : 0), actions: 3 });
    expect(c.inventory[WOODS_COMPRESS.id] ?? 0).toBe(compresses + index);
  });
});

describe('Sinal entre as margens', () => {
  function signal(seed = 42) {
    const c = fresh('equilibrado', seed);
    c.profile.clan = 'Sarutobi';
    Object.assign(c, { version: '0.5.61', map: 'campo', era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  function at(c: Campaign, point: { x: number; y: number }) {
    Object.assign(c, { map: 'bosque', x: point.x, y: point.y });
  }

  it('libera os braseiros após observar a fita e suspende a atividade na escolta sem apagar o progresso', () => {
    const c = signal();
    expect(startSarutobiSignal(c)).toBe(false);
    learn(c, SARUTOBI_EMBERS, 35);
    c.period = 0;
    expect(startSarutobiSignal(c)).toBe(false);
    c.period = 1;
    expect(startSarutobiSignal(c)).toBe(true);
    expect(startSarutobiSignal(c)).toBe(false);
    expect(sarutobiSignalSpots(c, 'bosque')).toEqual([SARUTOBI_WINDSOCK]);
    at(c, SARUTOBI_POSTS[0]);
    expect(castSarutobiSignal(c, SARUTOBI_POSTS[0].id, 'direto')).toBeUndefined();
    expect(recordSarutobiWind(c)).toBe(false);
    at(c, SARUTOBI_WINDSOCK);
    c.flags['bosque-iori'] = 'escolta';
    expect(recordSarutobiWind(c)).toBe(false);
    expect(sarutobiSignalSpots(c, 'bosque')).toEqual([]);
    c.flags['bosque-iori'] = 'relato';
    expect(recordSarutobiWind(c)).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(sarutobiSignalSpots(loaded, 'bosque')).toEqual(SARUTOBI_POSTS);
    expect(sarutobiTailwind(loaded)).toEqual(SARUTOBI_POSTS[0]);
    expect(loaded.actions).toBe(3);
  });

  it.each([[42, 0, 'direto'], [43, 1, 'direto'], [42, 1, 'anteparo']] as const)
    ('valida o vento e a resposta e concede a recompensa uma vez (%s, %s, %s)', (seed, index, method) => {
      let c = signal(seed);
      learn(c, SARUTOBI_EMBERS, 35);
      expect(startSarutobiSignal(c)).toBe(true);
      at(c, SARUTOBI_WINDSOCK);
      expect(recordSarutobiWind(c)).toBe(true);
      const post = SARUTOBI_POSTS[index];
      const bad = SARUTOBI_POSTS[seed % 2 === 0 ? 1 : 0];
      at(c, bad);
      Object.assign(c, { chakra: 8, stamina: 3 });
      expect(castSarutobiSignal(c, bad.id, 'direto')).toBeUndefined();
      c.chakra = 20;
      expect(castSarutobiSignal(c, bad.id, 'anteparo')).toBeUndefined();
      expect(c).toMatchObject({ chakra: 20, stamina: 3 });
      expect(castSarutobiSignal(c, bad.id, 'direto')).toBe('dispersou');
      expect(c.chakra).toBe(11);
      expect(sarutobiSignalStage(c)).toBe('sinal');
      expect(sarutobiSignalReport(c)).toBeUndefined();
      at(c, SARUTOBI_BEACON);
      expect(confirmSarutobiReply(c)).toBe(false);
      at(c, post);
      c.stamina = 5;
      expect(castSarutobiSignal(c, post.id, method)).toBe('enviado');
      expect(c).toMatchObject({ chakra: 2, stamina: method === 'direto' ? 5 : 1 });
      expect(confirmSarutobiReply(c)).toBe(false);
      c = decode(JSON.stringify(c));
      expect(sarutobiSignalReport(c)).toEqual({ post, method });
      expect(sarutobiSignalSpots(c, 'bosque')).toEqual([SARUTOBI_BEACON]);
      at(c, SARUTOBI_BEACON);
      expect(confirmSarutobiReply(c)).toBe(true);
      expect(confirmSarutobiReply(c)).toBe(false);
      expect(finishSarutobiSignal(c)).toBeUndefined();
      const { xp, ryo } = c;
      const trust = c.npcs.asuma.bond.confianca;
      c.map = 'campo';
      c.period = 0;
      expect(finishSarutobiSignal(c)).toBeUndefined();
      c.period = 1;
      expect(finishSarutobiSignal(c)).toEqual({ mastery: 8.5 });
      expect(finishSarutobiSignal(c)).toBeUndefined();
      expect(sarutobiSignalStage(c)).toBe('concluida');
      expect(c).toMatchObject({ xp: xp + 70, ryo: ryo + 55, actions: 3 });
      expect(c.npcs.asuma.bond.confianca).toBe(trust + 4);
    });
});

describe('Terreno do Vale do Fim', () => {
  it('liga a saída da Academia ao confronto pela travessia de pedra', () => {
    for (let x = 18; x <= VALLEY_SASUKE.x; x++) expect(onValleyFloor(x, VALLEY_ENTRY.y)).toBe(true);
    expect(onValleyFloor(VALE_LOOKOUT.x, VALE_LOOKOUT.y)).toBe(true);
    expect(onValleyFloor(VALE_REST.x, VALE_REST.y)).toBe(true);
    expect(onValleyFloor(325, 238)).toBe(false);
    expect(onValleyFloor(325, 278)).toBe(false);
    expect(onValleyFloor(450, 120)).toBe(false);
  });

  it('realinha uma campanha antiga uma vez, conservando margem e progresso', () => {
    const legacy = fresh();
    legacy.map = 'vale';
    legacy.x = 512;
    legacy.y = 160;
    legacy.flags['vale-chegada'] = true;
    const updated = decode(JSON.stringify(legacy));
    expect(updated).toMatchObject({
      map: 'vale', x: 512, y: VALLEY_ENTRY.y,
      flags: { 'vale-chegada': true, [VALLEY_MAP_FLAG]: true },
    });
    expect(onValleyFloor(updated.x, updated.y)).toBe(true);
    updated.y += 4;
    expect(decode(JSON.stringify(updated)).y).toBe(updated.y);
  });
});

function runDawn(c: Campaign) {
  for (const e of dueEvents(c, 'dawn')) resolveEvent(c, e);
}

describe('Arcos do Clássico', () => {
  const afterCamp = (fidelity: Campaign['settings']['fidelity'] = 'equilibrado') => {
    const c = fresh(fidelity);
    c.rank = 'Genin'; c.era = 'classico';
    Object.assign(c.flags, { 'academia-concluida': true, 'patrulha-concluida': true, 'genin-etapa': 'concluida', 'ondas-acampamento': true });
    return c;
  };
  it('usa os capítulos da campanha para mudar o gabinete da Torre mesmo em saves antigos', () => {
    const c = afterCamp();
    c.version = '0.5.24';
    const setChapter = (id: string) => { c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === id); };
    setChapter('inscricao');
    expect(towerAdministration(decode(JSON.stringify(c)))).toBe('hiruzen');
    setChapter('invasao');
    expect(towerAdministration(c)).toBe('emergencia');
    expect(towerMissionDesk(c)).toEqual({ kind: 'emergencia' });
    setChapter('gaara');
    expect(towerAdministration(c)).toBe('interino');
    setChapter('tsunade');
    expect(towerAdministration(c)).toBe('interino');
    c.flags['classico-tsunade'] = 'relatorio';
    setChapter('akatsuki');
    expect(towerAdministration(decode(JSON.stringify(c)))).toBe('tsunade');
    c.flags['classico-final'] = 'partiu';
    expect(towerAdministration(c)).toBe('tsunade');
  });

  it('mantém a ordem da equipe e sua pausa após salvar dentro da Torre', () => {
    const c = fresh();
    expect(towerMissionDesk(c)).toEqual({ kind: 'academia' });
    c.rank = 'Genin';
    c.flags['academia-concluida'] = true;
    c.flags['genin-etapa'] = 'sinos';
    expect(towerMissionDesk(c)).toEqual({ kind: 'equipe' });
    expect(resolveBells(c, 0.6, true)).toBe(true);
    expect(towerMissionDesk(c)).toMatchObject({ kind: 'oferta', offer: 'suprimentos-ordem' });
    expect(acceptMission(c, 'suprimentos-ordem')).toBe(true);
    expect(collectSupply(c, SUPPLIES[0].id)).toBe(true);
    expect(pauseAssignment(c, true)).toBe(true);
    Object.assign(c, { map: 'torre', ...TOWER_ENTRY });
    const restored = decode(JSON.stringify(c));
    expect(restored).toMatchObject({ map: 'torre', ...TOWER_ENTRY });
    expect(towerMissionDesk(restored)).toMatchObject({ kind: 'ativa', paused: true });
    expect(pauseAssignment(restored, false)).toBe(true);
    expect(activeAssignment(restored)?.objectives[0].done).toBe(true);
    expect(pendingSupplies(restored)).toHaveLength(2);
    expect(towerMissionDesk(restored)).toMatchObject({ kind: 'ativa', paused: false });
  });

  it.each([
    ['entrega', 'suprimentos-ordem', 'tora-ordem', turnInSupplies, 80],
    ['retorno', 'tora-ordem', 'selo-ordem', turnInTora, 110],
    ['patrulha-relato', 'patrulha-ordem', 'ondas', reportPatrol, 150],
  ] as const)('entrega a etapa %s na Torre com os mesmos efeitos do sensei uma só vez', (stage, offer, next, turnIn, reward) => {
    const c = fresh();
    c.rank = 'Genin';
    c.day = 12;
    c.flags['academia-concluida'] = true;
    c.flags['genin-etapa'] = stage;
    c.flags.equipe = 'sasuke,sakura';
    const sensei = decode(JSON.stringify(c));
    expect(fileTowerAssignmentReport(c, offer)).toBe(false);
    expect(turnIn(sensei)).toBe(true);
    c.map = 'torre';
    expect(pauseAssignment(c, true)).toBe(true);
    expect(towerMissionDesk(c)).toMatchObject({ kind: 'ativa', reportReady: false });
    expect(fileTowerAssignmentReport(c, offer)).toBe(false);
    expect(pauseAssignment(c, false)).toBe(true);
    expect(towerMissionDesk(c)).toMatchObject({ kind: 'ativa', reportReady: true });
    expect(fileTowerAssignmentReport(c, offer)).toBe(true);
    expect(c.flags).toEqual(sensei.flags);
    expect(geninStage(c)).toBe(next);
    expect(c.ryo).toBe(120 + reward);
    expect([c.xp, c.reputation, c.npcs.sasuke.bond]).toEqual([sensei.xp, sensei.reputation, sensei.npcs.sasuke.bond]);
    c.log.length = 0;
    const restored = decode(JSON.stringify(c));
    expect(towerFieldArchive(restored).map(({ id, day }) => [id, day])).toContainEqual([offer, 12]);
    expect(fileTowerAssignmentReport(restored, offer)).toBe(false);
    expect(turnIn(restored)).toBe(false);
    expect(restored.ryo).toBe(120 + reward);
  });

  it('mantém a investigação com o sensei e só arquiva eventos confirmados em saves antigos', () => {
    const c = fresh();
    c.rank = 'Genin';
    c.flags['academia-concluida'] = true;
    c.flags['genin-etapa'] = 'selo-pistas';
    c.map = 'torre';
    for (const { id } of SUPPLIES) c.flags[id] = true;
    for (const { id } of SEAL_CLUES) expect(recordSealClue(c, id)).toBe(true);
    expect(towerMissionDesk(c)).toMatchObject({ kind: 'ativa', reportReady: false });
    expect(fileTowerAssignmentReport(c, 'selo-ordem')).toBe(false);
    expect(towerFieldArchive(c).map(({ id, day }) => [id, day])).toEqual([['suprimentos-ordem', undefined]]);
    c.flags['classico-invasao'] = 'defender';
    c.flags['classico-final'] = 'conversou';
    c.flags['vale-relato-pendente'] = true;
    expect(towerFieldArchive(c).map(({ id }) => id)).toEqual(['suprimentos-ordem', 'evacuacao']);
    c.map = 'rua';
    expect(turnInValleyReport(c)).toBe(true);
    expect(towerFieldArchive(decode(JSON.stringify(c))).map(({ id }) => id)).toEqual(['suprimentos-ordem', 'evacuacao', 'vale']);
    expect(c.ryo).toBe(120);
  });

  it('identifica a fase dos 16 capítulos e conserva o marco ao ler um save da v0.5.13', () => {
    const phases = [
      'ondas', 'ondas', 'ondas', 'exame', 'exame', 'exame', 'exame', 'exame',
      'exame', 'exame', 'invasao', 'transicao', 'tsunade', 'retorno', 'fuga', 'vale',
    ];
    const c = afterCamp();
    c.version = '0.5.13';
    expect(phases).toHaveLength(CHAPTERS.length);
    CHAPTERS.forEach((_, index) => {
      c.flags['classico-capitulo'] = index;
      const loaded = decode(JSON.stringify(c));
      expect(worldPhase(loaded)).toBe(phases[index]);
      expect(loaded.flags).toEqual(c.flags);
    });
  });

  it('só muda a fase da Academia à escolta quando o jogador avança na história', () => {
    const c = fresh();
    c.day = 40;
    c.xp = 5000;
    c.flags['exame:player'] = 'reprovado';
    expect(worldPhase(c)).toBe('academia');
    c.rank = 'Genin';
    c.flags['academia-concluida'] = true;
    expect(worldPhase(c)).toBe('graduacao');
    expect(beginGenin(c)).toBe(true);
    expect(worldPhase(c)).toBe('graduacao');
    c.flags['genin-etapa'] = 'suprimentos-ordem';
    expect(deferMission(c, 'suprimentos-ordem')).toBe(true);
    expect(worldPhase(c)).toBe('missoes');
    Object.assign(c.flags, { 'patrulha-concluida': true, 'genin-etapa': 'concluida' });
    expect(worldPhase(c)).toBe('missoes');
    expect(departForWaves(c)).toBe(true);
    expect(worldPhase(c)).toBe('ondas');
  });

  it('abre o Ichiraku pela manhã durante a evacuação e restaura o horário após o relato', () => {
    const c = afterCamp();
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'invasao');
    c.period = 0;
    expect(ichirakuService(c)).toBe('preparo');
    expect(chooseInvasionRoute(c, 'evacuar')).toBe(true);
    expect(ichirakuService(decode(JSON.stringify(c)))).toBe('evacuacao');
    expect(secureInvasionRoute(c, 'evacuar')).toBe(true);
    for (const group of GROUP_IDS) {
      expect(startEvacuation(c, group)).toBe(true);
      expect(reachEvacuationCheckpoint(c, group)).toBe(true);
      expect(rescueEvacuationGroup(c, group)).toBe(true);
    }
    expect(resolveChapter(c, 'invasao', 'evacuar')).toBe(true);
    expect(worldPhase(c)).toBe('transicao');
    expect(ichirakuService(c)).toBe('preparo');
    c.period = 1;
    expect(ichirakuService(c)).toBe('normal');
  });

  it('respeita a retirada e o destino dos personagens na rotina comum sem apagar seu histórico', () => {
    const c = afterCamp();
    c.flags.equipe = 'sasuke,sakura';
    c.npcs.sasuke.bond.confianca = 20;
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'akatsuki');
    expect(followsRoutine(c, 'naruto', 'rua', worldPhase(c))).toBe(false);
    expect(followsRoutine(c, 'naruto', 'campo', worldPhase(c))).toBe(true);
    expect(followsRoutine(c, 'sasuke', 'campo', worldPhase(c))).toBe(true);
    c.flags['classico-capitulo'] = Number(c.flags['classico-capitulo']) + 1;
    expect(followsRoutine(c, 'sasuke', 'campo', worldPhase(c))).toBe(false);
    expect(followsRoutine(c, 'sasuke', 'rua', worldPhase(c))).toBe(false);
    c.flags['resgate-equipe'] = true;
    expect(worldPhase(c)).toBe('resgate');
    c.flags['classico-capitulo'] = Number(c.flags['classico-capitulo']) + 1;
    expect(worldPhase(c)).toBe('vale');
    expect(followsRoutine(c, 'sasuke', 'vale', worldPhase(c))).toBe(false);
    c.flags['classico-final'] = 'partiu';
    expect(worldPhase(c)).toBe('posClassico');
    expect(followsRoutine(c, 'sasuke', 'rua', worldPhase(c))).toBe(false);
    expect(teamMembers(c)).toEqual(['sakura']);
    c.flags['classico-final'] = 'resgate';
    expect(followsRoutine(c, 'sasuke', 'rua', worldPhase(c))).toBe(true);
    expect(teamMembers(c)).toEqual(['sasuke', 'sakura']);
    expect(c.npcs.sasuke.alive).toBe(true);
    expect(c.npcs.sasuke.bond.confianca).toBe(20);
    c.npcs.sasuke.alive = false;
    expect(followsRoutine(c, 'sasuke', 'rua', worldPhase(c))).toBe(false);
  });

  it('leva os membros da equipe ao posto da expedição e conserva a presença ao voltar à vila e recarregar', () => {
    let c = afterCamp();
    c.period = 1;
    c.map = 'rua';
    Object.assign(c.flags, { equipe: 'sasuke,sakura', sensei: 'kakashi', 'classico-capitulo': 1 });
    const location = (id: string) => npcAgenda(c).find((entry) => entry.id === id)?.map;
    expect(location('sasuke')).toBe('campo');
    expect(location('sakura')).toBe('rua');
    expect(recordTeamDeployment(c)).toBe(false);
    c.map = 'ondas';
    expect(recordTeamDeployment(c)).toBe(true);
    expect(recordTeamDeployment(c)).toBe(false);
    expect(location('sasuke')).toBe('ondas');
    c.map = 'campo';
    c = decode(JSON.stringify(c));
    expect(location('sasuke')).toBe('ondas');
    expect(location('kakashi')).toBe('ondas');
    expect(location('iruka')).toBe('rua');
    c.flags['classico-capitulo'] = 3;
    expect(location('sasuke')).toBe('campo');
    expect(location('kakashi')).toBe('campo');
    c.npcs.sasuke.alive = false;
    expect(location('sasuke')).toBeUndefined();
  });

  it('mantém os postos da evacuação à noite e muda as falas conforme os moradores chegam', () => {
    const c = afterCamp();
    c.period = 2;
    c.flags['classico-capitulo'] = 10;
    const station = (id: string) => npcAgenda(c).find((entry) => entry.id === id);
    expect(station('sakura')).toBeUndefined();
    expect(station('shikamaru')).toBeUndefined();
    expect(chooseInvasionRoute(c, 'evacuar')).toBe(true);
    expect(station('sakura')).toMatchObject({ map: 'rua', duty: 'evacuacao' });
    expect(station('shikamaru')).toMatchObject({ map: 'rua', duty: 'evacuacao' });
    expect(talk(c, 'sakura', station('sakura')?.duty).join(' ')).toContain('panos limpos');
    expect(secureInvasionRoute(c, 'evacuar')).toBe(true);
    for (const group of GROUP_IDS) {
      expect(startEvacuation(c, group)).toBe(true);
      expect(reachEvacuationCheckpoint(c, group)).toBe(true);
      expect(rescueEvacuationGroup(c, group)).toBe(true);
    }
    expect(talk(c, 'sakura', station('sakura')?.duty).join(' ')).toContain('chegaram');
    expect(resolveChapter(c, 'invasao', 'evacuar')).toBe(true);
    expect(station('sakura')?.duty).toBe('reparos');
    expect(talk(c, 'shikamaru', station('shikamaru')?.duty).join(' ')).toContain('trechos da rua');
    c.flags['classico-capitulo'] = 12;
    expect(station('sakura')).toBeUndefined();
  });

  it('faz a expedição e o trabalho na vila substituírem as rotinas de treino do dia', () => {
    const c = afterCamp();
    Object.assign(c.flags, {
      equipe: 'sakura,sasuke', sensei: 'kakashi', 'classico-capitulo': 1, 'equipe-em-campo': 'haku',
    });
    const taijutsu = c.npcs.sasuke.stats.Taijutsu;
    const resistance = c.npcs.sasuke.stats.Resistência;
    const shikamaru = c.npcs.shikamaru;
    const study = shikamaru.jutsus.bunshin;
    sleep(c);
    expect(c.npcs.sasuke.activityHistory?.[0].kind).toBe('missao');
    expect(c.npcs.sasuke.stats.Taijutsu).toBe(taijutsu);
    expect(c.npcs.sasuke.stats.Resistência).toBe(resistance + 0.12);
    expect(shikamaru.activityHistory?.[0].kind).toBe('treino');
    expect(shikamaru.jutsus.bunshin).toBeCloseTo(study + 1.1, 2);
    c.flags['classico-capitulo'] = 10;
    expect(chooseInvasionRoute(c, 'evacuar')).toBe(true);
    const afterStudy = shikamaru.jutsus.bunshin;
    sleep(c);
    expect(shikamaru.activityHistory?.[0].kind).toBe('evacuacao');
    expect(shikamaru.jutsus.bunshin).toBe(afterStudy);
    c.flags['classico-capitulo'] = 11;
    sleep(c);
    expect(shikamaru.activityHistory?.[0].kind).toBe('reparos');
    c.flags['classico-capitulo'] = 14;
    sleep(c);
    expect(c.npcs.sasuke.activityHistory?.[0].day).toBe(c.day - 2);
  });

  it('abre a remessa da ponte depois do confronto e guarda a rota de cooperação e a recompensa', () => {
    let c = afterCamp();
    c.flags['classico-haku'] = 'poupado';
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'zabuza');
    const plan = bridgeShipment(c);
    expect(canAdvanceLocalMission(c, plan, undefined)).toBe(false);
    c.flags['classico-capitulo'] = Number(c.flags['classico-capitulo']) + 1;
    const before = { ryo: c.ryo, onigiri: c.inventory.onigiri };
    expect(advanceLocalMission(c, plan, undefined)).toBe(true);
    expect(localMissionState(c, plan)).toBe('mercearia');
    expect(advanceLocalMission(c, plan, 'entrega')).toBe(false);
    expect(advanceLocalMission(c, plan, 'mercearia')).toBe(true);
    c = decode(JSON.stringify(c));
    expect(localMissionState(c, bridgeShipment(c))).toBe('entrega');
    expect(advanceLocalMission(c, bridgeShipment(c), 'entrega')).toBe(true);
    expect(advanceLocalMission(c, bridgeShipment(c), 'entrega')).toBe(false);
    expect(c.inventory.onigiri).toBe(before.onigiri + 2);
    expect(c.ryo).toBe(before.ryo + 45);
    expect(classicChapter(c)?.id).toBe('inscricao');
  });

  it('pede um manifesto na outra rota, suspende durante a emergência e retoma sem inventar uma decisão para saves antigos', () => {
    let c = afterCamp();
    c.version = '0.5.24';
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'inscricao');
    expect(c.flags['classico-haku']).toBeUndefined();
    expect(advanceLocalMission(c, bridgeShipment(c), undefined)).toBe(true);
    expect(localMissionState(c, bridgeShipment(c))).toBe('conferencia');
    expect(advanceLocalMission(c, bridgeShipment(c), 'mercearia')).toBe(false);
    c = decode(JSON.stringify(c));
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'invasao');
    expect(advanceLocalMission(c, bridgeShipment(c), 'conferencia')).toBe(false);
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'gaara');
    expect(advanceLocalMission(c, bridgeShipment(c), 'conferencia')).toBe(true);
    expect(advanceLocalMission(c, bridgeShipment(c), 'mercearia')).toBe(true);
    const oldStock = { kunai: c.inventory.kunai, shuriken: c.inventory.shuriken };
    expect(advanceLocalMission(c, bridgeShipment(c), 'entrega')).toBe(true);
    expect(c.inventory.kunai).toBe(oldStock.kunai + 2);
    expect(c.inventory.shuriken).toBe(oldStock.shuriken + 1);
    expect(c.flags['classico-haku']).toBeUndefined();
    expect(classicChapter(c)?.id).toBe('gaara');
  });

  it.each(['evacuar', 'defender'] as const)('reabastece o posto após a rota %s e paga apenas com o recibo', (route) => {
    const mission = RELIEF_RESUPPLY;
    let c = afterCamp();
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'gaara');
    c.period = 1;
    c.hp = 10;
    c.map = 'torre';
    expect(advanceLocalMission(c, mission, undefined)).toBe(false);
    c.flags['classico-invasao'] = route;
    c.map = 'rua';
    expect(advanceLocalMission(c, mission, undefined)).toBe(false);
    c.map = 'torre';
    const actions = c.actions;
    expect(advanceLocalMission(c, mission, undefined)).toBe(true);
    expect(advanceLocalMission(c, mission, 'guia')).toBe(false);
    expect(advanceLocalMission(c, mission, 'recibo')).toBe(false);
    c = decode(JSON.stringify(c));
    c.map = 'rua';
    expect(advanceLocalMission(c, mission, 'guia')).toBe(true);
    c.period = 2;
    expect(deliverReliefSupplies(c)).toBe(false);
    c.period = 1;
    expect(receiveReliefTreatment(c)).toEqual({ hp: 18, chakra: 0 });
    expect(deliverReliefSupplies(c)).toBe(true);
    expect(deliverReliefSupplies(c)).toBe(false);
    expect(receiveReliefTreatment(c)).toBeUndefined();
    expect(advanceLocalMission(c, mission, 'recibo')).toBe(false);
    expect(c.ryo).toBe(120);
    expect(c.actions).toBe(actions);
    c = decode(JSON.stringify(c));
    c.day += 1;
    c.hp = 10;
    expect(reliefTreatment(c)).toEqual({ hp: 26, chakra: 0 });
    c.chakra = 0;
    c.flags['classico-tsunade'] = 'relatorio';
    expect(reliefTreatment(c)).toEqual({ hp: 32, chakra: 10 });
    c.map = 'torre';
    expect(advanceLocalMission(c, mission, 'recibo')).toBe(true);
    expect(advanceLocalMission(c, mission, 'recibo')).toBe(false);
    expect(c.ryo).toBe(180);
    expect(c.flags['classico-capitulo']).toBe(CHAPTERS.findIndex(chapter => chapter.id === 'gaara'));
    expect(reliefPost(decode(JSON.stringify(c)))?.restocked).toBe(true);
  });

  it('pausa a reposição só enquanto a escolta ocupa o posto', () => {
    const c = afterCamp();
    c.map = 'rua';
    c.period = 1;
    c.flags['classico-invasao'] = 'evacuar';
    c.flags['classico-tsunade'] = 'aliados';
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'akatsuki');
    c.flags[RELIEF_RESUPPLY.key] = 'posto';
    expect(canAdvanceLocalMission(c, RELIEF_RESUPPLY, 'posto')).toBe(true);
    c.flags['akatsuki-escolta'] = true;
    expect(deliverReliefSupplies(c)).toBe(false);
    expect(localMissionState(c, RELIEF_RESUPPLY)).toBe('posto');
    c.flags['akatsuki-seguro'] = true;
    expect(deliverReliefSupplies(c)).toBe(true);
  });

  it('aceita saves dentro do Hospital, compartilha o atendimento diário e amplia o plantão pelos marcos da história', () => {
    let c = afterCamp();
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'invasao');
    Object.assign(c, { version: '0.5.30', map: 'hospital', period: 1, hp: 10, chakra: 1, ...HOSPITAL_ENTRY });
    expect(hospital(c).state).toBe('reservado');
    expect(receiveHospitalCare(c)).toBeUndefined();
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'gaara');
    c.flags['classico-invasao'] = 'defender';
    c.period = 2;
    expect(hospital(c).state).toBe('fechado');
    c.period = 1;
    c = decode(JSON.stringify(c));
    expect(c).toMatchObject({ map: 'hospital', ...HOSPITAL_ENTRY });
    expect(receiveHospitalCare(c)).toEqual({ hp: 28, chakra: 6 });
    expect(receiveHospitalCare(c)).toBeUndefined();
    c.map = 'rua';
    expect(receiveReliefTreatment(c)).toBeUndefined();
    c.day += 1;
    c.hp = 10;
    expect(receiveReliefTreatment(c)).toEqual({ hp: 18, chakra: 0 });
    c.map = 'hospital';
    expect(hospitalCare(c)).toBeUndefined();
    c.day += 1;
    c.hp = 2;
    c.chakra = 1;
    c.period = 2;
    c.flags['classico-tsunade'] = 'relatorio';
    expect(receiveHospitalCare(c)).toEqual({ hp: 36, chakra: 14 });
    expect(c.ryo).toBe(120);
  });

  it('guarda a observação e o exercício de Primeiros Cuidados e recompensa só após o relato', () => {
    let c = afterCamp();
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'gaara');
    c.map = 'hospital';
    c.period = 1;
    expect(startFirstCare(c)).toBe(false);
    c.flags['classico-invasao'] = 'evacuar';
    expect(canStartFirstCare(c)).toBe(true);
    expect(startFirstCare(c)).toBe(true);
    expect(recordHospitalPractice(c, 0.8)).toBe(false);
    expect(hearHospitalPatient(c)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(firstCare(c)).toBe('pratica');
    expect(recordHospitalPractice(c, 0.4)).toBe(false);
    expect(recordHospitalPractice(c, NaN)).toBe(false);
    expect(finishFirstCare(c)).toBeUndefined();
    expect(recordHospitalPractice(c, 0.7)).toBe(true);
    expect(c.xp).toBe(0);
    expect(finishFirstCare(c)?.xp).toBe(48);
    expect(finishFirstCare(c)).toBeUndefined();
    expect(c.xp).toBe(48);
    expect(c.actions).toBe(3);
    expect(c.statXp['Controle de chakra']).toBeGreaterThan(0);
    expect(firstCare(decode(JSON.stringify(c)))).toBe('concluida');
  });

  it('exige o plantão ampliado, a missão inicial, atributos e duas provas para aprender Palma de Cura', () => {
    let c = afterCamp();
    c.map = 'hospital';
    c.period = 1;
    c.chakra = 20;
    c.flags['classico-invasao'] = 'evacuar';
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'akatsuki');
    expect(medicalCourse(c)).toBe('indisponivel');
    c.flags['hospital-primeiros-cuidados'] = 'concluida';
    expect(enrollMedicalCourse(c)).toBe(false);
    c.flags['classico-tsunade'] = 'relatorio';
    expect(medicalCourse(c)).toBe('requisitos');
    c.stats.Ninjutsu = 4;
    c.stats['Controle de chakra'] = 5;
    expect(enrollMedicalCourse(c)).toBe(true);
    expect(recordMedicalExam(c, 1)).toBeUndefined();
    expect(recordMedicalCalibration(c, 0.54)).toBe(false);
    expect(recordMedicalCalibration(c, 0.55)).toBe(true);
    expect(c.chakra).toBe(20);
    c = decode(JSON.stringify(c));
    expect(medicalCourse(c)).toBe('avaliacao');
    c.flags['akatsuki-escolta'] = true;
    expect(recordMedicalExam(c, 1)).toBeUndefined();
    c.flags['akatsuki-seguro'] = true;
    expect(recordMedicalExam(c, 0.64)).toEqual({ passed: false });
    expect(c.chakra).toBe(14);
    expect(c.jutsus[MEDICAL_PALM]).toBeUndefined();
    expect(recordMedicalExam(c, 0.65)).toEqual({ passed: true });
    expect(c.chakra).toBe(8);
    expect(c.jutsus[MEDICAL_PALM]).toBe(35);
    expect(c.stats['Ninjutsu médico']).toBe(3);
    expect(recordMedicalExam(c, 1)).toBeUndefined();
    expect(decode(JSON.stringify(c)).jutsus[MEDICAL_PALM]).toBe(35);
  });

  it('abre o posto após o relatório e atende uma vez por dia sem gastar ryō nem ações', () => {
    let c = afterCamp();
    c.version = '0.5.24';
    c.period = 0;
    c.hp = 10;
    c.chakra = 1;
    const before = { ryo: c.ryo, actions: c.actions, stamina: c.stamina };
    expect(reliefPost(c)).toBeUndefined();
    c.flags['classico-invasao'] = 'evacuar';
    expect(reliefPost(c)).toMatchObject({ state: 'aberto', shizune: false });
    expect(receiveReliefTreatment(c)).toEqual({ hp: 18, chakra: 0 });
    expect(c.hp).toBe(28);
    c = decode(JSON.stringify(c));
    expect(receiveReliefTreatment(c)).toBeUndefined();
    expect([c.ryo, c.actions, c.stamina]).toEqual([before.ryo, before.actions, before.stamina]);
    sleep(c);
    expect(reliefTreatment(c)).toEqual({ hp: 0, chakra: 0 });
    expect(receiveReliefTreatment(c)).toBeUndefined();
    expect(c.flags['posto-atendimento-dia']).toBe(c.day - 1);
    c.hp = 10;
    expect(receiveReliefTreatment(c)?.hp).toBe(18);
  });

  it('amplia horário e tratamento com Shizune sem competir com uma escolta em andamento', () => {
    const c = afterCamp();
    c.period = 2;
    c.hp = 10;
    c.chakra = 1;
    c.flags['classico-invasao'] = 'defender';
    expect(reliefPost(c)?.state).toBe('fechado');
    c.flags['classico-tsunade'] = 'relatorio';
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'akatsuki');
    c.flags['akatsuki-escolta'] = true;
    expect(reliefPost(c)?.state).toBe('reservado');
    expect(receiveReliefTreatment(c)).toBeUndefined();
    c.flags['akatsuki-seguro'] = true;
    expect(reliefPost(c)).toEqual({ shizune: true, state: 'aberto', restocked: false });
    c.map = 'campo';
    expect(receiveReliefTreatment(c)).toBeUndefined();
    c.map = 'rua';
    expect(receiveReliefTreatment(c)).toEqual({ hp: 24, chakra: 10 });
    expect(c.hp).toBe(34);
    expect(c.chakra).toBe(11);
  });

  it('percorre os 16 capítulos com saves entre objetivos, promoção e recompensa única', () => {
    let c = afterCamp();
    expect(resolveChapter(c, 'haku', 'combate')).toBe(false);
    const outcomes: Record<string, string> = { haku: 'poupado', torre: 'ajudar', final: 'lideranca', invasao: 'evacuar',
      gaara: 'acordo', tsunade: 'aliados', akatsuki: 'becos', som: 'norte', vale: 'conversou' };
    for (const chapter of CHAPTERS) {
      expect(classicChapter(c)?.id).toBe(chapter.id);
      c.map = chapter.area;
      if (chapter.id === 'escrita') {
        expect(resolveChapter(c, chapter.id)).toBe(false);
        gradeWrittenExam(c, writtenExam(c).map(question => question.options.find(option => option.correct)!.id));
      }
      if (chapter.id === 'ceu') {
        expect(resolveChapter(c, chapter.id)).toBe(false);
        expect(completeForestRoute(c, 'norte', 0.75)).toBe(true);
      }
      if (chapter.id === 'torre') {
        expect(resolveChapter(c, 'torre', 'ajudar')).toBe(false);
        expect(recordForestAmbush(c)).toBe(true);
        expect(recordForestAmbush(c)).toBe(false);
      }
      if (chapter.id === 'invasao') {
        expect(resolveChapter(c, chapter.id, 'evacuar')).toBe(false);
        expect(chooseInvasionRoute(c, 'evacuar')).toBe(true);
        expect(secureInvasionRoute(c, 'evacuar')).toBe(true);
        for (const group of ['mercado', 'academia'] as const) {
          expect(startEvacuation(c, group)).toBe(true);
          expect(reachEvacuationCheckpoint(c, group)).toBe(true);
          expect(rescueEvacuationGroup(c, group)).toBe(true);
        }
      }
      if (chapter.id === 'gaara') {
        expect(resolveChapter(c, 'gaara', 'acordo')).toBe(false);
        for (const guard of SUNA_GUARDS) expect(recordSunaGuard(c, guard.id)).toBe(true);
      }
      if (chapter.id === 'tsunade') {
        expect(resolveChapter(c, 'tsunade', 'aliados')).toBe(false);
        expect(recordSunaLead(c, SUNA_LEADS.carta.id)).toBe(true);
        expect(recordTsunadeContact(c, 'suna-kabuto')).toBe(false);
        for (const { id } of TSUNADE_CONTACTS) {
          expect(nextTsunadeContact(c)?.id).toBe(id);
          expect(recordTsunadeContact(c, id)).toBe(true);
          expect(recordTsunadeContact(c, id)).toBe(false);
          c = decode(JSON.stringify(c));
        }
      }
      if (chapter.id === 'akatsuki') {
        for (const clue of AKATSUKI_CLUES) expect(recordAkatsukiClue(c, clue.id)).toBe(true);
        expect(chooseAkatsukiRoute(c, 'becos')).toBe(false);
        expect(recordItachiEncounter(c)).toBe(true);
        expect(chooseAkatsukiRoute(c, 'becos')).toBe(true);
        expect(startNarutoEscort(c)).toBe(true);
        expect(openAkatsukiPassage(c, 'becos')).toBe(true);
        expect(finishNarutoEscort(c, AKATSUKI_ROUTES.becos.shelter.id)).toBe(true);
      }
      if (chapter.id === 'som') {
        expect(formRescueTeam(c, '')).toBe(true);
        expect(chooseRescueRoute(c, 'norte')).toBe(true);
        expect(confirmRescueTrail(c, 'norte')).toBe(true);
        for (const { id } of SOUND_FOUR) expect(defeatSoundMember(c, id)).toBe(true);
      }
      if (chapter.id === 'vale') expect(visitValleyLookout(c)).toBe(true);
      const stops = pendingWaveStops(c, chapter.id);
      if (stops.length) expect(resolveChapter(c, chapter.id, outcomes[chapter.id])).toBe(false);
      for (const stop of stops) {
        expect(recordWaveStop(c, chapter.id, stop.id, stop.label)).toBe(true);
        expect(recordWaveStop(c, chapter.id, stop.id, stop.label)).toBe(false);
        c = decode(JSON.stringify(c));
      }
      expect(resolveChapter(c, chapter.id, outcomes[chapter.id])).toBe(true);
      expect(resolveChapter(c, chapter.id, outcomes[chapter.id])).toBe(false);
      c = decode(JSON.stringify(c));
    }
    expect(c.rank).toBe('Chūnin');
    expect(c.flags['classico-final']).toBe('conversou');
    expect(c.flags['classico-gaara']).toBe('acordo');
    expect(classicChapter(c)).toBeUndefined();
  });
  it.each([
    ['equilibrado', 'acordo', SUNA_LEADS.carta.id, SUNA_LEADS.enfermaria.id],
    ['fiel', 'feito', SUNA_LEADS.enfermaria.id, SUNA_LEADS.carta.id],
  ] as const)('permite a rota %s da Fronteira e mantém a pista %s após recarregar', (fidelity, outcome, lead, otherLead) => {
    let c = afterCamp(fidelity);
    c.map = 'suna';
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'gaara');
    expect(recordSunaGuard(c, 'suna-vigia')).toBe(true);
    expect(recordSunaGuard(c, 'suna-vigia')).toBe(false);
    expect(resolveChapter(c, 'gaara', outcome)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(pendingSunaGuards(c).map(({ id }) => id)).toEqual(['suna-guarda']);
    c.map = 'rua';
    expect(recordSunaGuard(c, 'suna-guarda')).toBe(false);
    c.map = 'suna';
    expect(recordSunaGuard(c, 'suna-guarda')).toBe(true);
    if (fidelity === 'fiel') expect(resolveChapter(c, 'gaara', 'acordo')).toBe(false);
    expect(resolveChapter(c, 'gaara', outcome)).toBe(true);
    expect(sunaLead(c).id).toBe(lead);
    c.hp = 1;
    expect(recordSunaLead(c, otherLead)).toBe(false);
    expect(recordSunaLead(c, lead)).toBe(true);
    expect(c.hp).toBe(outcome === 'acordo' ? 1 : maxVitals(c.stats).hp);
    c.hp = 2;
    expect(recordSunaLead(c, lead)).toBe(false);
    expect(c.hp).toBe(2);
    c = decode(JSON.stringify(c));
    expect(sunaLeadReady(c)).toBe(true);
    for (const { id } of TSUNADE_CONTACTS) expect(recordTsunadeContact(c, id)).toBe(true);
    expect(resolveChapter(c, 'tsunade', 'relatorio')).toBe(true);
    expect(classicChapter(c)?.id).toBe('akatsuki');
  });
  it.each(['acordo', 'feito', undefined] as const)('continua um save 0.5.5 da busca por Tsunade com registro anterior %s', outcome => {
    const old = afterCamp();
    old.version = '0.5.5';
    old.map = 'suna';
    old.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'tsunade');
    if (outcome) old.flags['classico-gaara'] = outcome;
    const c = decode(JSON.stringify(old));
    expect(pendingSunaGuards(c)).toHaveLength(2);
    expect(recordSunaLead(c, sunaLead(c).id)).toBe(true);
    for (const { id } of TSUNADE_CONTACTS) expect(recordTsunadeContact(c, id)).toBe(true);
    expect(resolveChapter(c, 'tsunade', 'aliados')).toBe(true);
  });
  it.each(['becos', 'cobertura'] as const)('preserva investigação, escolta e relatório dos visitantes pela rota %s', route => {
    let c = afterCamp();
    c.version = '0.5.6';
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'akatsuki');
    const opponent = { id: 'akatsuki-kisame', label: 'Kisame', x: 574, y: 226, r: 24 };
    const other = route === 'becos' ? 'cobertura' : 'becos';
    expect(akatsukiSpots(c, opponent)).toHaveLength(2);
    expect(chooseAkatsukiRoute(c, route)).toBe(false);
    expect(recordAkatsukiClue(c, AKATSUKI_CLUES[1].id)).toBe(true);
    expect(recordAkatsukiClue(c, AKATSUKI_CLUES[1].id)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(akatsukiSpots(c, opponent).map(({ id }) => id)).toEqual([AKATSUKI_CLUES[0].id]);
    expect(recordAkatsukiClue(c, AKATSUKI_CLUES[0].id)).toBe(true);
    expect(akatsukiSpots(c, opponent)).toEqual([ITACHI_ENCOUNTER]);
    c.map = 'suna';
    expect(recordItachiEncounter(c)).toBe(false);
    c.map = 'rua';
    expect(recordItachiEncounter(c)).toBe(true);
    expect(recordItachiEncounter(c)).toBe(false);
    expect(chooseAkatsukiRoute(c, other)).toBe(true);
    expect(chooseAkatsukiRoute(c, route)).toBe(true);
    expect(openAkatsukiPassage(c, other)).toBe(false);
    expect(resolveChapter(c, 'akatsuki', route)).toBe(false);
    if (route === 'cobertura') {
      expect(startNarutoEscort(c)).toBe(false);
      expect(akatsukiSpots(c, opponent)[0]).toEqual(opponent);
      expect(openAkatsukiPassage(c, route)).toBe(true);
    } else {
      expect(openAkatsukiPassage(c, route)).toBe(false);
    }
    expect(startNarutoEscort(c)).toBe(true);
    expect(chooseAkatsukiRoute(c, other)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(narutoSafety(c)).toBe('escolta');
    if (route === 'becos') {
      expect(finishNarutoEscort(c, AKATSUKI_ROUTES.becos.shelter.id)).toBe(false);
      expect(openAkatsukiPassage(c, route)).toBe(true);
    }
    expect(finishNarutoEscort(c, AKATSUKI_ROUTES[other].shelter.id)).toBe(false);
    expect(finishNarutoEscort(c, AKATSUKI_ROUTES[route].shelter.id)).toBe(true);
    expect(akatsukiSpots(c, opponent)[0]?.id).toBe('classico-akatsuki');
    const trust = c.npcs.naruto.bond.confianca;
    expect(resolveChapter(c, 'akatsuki', other)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(resolveChapter(c, 'akatsuki', route)).toBe(true);
    expect(resolveChapter(c, 'akatsuki', route)).toBe(false);
    expect(c.npcs.naruto.bond.confianca - trust).toBe(4);
    expect(c.flags['classico-akatsuki']).toBe(route);
    expect(classicChapter(c)?.id).toBe('som');
  });
  it('mantém a equipe de resgate como próximo objetivo em saves que já passaram pelos visitantes', () => {
    const old = afterCamp();
    old.version = '0.5.6';
    old.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'som');
    const c = decode(JSON.stringify(old));
    expect(classicChapter(c)?.id).toBe('som');
    expect(recordAkatsukiClue(c, AKATSUKI_CLUES[0].id)).toBe(false);
  });
  it.each(['norte', 'sul'] as const)('preserva formação, travessia %s e caminho ao Vale depois de recarregar', route => {
    let c = afterCamp();
    c.version = '0.5.7';
    c.map = 'rua';
    c.flags.equipe = 'sasuke,neji';
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(ch => ch.id === 'som');
    const other = route === 'norte' ? 'sul' : 'norte';
    const points = () => rescueSpots(c).map(({ id }) => id);
    expect(formRescueTeam(c, 'neji')).toBe(false);
    c.map = 'floresta';
    expect(points()).toEqual([RESCUE_BRIEFING.id]);
    expect(chooseRescueRoute(c, route)).toBe(false);
    expect(formRescueTeam(c, 'sasuke')).toBe(false);
    expect(formRescueTeam(c, 'tenten')).toBe(false);
    expect(formRescueTeam(c, 'neji')).toBe(true);
    expect(formRescueTeam(c, '')).toBe(false);
    expect(points()).toEqual([RESCUE_PATHS.norte.fork.id, RESCUE_PATHS.sul.fork.id]);
    expect(chooseRescueRoute(c, other)).toBe(true);
    expect(chooseRescueRoute(c, route)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(rescueGuide(c)).toBe('neji');
    expect(rescueRoute(c)).toBe(route);
    expect(points()).toEqual([RESCUE_PATHS[route].trail.id, RESCUE_PATHS[other].fork.id]);
    expect(confirmRescueTrail(c, other)).toBe(false);
    expect(confirmRescueTrail(c, route)).toBe(true);
    expect(chooseRescueRoute(c, other)).toBe(false);
    expect(points()).toEqual(['resgate-jirobo', RESCUE_PATHS[route].aid.id]);
    expect(prepareRescueApproach(c, RESCUE_PATHS[other].aid.id)).toBe(false);
    if (route === 'norte') {
      expect(prepareRescueApproach(c, RESCUE_PATHS[route].aid.id)).toBe(true);
      expect(prepareRescueApproach(c, RESCUE_PATHS[route].aid.id)).toBe(false);
      expect(points()).toEqual(['resgate-jirobo']);
    }
    expect(resolveChapter(c, 'som', route)).toBe(false);
    expect(defeatSoundMember(c, 'sakon')).toBe(false);
    for (const [index, member] of SOUND_FOUR.entries()) {
      expect(points()[0]).toBe(`resgate-${member.id}`);
      const first = rescueSpots(c)[0];
      expect(onForestFloor(first.x, first.y)).toBe(true);
      expect(defeatSoundMember(c, member.id)).toBe(true);
      expect(defeatSoundMember(c, member.id)).toBe(false);
      c = decode(JSON.stringify(c));
      expect(rescueWins(c)).toBe(index + 1);
    }
    expect(points()).toEqual([RESCUE_EXIT.id]);
    const trust = c.npcs.neji.bond.confianca;
    c = decode(JSON.stringify(c));
    expect(resolveChapter(c, 'som', other)).toBe(false);
    expect(resolveChapter(c, 'som', route)).toBe(true);
    expect(resolveChapter(c, 'som', route)).toBe(false);
    expect(c.npcs.neji.bond.confianca - trust).toBe(4);
    expect(c.flags['classico-som']).toBe(route);
    expect(classicChapter(c)?.id).toBe('vale');
  });
  it('preserva um save que já tinha liberado a saída da floresta', () => {
    const old = afterCamp();
    old.version = '0.5.12';
    old.map = 'floresta';
    old.flags['classico-capitulo'] = CHAPTERS.findIndex(ch => ch.id === 'som');
    Object.assign(old.flags, { 'resgate-equipe': true, 'resgate-rota': 'sul', 'resgate-rastro': true, 'resgate-sentinela': true });
    const c = decode(JSON.stringify(old));
    expect(rescueSpots(c)).toEqual([RESCUE_EXIT]);
    expect(resolveChapter(c, 'som', 'sul')).toBe(true);
  });
  it('posiciona os encontros de Orochimaru e Tsunade no piso caminhável', () => {
    expect(onForestFloor(FOREST_AMBUSH.x, FOREST_AMBUSH.y)).toBe(true);
    for (const contact of TSUNADE_CONTACTS) expect(onSunaFloor(contact.x, contact.y)).toBe(true);
  });
  it('continua um save antigo que já chegou ao Vale sem exigir a nova busca na floresta', () => {
    const old = afterCamp();
    old.version = '0.5.7';
    old.map = 'vale'; old.flags['classico-capitulo'] = CHAPTERS.findIndex(ch => ch.id === 'vale');
    const c = decode(JSON.stringify(old));
    expect(classicChapter(c)?.id).toBe('vale');
    expect(visitValleyLookout(c)).toBe(true);
    expect(resolveChapter(c, 'vale', 'partiu')).toBe(true);
  });
  it.each(['evacuar', 'defender'] as const)('retoma a evacuação %s após recarregar e entrega a missão apenas uma vez', route => {
    let c = afterCamp();
    c.rank = 'Chūnin'; c.map = 'rua'; c.flags['classico-capitulo'] = CHAPTERS.findIndex(ch => ch.id === 'invasao');
    const guard = { id: 'classico-invasao', label: 'Guarda', x: 608, y: 264, r: 24 };
    const other = route === 'evacuar' ? 'defender' : 'evacuar';
    expect(chooseInvasionRoute(c, other)).toBe(true);
    expect(chooseInvasionRoute(c, route)).toBe(true);
    expect(secureInvasionRoute(c, other)).toBe(false);
    expect(startEvacuation(c, 'academia')).toBe(false);
    expect(secureInvasionRoute(c, route)).toBe(true);
    expect(chooseInvasionRoute(c, other)).toBe(false);
    expect(invasionSpots(c, guard)).toHaveLength(2);
    expect(startEvacuation(c, 'academia')).toBe(true);
    expect(startEvacuation(c, 'mercado')).toBe(false);
    expect(rescueEvacuationGroup(c, 'academia')).toBe(false);
    expect(invasionSpots(c, guard)[0]?.id).toBe('invasao-baliza');
    expect(reachEvacuationCheckpoint(c, 'academia')).toBe(true);
    c = decode(JSON.stringify(c));
    expect([invasionRoute(c), escortGroup(c), atEvacuationCheckpoint(c, 'academia')]).toEqual([route, 'academia', true]);
    expect(invasionSpots(c, guard)[0]?.id).toBe('invasao-abrigo');
    expect(rescueEvacuationGroup(c, 'academia')).toBe(true);
    expect(groupSafe(c, 'academia')).toBe(true);
    expect(rescueEvacuationGroup(c, 'academia')).toBe(false);
    expect(resolveChapter(c, 'invasao', route)).toBe(false);
    expect(startEvacuation(c, 'mercado')).toBe(true);
    expect(reachEvacuationCheckpoint(c, 'mercado')).toBe(true);
    expect(rescueEvacuationGroup(c, 'mercado')).toBe(true);
    expect(evacuationCount(c)).toBe(2);
    expect(invasionSpots(c, guard)[0]?.id).toBe(guard.id);
    const xp = c.xp;
    expect(resolveChapter(c, 'invasao', other)).toBe(false);
    expect(resolveChapter(c, 'invasao', route)).toBe(true);
    expect(resolveChapter(c, 'invasao', route)).toBe(false);
    expect(c.xp - xp).toBe(70);
    expect(classicChapter(c)?.id).toBe('gaara');
  });
  it('corrige o simulado só ao entregar, preserva a nota e oferece uma nova prova após reprovar', () => {
    let c = afterCamp();
    c.map = 'sala';
    const original = writtenExam(c);
    expect(gradeWrittenExam(c, ['sair'])).toBeUndefined();
    expect(writtenExam(c)).toEqual(original);
    const wrong = original.map(question => question.options.find(option => !option.correct)!.id);
    expect(gradeWrittenExam(c, wrong)).toMatchObject({ score: 0, review: expect.arrayContaining([original[0].explanation]) });
    expect(writtenPassed(c)).toBe(false);
    c = decode(JSON.stringify(c));
    const retry = writtenExam(c);
    expect(retry).not.toEqual(original);
    expect(gradeWrittenExam(c, retry.map((question, index) => question.options.find(option => option.correct === (index !== 0))!.id))?.score).toBe(4);
    expect(writtenPassed(c)).toBe(true);
    expect(c.flags['chunin-escrita-tentativas']).toBe(2);
  });
  it.each(['norte', 'sul'] as const)('permite seguir pela rota %s e obter a Terra por troca após recarregar', path => {
    let c = afterCamp();
    c.map = 'floresta'; c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'ceu');
    expect(forestExamSpots(c, 'ceu')?.length).toBe(2);
    expect(completeForestRoute(c, path, 0.49)).toBe(false);
    expect(completeForestRoute(c, path, 0.5)).toBe(true);
    expect(completeForestRoute(c, path === 'norte' ? 'sul' : 'norte', 1)).toBe(false);
    expect(resolveChapter(c, 'ceu')).toBe(true);
    expect(resolveChapter(c, 'terra', 'troca')).toBe(false);
    expect(findSpareScroll(c, path)).toBe(true);
    expect(findSpareScroll(c, path)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(forestRoute(c)).toBe(path);
    expect(resolveChapter(c, 'terra', 'troca')).toBe(true);
    expect(c.flags['chunin-floresta-terra']).toBe('troca');
    expect(classicChapter(c)?.id).toBe('torre');
  });
  it('permite continuar o duelo em saves antigos que já têm o pergaminho do Céu', () => {
    const c = afterCamp();
    c.map = 'floresta'; c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'terra');
    expect(forestRoute(c)).toBeUndefined();
    expect(forestScrollStatus(c)).toMatchObject({ heaven: 'em-posse', earth: 'pendente' });
    expect(resolveChapter(c, 'terra')).toBe(true);
    expect(c.flags['chunin-floresta-terra']).toBe('duelo');
  });
  it('mostra no Diário os pergaminhos pendentes, guardados, entregues e a reserva usada na troca', () => {
    const c = afterCamp();
    expect(forestScrollStatus(c)).toBeUndefined();
    c.map = 'floresta'; c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'ceu');
    expect(forestScrollStatus(c)).toMatchObject({ heaven: 'pendente', earth: 'pendente' });
    expect(completeForestRoute(c, 'sul', 0.7)).toBe(true);
    expect(resolveChapter(c, 'ceu')).toBe(true);
    c.map = 'rua';
    expect(forestScrollStatus(decode(JSON.stringify(c)))).toMatchObject({ heaven: 'em-posse', earth: 'pendente' });
    c.map = 'floresta';
    expect(findSpareScroll(c, 'sul')).toBe(true);
    expect(forestScrollStatus(c)?.spare).toBe('em-posse');
    expect(resolveChapter(c, 'terra', 'troca')).toBe(true);
    expect(forestScrollStatus(c)).toEqual({ heaven: 'em-posse', earth: 'em-posse', spare: 'trocado' });
    expect(recordForestAmbush(c)).toBe(true);
    expect(resolveChapter(c, 'torre', 'ajudar')).toBe(true);
    expect(forestScrollStatus(decode(JSON.stringify(c)))).toEqual({ heaven: 'entregue', earth: 'entregue', spare: 'trocado' });
  });
  it('mantém Sasuke na rota fiel e respeita o vínculo na rota alternativa', () => {
    const faithful = afterCamp('fiel');
    faithful.map = 'vale'; faithful.flags['classico-capitulo'] = CHAPTERS.length - 1;
    faithful.npcs.sasuke.bond.confianca = 100;
    expect(visitValleyLookout(faithful)).toBe(true);
    expect(resolveChapter(faithful, 'vale', 'conversou')).toBe(false);
    expect(resolveChapter(faithful, 'vale', 'partiu')).toBe(true);
    const alternate = afterCamp('alternativo');
    expect(canReconcile(alternate)).toBe(false);
    alternate.flags['classico-marca'] = 'ajudar';
    expect(canReconcile(alternate)).toBe(true);
  });
  it.each([
    ['equilibrado', false, 'conversou'], ['alternativo', true, 'resgate'],
    ['fiel', true, 'partiu'], ['equilibrado', false, 'partiu'],
  ] as const)('salva o final %s com duelo %s e entrega o relato %s uma única vez', (fidelity, won, result) => {
    let c = afterCamp(fidelity);
    c.version = '0.5.8';
    c.map = 'vale'; c.flags['classico-capitulo'] = CHAPTERS.findIndex(ch => ch.id === 'vale');
    c.npcs.sasuke.bond.confianca = 30;
    const finale = { id: 'classico-vale', x: 512, y: 160, r: 24, label: 'Sasuke' };
    expect(valleySpots(c, finale)).toEqual([VALE_LOOKOUT]);
    expect(restAtValley(c)).toBe(false);
    expect(recordValleyDuel(c)).toBe(false);
    expect(resolveChapter(c, 'vale', result)).toBe(false);
    expect(visitValleyLookout(c)).toBe(true);
    expect(visitValleyLookout(c)).toBe(false);
    expect(valleySpots(c, finale)).toEqual([finale, VALE_REST]);
    c.hp = 9;
    expect(restAtValley(c)).toBe(true);
    expect(c.hp).toBe(maxVitals(c.stats).hp);
    c.hp--;
    expect(restAtValley(c)).toBe(false);
    expect(resolveChapter(c, 'vale', 'resgate')).toBe(false);
    if (won) {
      expect(recordValleyDuel(c)).toBe(true);
      expect(recordValleyDuel(c)).toBe(false);
      expect(resolveChapter(c, 'vale', 'conversou')).toBe(false);
    }
    c = decode(JSON.stringify(c));
    expect(c.flags['vale-duelo'] === true).toBe(won);
    const xp = c.xp;
    expect(resolveChapter(c, 'vale', result)).toBe(true);
    expect(resolveChapter(c, 'vale', result)).toBe(false);
    expect(c.xp - xp).toBe(100);
    expect(valleyEnding(c)).toBe(result);
    expect(turnInValleyReport(c)).toBe(false);
    c.map = 'rua'; c = decode(JSON.stringify(c));
    expect(valleyReportPending(c)).toBe(true);
    expect(turnInValleyReport(c)).toBe(true);
    expect(turnInValleyReport(c)).toBe(false);
    expect(valleyReportPending(c)).toBe(false);
    expect(classicChapter(c)).toBeUndefined();
  });
  it('mantém o final registrado em saves antigos sem criar um relato pendente', () => {
    const old = afterCamp();
    old.version = '0.5.8';
    old.flags['classico-final'] = 'conversou';
    const c = decode(JSON.stringify(old));
    expect(valleyEnding(c)).toBe('conversou');
    expect(valleyReportPending(c)).toBe(false);
  });
  it.each([['Uchiha', 'sharingan-leitura', 11], ['Hyūga', 'juken-inicial', 8]] as const)
  ('desbloqueia a prova %s com progresso, atributos e nota', (clan, id, threshold) => {
    const c = afterCamp();
    c.profile.clan = clan;
    expect(ocularTrial(c)?.story).toBe(true);
    c.flags['classico-capitulo'] = threshold;
    c.stats.Percepção = 6; c.stats.Taijutsu = 5; c.stats['Controle de chakra'] = 5;
    expect(awakenOcular(c, 0.59)).toBe(false);
    expect(awakenOcular(c, 0.6)).toBe(true);
    expect(awakenOcular(c, 1)).toBe(false);
    expect(decode(JSON.stringify(c)).jutsus[id]).toBe(30);
  });
});

describe('Estrada para o País das Ondas', () => {
  it('preserva a escolha do prólogo, permite adiar a partida e mantém a ordem dos objetivos numa recarga', () => {
    let c = fresh();
    expect(departForWaves(c)).toBe(false);
    c.rank = 'Genin';
    Object.assign(c.flags, { 'academia-concluida': true, 'patrulha-concluida': true, 'genin-etapa': 'ondas' });
    expect(finishGenin(c, 'investigar')).toBe(true);
    expect(wavesStage(c)).toBe('partida');
    expect(departForWaves(c)).toBe(true);
    expect(departForWaves(c)).toBe(false);
    expect(followRoadTracks(c)).toBe(false);
    c.map = 'estrada';
    expect(reachRoadCamp(c)).toBe(false);
    expect(followRoadTracks(c)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(c.flags['ondas-postura']).toBe('investigar');
    expect(c.map).toBe('estrada');
    expect(reachRoadCamp(c)).toBe(true);
    expect(reachRoadCamp(c)).toBe(false);
    expect(wavesStage(c)).toBe('pausa');
  });
});

describe('Vínculos', () => {
  it('oferece um assunto próprio a cada colega e deixa adiar sem alterar o vínculo', () => {
    const c = fresh();
    const characters = [...CLASSMATES, ...GUY_TEAM];
    const subjects = characters.map(id => conversation(c, id)?.text);
    expect(subjects).not.toContain(undefined);
    expect(new Set(subjects).size).toBe(characters.length);
    expect(answerConversation(c, 'neji', 'depois')).toBeUndefined();
    expect(c.npcs.neji.bond.confianca).toBe(0);
  });

  it('grava respostas, limita o ganho diário e desbloqueia uma conversa pessoal por personagem', () => {
    const c = fresh();
    expect(answerConversation(c, 'neji', 'planejar')).toBeTruthy();
    expect(c.npcs.neji.bond).toMatchObject({ respeito: 5, confianca: 5 });
    expect(answerConversation(c, 'neji', 'acolher')).toBeUndefined();
    c.day++;
    c.npcs.neji.bond.confianca = 12;
    expect(conversation(c, 'neji')?.personal).toBe(true);
    expect(answerConversation(c, 'neji', 'ouvir')).toBeTruthy();
    expect(c.npcs.neji.bond.confianca).toBe(20);
    const restored = decode(JSON.stringify(c));
    restored.day++;
    expect(conversation(restored, 'neji')?.personal).toBe(false);
    expect(restored.npcs.neji.memory).toHaveLength(2);
  });

  it('aplica bônus em dois níveis apenas a companheiros disponíveis', () => {
    const c = fresh();
    c.flags.equipe = 'neji';
    c.npcs.neji.bond = { amizade: 19, rivalidade: 0, respeito: 0, confianca: 45 };
    expect(supportAffinity(c, 'neji')).toBe(0);
    c.npcs.neji.bond.amizade = 20;
    expect(supportAffinity(c, 'neji')).toBe(1);
    c.npcs.neji.bond.respeito = 45;
    expect(supportAffinity(c, 'neji')).toBe(2);
    c.flags.equipe = 'naruto';
    expect(supportAffinity(c, 'neji')).toBe(0);
  });
});

describe('Time Guy', () => {
  it('disponibiliza os três Genin e Guy para treino na primeira tarde, fora do exame da turma', () => {
    const c = fresh();
    for (const id of [...GUY_TEAM, 'guy']) expect(c.npcs[id]).toBeDefined();
    for (const id of GUY_TEAM) {
      expect(CLASSMATES).not.toContain(id);
      expect(c.npcs[id].rank).toBe('Genin');
    }
    expect(c.npcs['rock-lee'].jutsus).toEqual({});
    expect(requestGuyTeam(c, 'rock-lee')).toBe(false);
    c.quest = 'aula';
    expect(requestGuyTeam(c, 'sasuke')).toBe(false);
    expect(requestGuyTeam(c, 'neji')).toBe(true);
    expect(guyPreference(decode(JSON.stringify(c)))).toBe('neji');
    expect(requestGuyTeam(c, null)).toBe(true);
    expect(guyPreference(c)).toBeUndefined();
  });

  it.each(GUY_TEAM)('garante %s como primeiro parceiro com Guy e seleciona só mais um Genin', (partner) => {
    const c = fresh('fiel');
    c.quest = 'aula';
    expect(requestGuyTeam(c, partner)).toBe(true);
    c.rank = 'Genin';
    c.day = EXAM_DAY + 1;
    runDawn(c);
    expect(senseiId(c)).toBe('guy');
    expect(teamMembers(c)).toHaveLength(2);
    expect(teamMembers(c)[0]).toBe(partner);
    expect(teamMembers(c)).not.toContain(c.flags['guy-reserva']);
    expect(c.events['formacao-equipes']).toBe('time-guy');
    expect(requestGuyTeam(c, null)).toBe(false);
    expect(beginGenin(c)).toBe(true);
    expect(resolveBells(c, 0.75, true)).toBe(true);
    for (const id of teamMembers(c)) expect(c.npcs[id].bond.confianca).toBe(8);
  });

  it('preserva a equipe de uma jornada antiga e migra os quatro NPCs', () => {
    const old = fresh();
    old.version = '0.4.2';
    old.rank = 'Genin';
    old.flags.equipe = 'player,ino,shino';
    old.flags.sensei = 'kurenai';
    old.flags['academia-concluida'] = true;
    for (const id of [...GUY_TEAM, 'guy']) delete old.npcs[id];
    const c = decode(JSON.stringify(old));
    expect(teamMembers(c)).toEqual(['ino', 'shino']);
    expect(senseiId(c)).toBe('kurenai');
    for (const id of [...GUY_TEAM, 'guy']) expect(c.npcs[id]).toBeDefined();
  });
});

describe('Vida Genin', () => {
  it('retira Sasuke da equipe ativa apenas no final em que ele parte e conserva o histórico', () => {
    const c = fresh();
    c.flags.equipe = 'player,sasuke,sakura';
    expect(teamMembers(c)).toEqual(['sasuke', 'sakura']);
    c.flags['classico-final'] = 'resgate';
    expect(teamMembers(c)).toEqual(['sasuke', 'sakura']);
    c.flags['classico-final'] = 'partiu';
    expect(teamMembers(decode(JSON.stringify(c)))).toEqual(['sakura']);
    expect(c.flags.equipe).toBe('player,sasuke,sakura');
  });
  function graduated(seed: number) {
    const c = fresh('alternativo', seed);
    c.rank = 'Genin';
    c.day = EXAM_DAY + 1;
    for (const id of CLASSMATES) c.flags[`exame:${id}`] = 'aprovado';
    runDawn(c);
    return c;
  }

  it('sorteia dois colegas distintos e um mentor, com variação entre sementes e estabilidade ao recarregar', () => {
    const campaigns = Array.from({ length: 24 }, (_, i) => graduated(i + 1));
    const teams = new Set(campaigns.map((c) => String(c.flags.equipe)));
    const mentors = new Set(campaigns.map(senseiId));
    expect(teams.size).toBeGreaterThan(10);
    expect(mentors.size).toBeGreaterThan(2);
    for (const c of campaigns) {
      const restored = decode(JSON.stringify(c));
      expect(teamMembers(c)).toHaveLength(2);
      expect(new Set(teamMembers(c)).size).toBe(2);
      expect(teamMembers(restored)).toEqual(teamMembers(c));
      expect(senseiId(restored)).toBe(senseiId(c));
    }
  });

  it('retoma save v0.3.2 depois da graduação e acrescenta NPCs sem apagar vínculos', () => {
    const c = graduated(17);
    c.version = '0.3.2';
    c.npcs.iruka.bond.confianca = 44;
    delete c.npcs.ino;
    delete c.npcs.kurenai;
    const restored = decode(JSON.stringify(c));
    expect(restored.npcs.iruka.bond.confianca).toBe(44);
    expect(restored.npcs.ino).toBeDefined();
    expect(restored.npcs.kurenai.rank).toBe('Jōnin');
    expect(geninStage(restored)).toBe('encontro');
  });

  it.each(Object.keys(MISSION_OFFERS) as MissionOffer[])('permite adiar %s e aceitar em outro dia sem perder progresso', (offer) => {
    const c = graduated(15);
    c.quest = 'aula';
    c.flags['genin-etapa'] = offer;
    const money = c.ryo;
    expect(deferMission(c, offer)).toBe(true);
    expect(deferMission(c, offer)).toBe(false);
    expect(missionDeferred(c)).toBe(true);
    sleep(c);
    sleep(c);
    expect(academyMorning(c)).toBe('free');
    startAfternoon(c);
    expect(spendAction(c)).toBe(false);
    const restored = decode(JSON.stringify(c));
    expect(restored.actions).toBe(2);
    expect(restored.ryo).toBe(money);
    expect(pendingMission(restored)).toBe(offer);
    expect(missionDeferred(restored)).toBe(true);
    expect(acceptMission(restored, offer)).toBe(true);
    expect(geninStage(restored)).toBe(MISSION_OFFERS[offer].active);
    expect(missionDeferred(restored)).toBe(false);
    expect(acceptMission(restored, offer)).toBe(false);
  });

  it.each(['suprimentos', 'busca'] as const)('mantém %s em andamento nos saves antigos', (stage) => {
    const c = graduated(15);
    c.version = '0.4.10';
    c.flags['genin-etapa'] = stage;
    c.flags[stage === 'suprimentos' ? SUPPLIES[0].id : 'tora-rastro'] = true;
    const restored = decode(JSON.stringify(c));
    expect(geninStage(restored)).toBe(stage);
    expect(pendingMission(restored)).toBeUndefined();
    expect(restored.flags[stage === 'suprimentos' ? SUPPLIES[0].id : 'tora-rastro']).toBe(true);
  });

  it('preserva os suprimentos de uma jornada antiga ao pausar, recarregar e entregar uma única vez', () => {
    let c = graduated(15);
    c.version = '0.5.14';
    c.flags['genin-etapa'] = 'suprimentos';
    const [first, second, last] = SUPPLIES;
    c.flags[first.id] = true;
    const money = c.ryo;
    expect(pendingSupplies(c)).toEqual([second, last]);
    expect(pauseAssignment(c, true)).toBe(true);
    expect(collectSupply(c, second.id)).toBe(false);
    expect(acceptMission(c, 'tora-ordem')).toBe(false);
    sleep(c);
    c = decode(JSON.stringify(c));
    expect(assignmentPaused(c)).toBe(true);
    expect(pendingSupplies(c)).toEqual([second, last]);
    expect(pauseAssignment(c, false)).toBe(true);
    expect(collectSupply(c, second.id)).toBe(true);
    expect(collectSupply(c, first.id)).toBe(false);
    expect(collectSupply(c, last.id)).toBe(true);
    expect(geninStage(c)).toBe('entrega');
    expect(pauseAssignment(c, true)).toBe(true);
    expect(turnInSupplies(c)).toBe(false);
    expect(c.ryo).toBe(money);
    expect(pauseAssignment(c, false)).toBe(true);
    expect(turnInSupplies(c)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(turnInSupplies(c)).toBe(false);
    expect(pauseAssignment(c, true)).toBe(false);
    expect(c.ryo).toBe(money + 80);
    expect(pendingMission(c)).toBe('tora-ordem');
  });

  it('retoma a busca e preserva a captura de Tora durante a pausa', () => {
    let c = graduated(23);
    c.flags['genin-etapa'] = 'tora-ordem';
    expect(acceptMission(c, 'tora-ordem')).toBe(true);
    expect(setToraPlan(c, '')).toBe(true);
    expect(activeAssignment(c)?.objectives.map(({ done }) => done)).toEqual([true, false]);
    expect(pauseAssignment(c, true)).toBe(true);
    expect(rescueTora(c)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(assignmentPaused(c)).toBe(true);
    expect(pauseAssignment(c, false)).toBe(true);
    expect(rescueTora(c)).toBe(true);
    expect(activeAssignment(c)?.ready).toBe(true);
    expect(activeAssignment(c)?.objectives.every(({ done }) => done)).toBe(true);
    expect(turnInTora(c)).toBe(true);
    expect(turnInTora(c)).toBe(false);
    expect(pendingMission(c)).toBe('selo-ordem');
  });

  it('preserva as pistas e só paga o lacre após retomar e acertar o destino', () => {
    let c = graduated(23);
    c.flags['genin-etapa'] = 'selo-ordem';
    expect(acceptMission(c, 'selo-ordem')).toBe(true);
    for (const clue of SEAL_CLUES) expect(recordSealClue(c, clue.id)).toBe(true);
    expect(activeAssignment(c)?.ready).toBe(true);
    expect(pauseAssignment(c, true)).toBe(true);
    const ryo = c.ryo;
    const destination = sealCase(c).destination;
    c = decode(JSON.stringify(c));
    expect(solveSealCase(c, destination)).toBe(false);
    expect(pauseAssignment(c, false)).toBe(true);
    expect(solveSealCase(c, 'errado')).toBe(false);
    expect(solveSealCase(c, destination)).toBe(true);
    expect(solveSealCase(c, destination)).toBe(false);
    expect(c.ryo - ryo).toBe(MISSION_OFFERS['selo-ordem'].reward);
  });

  it('retoma a ronda, exige o duelo e libera a escolta com uma única recompensa', () => {
    let c = graduated(23);
    c.flags['genin-etapa'] = 'patrulha-ordem';
    expect(acceptMission(c, 'patrulha-ordem')).toBe(true);
    expect(checkPatrolPost(c, PATROL_POSTS[0].id)).toBe(true);
    expect(pauseAssignment(c, true)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(activeAssignment(c)?.objectives.map(({ done }) => done)).toEqual([true, false, false]);
    expect(checkPatrolPost(c, PATROL_POSTS[1].id)).toBe(false);
    expect(pauseAssignment(c, false)).toBe(true);
    expect(checkPatrolPost(c, PATROL_POSTS[1].id)).toBe(true);
    expect(settlePatrolDuel(c, false)).toBe(false);
    expect(activeAssignment(c)?.ready).toBe(false);
    expect(settlePatrolDuel(c, true)).toBe(true);
    expect(pauseAssignment(c, true)).toBe(true);
    expect(reportPatrol(c)).toBe(false);
    expect(pauseAssignment(c, false)).toBe(true);
    const ryo = c.ryo;
    expect(reportPatrol(c)).toBe(true);
    expect(reportPatrol(c)).toBe(false);
    expect(c.ryo - ryo).toBe(MISSION_OFFERS['patrulha-ordem'].reward);
    expect(finishGenin(c, 'investigar')).toBe(true);
    expect(departForWaves(c)).toBe(true);
  });

  it('oferece a missão do Ichiraku só após a primeira entrega e conserva o turno e a missão principal', () => {
    let c = graduated(15);
    c.flags['genin-etapa'] = 'suprimentos-ordem';
    c.map = 'rua';
    expect(canAdvanceLocalMission(c, ICHIRAKU_MISSION, undefined)).toBe(false);
    c.flags['genin-etapa'] = 'tora-ordem';
    c.map = 'campo';
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, undefined)).toBe(false);
    c.map = 'rua';
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, undefined)).toBe(true);
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, 'entrega')).toBe(false);
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, 'ingredientes')).toBe(true);
    c = decode(JSON.stringify(c));
    expect(localMissionState(c, ICHIRAKU_MISSION)).toBe('cozinha');
    expect(pendingMission(c)).toBe('tora-ordem');
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, 'cozinha')).toBe(true);
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, 'entrega')).toBe(true);
    expect(ichirakuCourtesy(c)).toBe(false);
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, 'relato')).toBe(true);
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, 'relato')).toBe(false);
    expect(localMissionState(c, ICHIRAKU_MISSION)).toBe('concluida');
    expect(ichirakuCourtesy(c)).toBe(true);
    expect(useIchirakuCourtesy(c)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(useIchirakuCourtesy(c)).toBe(false);
    expect(pendingMission(c)).toBe('tora-ordem');
  });

  it('suspende a encomenda durante a emergência e retoma a etapa exata depois do relato', () => {
    let c = graduated(15);
    c.map = 'rua';
    c.era = 'classico';
    Object.assign(c.flags, {
      'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 9,
    });
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, undefined)).toBe(true);
    c.map = 'arena';
    expect(resolveChapter(c, 'final', 'genin')).toBe(true);
    c.map = 'rua';
    expect(localMissionsSuspended(c)).toBe(true);
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, 'ingredientes')).toBe(false);
    c = decode(JSON.stringify(c));
    expect(localMissionState(c, ICHIRAKU_MISSION)).toBe('ingredientes');
    expect(chooseInvasionRoute(c, 'evacuar')).toBe(true);
    expect(secureInvasionRoute(c, 'evacuar')).toBe(true);
    for (const group of GROUP_IDS) {
      expect(startEvacuation(c, group)).toBe(true);
      expect(reachEvacuationCheckpoint(c, group)).toBe(true);
      expect(rescueEvacuationGroup(c, group)).toBe(true);
    }
    expect(resolveChapter(c, 'invasao', 'evacuar')).toBe(true);
    expect(localMissionsSuspended(c)).toBe(false);
    expect(advanceLocalMission(c, ICHIRAKU_MISSION, 'ingredientes')).toBe(true);
    expect(localMissionState(c, ICHIRAKU_MISSION)).toBe('cozinha');
  });

  it('mantém as recompensas únicas e aplica os bônus de combate só enquanto equipados', () => {
    let c = graduated(15);
    expect(beginGenin(c)).toBe(true);
    expect(c.era).toBe('classico');
    expect(resolveBells(c, 0.8, false)).toBe(false);
    expect(resolveBells(c, 0.8, true)).toBe(true);
    expect(pendingMission(c)).toBe('suprimentos-ordem');
    expect(collectSupply(c, SUPPLIES[0].id)).toBe(false);
    expect(acceptMission(c, 'suprimentos-ordem')).toBe(true);
    const money = c.ryo;
    c.flags.equipado = 'luvas';
    expect(combatStats(c).Taijutsu).toBe(c.stats.Taijutsu + 2);
    expect(combatPower(combatStats(c))).toBe(combatPower(c.stats) + 4);
    expect(collectSupply(c, SUPPLIES[0].id)).toBe(true);
    expect(collectSupply(c, SUPPLIES[0].id)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(geninStage(c)).toBe('suprimentos');
    for (const supply of SUPPLIES.slice(1)) expect(collectSupply(c, supply.id)).toBe(true);
    expect(turnInSupplies(c)).toBe(true);
    expect(turnInSupplies(c)).toBe(false);
    expect(pendingMission(c)).toBe('tora-ordem');
    expect(rescueTora(c)).toBe(false);
    expect(acceptMission(c, 'tora-ordem')).toBe(true);
    expect(rescueTora(c)).toBe(true);
    expect(turnInTora(c)).toBe(true);
    expect(turnInTora(c)).toBe(false);
    expect(c.ryo).toBe(money + 190);
    expect(finishGenin(c, 'investigar')).toBe(false);
    expect(acceptMission(c, 'selo-ordem')).toBe(true);
    const solution = sealCase(c).destination;
    expect(solveSealCase(c, solution)).toBe(false);
    expect(recordSealClue(c, SEAL_CLUES[0].id)).toBe(true);
    expect(recordSealClue(c, SEAL_CLUES[0].id)).toBe(false);
    c = decode(JSON.stringify(c));
    for (const clue of SEAL_CLUES.slice(1)) expect(recordSealClue(c, clue.id)).toBe(true);
    expect(solveSealCase(c, 'errado')).toBe(false);
    expect(solveSealCase(c, solution)).toBe(true);
    expect(solveSealCase(c, solution)).toBe(false);
    expect(acceptMission(c, 'patrulha-ordem')).toBe(true);
    expect(checkPatrolPost(c, PATROL_POSTS[1].id)).toBe(false);
    expect(settlePatrolDuel(c, true)).toBe(false);
    for (const post of PATROL_POSTS) expect(checkPatrolPost(c, post.id)).toBe(true);
    expect(settlePatrolDuel(c, false)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(settlePatrolDuel(c, true)).toBe(true);
    expect(reportPatrol(c)).toBe(true);
    expect(reportPatrol(c)).toBe(false);
    expect(c.ryo).toBe(money + 460);
    expect(finishGenin(c, 'investigar')).toBe(true);
    expect(geninStage(c)).toBe('concluida');
    expect(c.flags['ondas-postura']).toBe('investigar');
  });
});

describe('Mentoria do Time Guy', () => {
  function fieldSession() {
    const c = fresh();
    c.day = 3;
    c.period = 1;
    c.map = 'campo';
    c.quest = 'aula';
    return c;
  }

  it('vincula a oportunidade com Lee ao relacionamento e só abre a série de Guy após passar', () => {
    const c = fieldSession();
    expect(fieldDrill(c, 'rock-lee')).toBeUndefined();
    expect(fieldDrill(c, 'guy')).toBeUndefined();
    c.npcs['rock-lee'].bond.amizade = 10;
    expect(fieldDrill(c, 'rock-lee')?.cost).toBe(4);
    const stamina = c.stamina;
    expect(completeFieldDrill(c, 'rock-lee', Number.NaN)).toBeUndefined();
    expect(c.stamina).toBe(stamina);
    expect(c.actions).toBe(3);
    expect(completeFieldDrill(c, 'rock-lee', 0.3)?.passed).toBe(false);
    expect(c.stamina).toBe(stamina - 4);
    expect(c.actions).toBe(2);
    expect(c.statXp.Taijutsu).toBeGreaterThan(0);
    expect(fieldDrill(c, 'guy')).toBeUndefined();
    expect(completeFieldDrill(c, 'rock-lee', 0.7)?.passed).toBe(true);
    expect(c.npcs['rock-lee'].bond.confianca).toBe(4);
    const restored = decode(JSON.stringify(c));
    expect(fieldDrill(restored, 'guy')?.cost).toBe(6);
    expect(fieldDrill(restored, 'rock-lee')).toBeUndefined();
  });

  it('cobra o fôlego e a última ação da série de Guy e libera nova série em outra tarde', () => {
    let c = fieldSession();
    c.actions = 1;
    c.flags['cadencia-lee'] = true;
    const before = c.stamina;
    expect(completeFieldDrill(c, 'guy', 0.9)).toMatchObject({ passed: true, nightfall: true });
    expect(c.stamina).toBe(before - 6);
    expect(c.period).toBe(2);
    expect(c.actions).toBe(0);
    expect(c.statXp.Resistência).toBeGreaterThan(0);
    expect(extraTrainingLeft(c)).toBe(2);
    c = decode(JSON.stringify(c));
    startAfternoon(c);
    expect(fieldDrill(c, 'guy')).toBeUndefined();
    sleep(c);
    startAfternoon(c);
    expect(fieldDrill(c, 'guy')).toBeDefined();
    c.npcs.guy.alive = false;
    expect(fieldDrill(c, 'guy')).toBeUndefined();
  });

  it('liga a preparação com Guy à especialização sem clã, permitindo falhar, voltar e praticar depois', () => {
    let c = fieldSession();
    c.flags['cadencia-lee'] = true;
    c.era = 'classico';
    c.rank = 'Genin';
    expect(counterstepDrill(c)).toBeUndefined();
    expect(completeFieldDrill(c, 'guy', 1)?.passed).toBe(true);
    c.stats.Taijutsu = 4;
    expect(counterstepDrill(c)?.missing).toContain('Taijutsu 4/5');
    c.stats.Taijutsu = 5;
    c.stats.Resistência = 4;
    c.profile.clan = 'Yuki';
    expect(counterstepDrill(c)).toBeUndefined();
    c.profile.clan = 'Sem clã';
    const { stamina, chakra, actions } = c;
    expect(completeCounterstepDrill(c, NaN)).toBeUndefined();
    expect(c).toMatchObject({ stamina, chakra, actions });
    expect(completeCounterstepDrill(c, 0.5)).toEqual({ passed: false, nightfall: false });
    expect(c).toMatchObject({ stamina: stamina - 7, chakra, actions: actions - 1 });
    expect(c.jutsus[GUARD_BREAK]).toBeUndefined();
    c = decode(JSON.stringify(c));
    expect(completeCounterstepDrill(c, 0.67)).toEqual({ passed: true, nightfall: true });
    c = decode(JSON.stringify(c));
    expect(c.jutsus[GUARD_BREAK]).toBe(40);
    applyTraining(c, JUTSUS[GUARD_BREAK].trains, 0.9, 0.2, GUARD_BREAK);
    expect(c.jutsus[GUARD_BREAK]).toBeGreaterThan(40);
    sleep(c);
    startAfternoon(c);
    expect(completeCounterstepDrill(c, 1)).toBeUndefined();
  });
});

describe('polimento da campanha', () => {
  it('insere as novas missões num save antigo já encerrado e preserva a decisão sobre Tazuna', () => {
    const original = fresh();
    original.rank = 'Genin';
    Object.assign(original.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'ondas-postura': 'aceitar' });
    delete original.npcs.maki;
    const c = decode(JSON.stringify(original));
    expect(c.npcs.maki).toBeDefined();
    expect(geninStage(c)).toBe('selo-ordem');
    expect(acceptMission(c, 'selo-ordem')).toBe(true);
    for (const clue of SEAL_CLUES) recordSealClue(c, clue.id);
    expect(solveSealCase(c, sealCase(c).destination)).toBe(true);
    expect(acceptMission(c, 'patrulha-ordem')).toBe(true);
    for (const post of PATROL_POSTS) checkPatrolPost(c, post.id);
    expect(settlePatrolDuel(c, true)).toBe(true);
    expect(reportPatrol(c)).toBe(true);
    expect(geninStage(c)).toBe('concluida');
    expect(c.flags['ondas-postura']).toBe('aceitar');
  });
  it('reabre o treino nos dias 11 e 12 em um save antigo reprovado e oferece a repescagem no dia 13', () => {
    const old = fresh();
    old.version = '0.4.4'; old.day = EXAM_DAY + 1; old.quest = 'aula';
    old.lessonsDone.push(EXAM_DAY);
    Object.assign(old.flags, { 'exame:player': 'reprovado', repescagem: EXAM_DAY + 3 });
    const c = decode(JSON.stringify(old));
    for (const day of [11, 12]) {
      expect(c.day).toBe(day);
      expect(academyMorning(c)).toBe('free');
      startAfternoon(c);
      expect(c.actions).toBe(3);
      expect(spendAction(c)).toBe(false);
      sleep(c);
    }
    expect(retakeDay(c)).toBe(13);
    expect(academyMorning(c)).toBe('exam');
    delete c.flags.repescagem;
    expect(academyMorning(c)).toBe('exam');
  });

  it('abre dois treinos extras só depois da última ação, persiste no save e zera ao dormir', () => {
    const c = fresh();
    startAfternoon(c);
    expect(extraTrainingLeft(c)).toBe(0);
    while (c.period === 1) spendAction(c);
    expect(c.actions).toBe(0);
    expect(extraTrainingLeft(c)).toBe(2);
    const resumed = decode(JSON.stringify(c));
    spendExtraTraining(resumed);
    expect(extraTrainingLeft(resumed)).toBe(1);
    spendExtraTraining(resumed);
    spendExtraTraining(resumed);
    expect(extraTrainingLeft(resumed)).toBe(0);
    expect(resumed.period).toBe(2);
    sleep(resumed);
    expect(resumed.flags['treinos-extras']).toBeUndefined();
    expect(resumed.actions).toBe(3);
  });

  it('equilibra o exame pelas ações do jogador e exige que se aprenda Bunshin', () => {
    expect(graduationGrade(24, 0.9, 1, 3).pass).toBe(true);
    expect(graduationGrade(0, 1, 1, 10).pass).toBe(false);
    expect(graduationGrade(24, 0.1, 0.33, 3).pass).toBe(false);
    expect(graduationGrade(80, 0.25, 0, 3).pass).toBe(true);
  });

  it('dá margem para o erro de distração e fecha a captura com três paradas certas', () => {
    const distract = new ToraGame('distracao');
    distract.press(true);
    distract.update(1.7);
    distract.press(true);
    expect(distract.done).toBe(false);
    for (let i = 0; i < 3; i++) {
      distract.update(1.7);
      distract.update(1.05);
      distract.press(true);
    }
    expect(distract.score).toBe(1);
    expect(distract.done).toBe(true);
    const alone = new ToraGame('sozinho');
    alone.press(true);
    alone.update(1.9);
    alone.press(true);
    expect(alone.done).toBe(true);
    expect(alone.score).toBe(0);
  });

  it('mantém o esconderijo e o auxílio escolhido de Tora ao recarregar a jornada', () => {
    const c = fresh();
    c.rank = 'Genin';
    c.flags['academia-concluida'] = true;
    c.flags['genin-etapa'] = 'busca';
    c.flags.equipe = 'player,kiba,shikamaru';
    expect(setToraPlan(c, 'ino')).toBe(false);
    expect(setToraPlan(c, 'kiba')).toBe(true);
    expect(setToraPlan(c, 'shikamaru')).toBe(false);
    const restored = decode(JSON.stringify(c));
    expect(toraRoute(restored)).toEqual(toraRoute(c));
    expect(toraTactic(restored)).toBe('rastreio');
    expect(rescueTora(restored)).toBe(true);
    expect(restored.npcs.kiba.bond.confianca).toBe(5);
  });
});

describe('criação de campanha', () => {
  it('aplica atributo, talento e bônus de clã sem poderes desbloqueados', () => {
    const c = fresh();
    expect(c.stats.Velocidade).toBe(4);
    expect(c.stats.Taijutsu).toBe(3);
    expect(c.stats.Inteligência).toBe(3); // Sem clã: +1 Inteligência
    expect(c.jutsus).toEqual({});
    expect(c.rank).toBe('Estudante da Academia');
  });
  it('sorteia clã e afinidade de forma determinística', () => {
    const a = newCampaign({ ...profile, clan: 'Sortear', element: 'Sortear' }, { difficulty: 'normal', fidelity: 'fiel' }, 7);
    const b = newCampaign({ ...profile, clan: 'Sortear', element: 'Sortear' }, { difficulty: 'normal', fidelity: 'fiel' }, 7);
    expect(a.profile.clan).toBe(b.profile.clan);
    expect(a.profile.clan).not.toBe('Sortear');
  });
});

describe('salvamento', () => {
  it.each([
    ['local desconhecido', (state: Record<string, unknown>) => { state.map = 'exterior'; }],
    ['flags ausentes', (state: Record<string, unknown>) => { delete state.flags; }],
    ['dados de NPC incompletos', (state: Record<string, unknown>) => { state.npcs = { iruka: { memory: [] } }; }],
    ['semente inválida', (state: Record<string, unknown>) => { state.seed = -1; }],
  ])('trata %s como save ilegível, tanto ao continuar quanto ao importar', (_, change) => {
    const original = fresh();
    const state = JSON.parse(JSON.stringify(original)) as Record<string, unknown>;
    change(state);
    const broken = JSON.stringify(state), store = memoryStore();
    store.setItem(slotKey(0), broken);
    expect(readSlot(store, 0).kind).toBe('broken');
    expect(importSlot(store, 1, broken)).toEqual({ ok: false, reason: 'invalid' });
    expect(store.getItem(slotKey(0))).toBe(broken);
    expect(store.getItem(slotKey(1))).toBeNull();
  });
  it('grava e lê o mesmo estado', () => {
    const s = memoryStore(), c = fresh();
    const w = writeSlot(s, 0, c, null);
    expect(w.ok).toBe(true);
    const r = readSlot(s, 0);
    expect(r.kind).toBe('ok');
    if (r.kind === 'ok') expect(r.campaign).toEqual(c);
  });
  it('transfere a jornada para outro armazenamento e preserva inventário, equipe e objetivo', () => {
    const source = memoryStore();
    const target = memoryStore();
    const c = fresh('equilibrado', 15);
    c.rank = 'Genin';
    Object.assign(c.flags, { 'academia-concluida': true, equipe: 'kiba,hinata', sensei: 'kurenai' });
    c.inventory.shuriken = 2;
    c.flags['genin-etapa'] = 'suprimentos';
    const exported = writeSlot(source, 0, c, null);
    expect(exported.ok).toBe(true);
    if (!exported.ok) return;
    expect(importSlot(target, 1, exported.raw).ok).toBe(true);
    const imported = readSlot(target, 1);
    expect(imported.kind).toBe('ok');
    if (imported.kind === 'ok') {
      expect(imported.campaign.inventory.shuriken).toBe(2);
      expect(teamMembers(imported.campaign)).toEqual(teamMembers(c));
      expect(geninStage(imported.campaign)).toBe('suprimentos');
    }
    expect(readSlot(target, 0).kind).toBe('empty');
    expect(importSlot(target, 1, JSON.stringify(fresh()))).toEqual({ ok: false, reason: 'conflict' });
    expect(readSlot(target, 1)).toEqual(imported);
  });

  it('recusa arquivos inválidos antes de salvar e aceita o formato original da v0.2', () => {
    const store = memoryStore();
    const { stats, profile } = fresh();
    for (const raw of ['{', JSON.stringify({ ...fresh(), jutsus: null }), JSON.stringify({ ...fresh(), map: 'desconhecido' })]) {
      expect(importSlot(store, 0, raw)).toEqual({ ok: false, reason: 'invalid' });
      expect(readSlot(store, 0).kind).toBe('empty');
    }
    const raw = JSON.stringify({ schema: 2, profile, stats, day: 2, step: 2 });
    expect(importSlot(store, 0, raw).ok).toBe(true);
    const info = readSlot(store, 0);
    expect(info.kind).toBe('ok');
    if (info.kind === 'ok') expect(info.campaign.quest).toBe('aula');
  });

  it('recusa gravar quando outra aba alterou o slot', () => {
    const s = memoryStore(), c = fresh();
    writeSlot(s, 0, c, null);
    s.setItem(slotKey(0), JSON.stringify({ ...c, day: 9 }));
    expect(writeSlot(s, 0, c, null)).toEqual({ ok: false, reason: 'conflict' });
  });
  it('migra saves da v0.2.0 preservando a matrícula', () => {
    const v2 = { schema: 2, era: 'academia', profile: { ...profile }, stats: { ...fresh().stats }, rank: 'Estudante', level: 1, age: 12, day: 3, hp: 40, chakra: 22, stamina: 25, x: 10, y: 10, step: 2, seen: ['gate'], log: ['Dia 1 · Você saiu de casa para se matricular.'] };
    const c = decode(JSON.stringify(v2));
    expect(c.schema).toBe(3);
    expect(c.quest).toBe('aula');
    expect(c.lessonsDone).toContain(1);
    expect(c.day).toBe(3);
    expect(c.log.some((l) => l.text === 'Você saiu de casa para se matricular.')).toBe(true);
  });
  it('marca slot ilegível em vez de quebrar', () => {
    const s = memoryStore();
    s.setItem(slotKey(1), '{quebrado');
    expect(readSlot(s, 1).kind).toBe('broken');
    s.setItem(slotKey(2), JSON.stringify({ schema: 99 }));
    expect(readSlot(s, 2).kind).toBe('broken');
  });
  it('exclui só a jornada escolhida e limpa o atalho Continuar quando necessário', () => {
    const s = memoryStore(), c = fresh();
    writeSlot(s, 0, c, null);
    s.setItem(slotKey(1), '');
    s.setItem(LAST_SLOT_KEY, '0');
    expect(deleteSlot(s, 1, '')).toEqual({ ok: true });
    expect(s.getItem(LAST_SLOT_KEY)).toBe('0');
    const raw = s.getItem(slotKey(0))!;
    writeSlot(s, 2, c, null);
    expect(deleteSlot(s, 0, raw)).toEqual({ ok: true });
    expect(readSlot(s, 0).kind).toBe('empty');
    expect(readSlot(s, 2).kind).toBe('ok');
    expect(s.getItem(LAST_SLOT_KEY)).toBeNull();
  });
  it('preserva um save alterado depois de abrir a confirmação', () => {
    const s = memoryStore(), c = fresh();
    const saved = writeSlot(s, 0, c, null);
    if (!saved.ok) throw new Error('Falha ao preparar o save de teste');
    writeSlot(s, 0, { ...c, day: 4 }, saved.raw);
    expect(deleteSlot(s, 0, saved.raw)).toEqual({ ok: false, reason: 'conflict' });
    expect(decode(s.getItem(slotKey(0))!).day).toBe(4);
  });
  it('migra a bandana da campanha e preserva a posição escolhida ao recarregar', () => {
    const old = fresh();
    delete old.profile.bandPosition;
    expect(decode(JSON.stringify(old)).profile.bandPosition).toBe('testa');
    old.profile.bandAtWaist = true;
    expect(decode(JSON.stringify(old)).profile.bandPosition).toBe('cintura');
    const c = fresh();
    for (const position of ['testa', 'pescoco', 'braco', 'cintura', 'guardada'] as const) {
      c.profile.bandPosition = position;
      expect(decode(JSON.stringify(c)).profile.bandPosition).toBe(position);
    }
    expect(decode(JSON.stringify({ ...c, profile: { ...c.profile, bandPosition: 'invalida' } })).profile.bandPosition).toBe('testa');
  });

  it('dá o visual padrão a saves antigos e mantém a personalização escolhida', () => {
    const old = { ...fresh(), profile: { ...profile } };
    expect(decode(JSON.stringify(old)).profile).toMatchObject({
      outfit: 'Uniforme da Academia', scarf: 'Cachecol solto', accessoryTone: 'Grafite',
    });
    const custom = { ...old, profile: { ...profile, outfit: 'Colete de campo', scarf: 'Sem cachecol', accessoryTone: 'Jade' } };
    expect(decode(JSON.stringify(custom)).profile).toMatchObject(custom.profile);
  });
});

describe('treinos e herança de clã', () => {
  function uchiha() {
    const c = fresh();
    Object.assign(c, { version: '0.5.49', era: 'classico', rank: 'Genin', map: 'campo' });
    c.profile.clan = 'Uchiha';
    c.flags['classico-capitulo'] = 13;
    c.jutsus[SHARINGAN_READING] = 50;
    c.chakra = 30;
    startAfternoon(c);
    return decode(JSON.stringify(c));
  }

  function completedFight(c: Campaign, rival: string) {
    const player = makeFighter({ id: 'player', name: c.profile.name, role: 'player', stats: c.stats, jutsus: c.jutsus }, 0);
    const opponent = makeFighter({ id: rival, name: rival, role: 'gen', stats: c.stats, jutsus: {} }, 1);
    const battle = startBattle(player, opponent, 5);
    battle.over = { winner: 0, reason: 'time' };
    return battle;
  }

  it('evolui o Sharingan de um save antigo com leitura confirmada, rivais distintos e avanço na campanha', () => {
    let c = uchiha();
    expect(sharinganStage(c)).toBe(1);
    expect(completeSharinganTrial(c, 1)).toBeUndefined();
    const reading = completedFight(c, 'neji');
    reading.fighters[0].readingLanded = true;
    reading.over = { winner: 1, reason: 'yield' };
    sharinganBattle(c, reading, false);
    expect(sharinganTrial(c)?.notes.length).toBe(1);
    reading.over = { winner: 0, reason: 'time' };
    sharinganBattle(c, reading, false);
    expect(completeSharinganTrial(c, 0.5)).toEqual({ passed: false, nightfall: false });
    expect(sharinganStage(c)).toBe(1);
    expect(completeSharinganTrial(c, 0.75)?.passed).toBe(true);
    c = decode(JSON.stringify(c));
    expect(sharinganStage(c)).toBe(2);
    c.jutsus[SHARINGAN_FOCUS] = 50;
    const neji = completedFight(c, 'neji');
    neji.fighters[0].sawAttack = true;
    sharinganBattle(c, neji, false);
    sharinganBattle(c, neji, false);
    expect(sharinganTrial(c)?.notes).toEqual([
      expect.stringContaining('(1/2)'), expect.stringContaining('Avance na campanha'),
    ]);
    const lee = completedFight(c, 'rock-lee');
    lee.fighters[0].sawAttack = true;
    sharinganBattle(c, lee, false);
    expect(completeSharinganTrial(c, 1)).toBeUndefined();
    c.flags['classico-final'] = 'conversou';
    expect(completeSharinganTrial(c, 1)).toEqual({ passed: true, nightfall: true });
    expect(sharinganStage(decode(JSON.stringify(c)))).toBe(3);
    expect(completeSharinganTrial(c, 1)).toBeUndefined();
  });

  it('copia somente uma técnica compatível observada com três tomoe e após praticar os selos', () => {
    const c = uchiha();
    expect(sharinganCopies(c)).toEqual([]);
    c.jutsus[SHARINGAN_FOCUS] = 60;
    c.flags['sharingan-terceiro-tomoe'] = true;
    const evidence = completedFight(c, 'sasuke');
    evidence.fighters[0].observedTechniques = ['gokakyu', HYOTON];
    sharinganBattle(c, evidence, true);
    expect(sharinganCopies(c).map(option => option.technique.id)).toEqual(['gokakyu']);
    expect(completeSharinganCopy(c, 'gokakyu', 1)).toBeUndefined();
    Object.assign(c.stats, { Ninjutsu: 6, Chakra: 6 });
    c.profile.element = 'Água';
    expect(sharinganCopies(c)[0].missing).toEqual(['Afinidade Fogo']);
    c.profile.element = 'Fogo';
    expect(completeSharinganCopy(c, 'gokakyu', 0.6)?.passed).toBe(false);
    expect(c.jutsus.gokakyu).toBeUndefined();
    const restored = decode(JSON.stringify(c));
    expect(completeSharinganCopy(restored, 'gokakyu', 0.7)?.passed).toBe(true);
    expect(restored.jutsus.gokakyu).toBe(25);
    expect(sharinganCopies(restored)).toEqual([]);
  });
  it.each([
    ['Nara', 'shikamaru', 'campo', NARA_SHADOW],
    ['Akimichi', 'choji', 'campo', AKIMICHI_EXPANSION],
    ['Yamanaka', 'ino', 'campo', YAMANAKA_PULSE],
    ['Uzumaki', 'aki', 'torre', UZUMAKI_SEAL],
    ['Aburame', 'shino', 'campo', ABURAME_SWARM],
    ['Senju', 'kaede', 'hospital', SENJU_BREATH],
    ['Sarutobi', 'asuma', 'campo', SARUTOBI_EMBERS],
    ['Kaguya', 'kaede', 'hospital', KAGUYA_SPUR],
    ['Hōzuki', 'aki', 'torre', HOZUKI_WATER],
    ['Kurama', 'kurenai', 'campo', KURAMA_VEIL],
    ['Chinoike', 'aki', 'torre', CHINOIKE_GAZE],
    ['Fūma', 'tenten', 'campo', FUMA_RETURN],
  ] as const)('oferece, ensina e salva a técnica de %s pelo instrutor certo', (clan, coach, location, id) => {
    const c = fresh();
    c.profile.clan = clan;
    expect(clanLesson(c)).toBeUndefined();
    c.rank = 'Genin'; c.era = 'classico';
    c.map = location;
    startAfternoon(c);
    expect(localClanLesson(c, 'neji')).toBeUndefined();
    expect(localClanLesson(c, coach)?.missing.length).toBeGreaterThan(0);
    Object.assign(c.stats, JUTSUS[id].requirements);
    const lesson = localClanLesson(c, coach)!;
    const { chakra, stamina } = c;
    expect(completeClanLesson(c, coach, 0.5)).toEqual({ passed: false, nightfall: false });
    expect(c.jutsus[id]).toBeUndefined();
    expect(c).toMatchObject({ chakra: chakra - lesson.chakra, stamina: stamina - lesson.stamina, actions: 2 });
    expect(completeClanLesson(c, coach, 0.75)?.passed).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(loaded.jutsus[id]).toBe(35);
    expect(completeClanLesson(loaded, coach, 1)).toBeUndefined();
  });
  it.each([['Kurama', 'kurenai'], ['Sarutobi', 'asuma']] as const)(
    'agenda a mentoria %s sem depender do sorteio da equipe', (clan, coach) => {
      const c = fresh();
      c.profile.clan = clan;
      c.map = 'campo'; c.era = 'classico'; c.rank = 'Genin';
      expect(npcAgenda(c, false, 0).some(npc => npc.id === coach)).toBe(false);
      expect(npcAgenda(c, false, 1)).toContainEqual(expect.objectContaining({ id: coach, map: 'campo' }));
    },
  );
  it('o Inuzuka escolhe um nome válido e mantém o vínculo depois de recarregar', () => {
    const c = fresh();
    c.profile.clan = 'Inuzuka';
    c.rank = 'Genin'; c.era = 'classico'; c.map = 'campo';
    Object.assign(c.stats, JUTSUS[INUZUKA_DASH].requirements);
    startAfternoon(c);
    expect(completeClanLesson(c, 'kiba', 1, 'fora da lista')).toBeUndefined();
    expect(c.actions).toBe(3);
    expect(completeClanLesson(c, 'kiba', 0.5, 'Sumi')?.passed).toBe(false);
    expect(inuzukaCompanion(c)).toBeUndefined();
    expect(completeClanLesson(c, 'kiba', 1, 'Kumo')?.passed).toBe(true);
    expect(inuzukaCompanion(c)).toEqual({ name: 'Kumo', bond: 20 });
    const loaded = decode(JSON.stringify(c));
    practiceWithCompanion(loaded, 3);
    expect(inuzukaCompanion(decode(JSON.stringify(loaded)))).toEqual({ name: 'Kumo', bond: 26 });
  });
  it('oferece um treino com ganho para cada atributo exibido na ficha', () => {
    const c = fresh();
    for (const stat of ACADEMY_STATS) {
      const drill = trainingFor(stat);
      expect(drill?.stats).toContain(stat);
      if (!drill) continue;
      const before = c.statXp[stat] + c.stats[stat];
      applyTraining(c, drill.stats, 0.75);
      expect(c.statXp[stat] + c.stats[stat]).toBeGreaterThan(before);
    }
  });

  it('encerra a Vida Genin antes de oferecer a prova de gelo, exige domínio e guarda a afinidade', () => {
    const c = fresh();
    c.profile.clan = 'Yuki';
    c.profile.element = 'Relâmpago';
    expect(yukiTrial(c).state).toBe('story');
    expect(awakenHyoton(c, 1)).toBe(false);
    c.rank = 'Genin'; c.era = 'classico';
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'ondas', 'patrulha-concluida': true });
    expect(awakenHyoton(c, 1)).toBe(false);
    c.flags['genin-etapa'] = 'concluida';
    c.stats.Ninjutsu = 2;
    expect(yukiTrial(c).state).toBe('stats');
    c.stats.Ninjutsu = 4; c.stats['Controle de chakra'] = 5;
    expect(yukiTrial(c).state).toBe('ready');
    expect(awakenHyoton(c, 0.59)).toBe(false);
    expect(awakenHyoton(c, 0.6)).toBe(true);
    const saved = decode(JSON.stringify(c));
    expect(saved.profile.element).toBe('Relâmpago');
    expect(saved.jutsus[HYOTON]).toBe(31);
    expect(yukiTrial(saved).state).toBe('known');
    expect(awakenHyoton(saved, 1)).toBe(false);
    const other = fresh();
    Object.assign(other, { rank: c.rank, era: c.era, flags: c.flags, stats: c.stats });
    expect(awakenHyoton(other, 1)).toBe(false);
  });

  it('reconhece Estilhaços de Gelo em saves antigos e salva a segunda técnica Yuki após uma nova prova', () => {
    const old = fresh();
    old.version = '0.5.44';
    old.profile.clan = 'Yuki';
    old.rank = 'Genin';
    old.era = 'classico';
    old.map = 'campo';
    Object.assign(old.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true });
    old.stats['Controle de chakra'] = 6;
    old.jutsus[HYOTON] = 54.9;
    startAfternoon(old);
    const c = decode(JSON.stringify(old));
    expect(yukiGuardTrial(c)?.missing).toEqual(['domínio de Estilhaços de Gelo 54/55%']);
    expect(attemptYukiGuard(c, 1)).toBeUndefined();
    applyTraining(c, JUTSUS[HYOTON].trains, 1, 0.2, HYOTON);
    expect(yukiGuardTrial(c)?.missing).toEqual([]);
    c.actions = 1;
    const chakra = c.chakra;
    expect(attemptYukiGuard(c, Infinity)).toBeUndefined();
    expect(c).toMatchObject({ actions: 1, chakra });
    expect(attemptYukiGuard(c, 0.6)).toEqual({ learned: false, nightfall: true });
    expect(c).toMatchObject({ actions: 0, period: 2, chakra: chakra - 8 });
    expect(c.jutsus[HYOTON_GUARD]).toBeUndefined();
    const loaded = decode(JSON.stringify(c));
    expect(attemptYukiGuard(loaded, 0.7)).toEqual({ learned: true, nightfall: false });
    expect(extraTrainingLeft(loaded)).toBe(1);
    expect(loaded.chakra).toBe(chakra - 16);
    const restored = decode(JSON.stringify(loaded));
    expect(restored.jutsus[HYOTON_GUARD]).toBe(35);
    expect(attemptYukiGuard(restored, 1)).toBeUndefined();
  });
});

describe('progressão', () => {
  it('custo cresce com o atributo e o treino sobe pontos', () => {
    expect(statCost(8)).toBeGreaterThan(statCost(2));
    const c = fresh();
    const before = c.stats.Força;
    train(c, 'Força', 5);
    expect(c.stats.Força).toBeGreaterThan(before);
  });
  it('domínio de técnica sobe com treino e para em 100', () => {
    const c = fresh();
    learn(c, 'bunshin');
    for (let i = 0; i < 60; i++) applyTraining(c, ['Ninjutsu'], 1, 0.9, 'bunshin');
    expect(c.jutsus.bunshin).toBeLessThanOrEqual(100);
    expect(c.jutsus.bunshin).toBeGreaterThan(80);
  });
});

describe('calendário', () => {
  it('a tarde tem três ações e vira noite', () => {
    const c = fresh();
    startAfternoon(c);
    expect(spendAction(c)).toBe(false);
    expect(spendAction(c)).toBe(false);
    expect(spendAction(c)).toBe(true);
    expect(c.period).toBe(2);
  });
  it('registra treino independente pelo dia que terminou e mantém apenas os registros recentes', () => {
    let c = fresh();
    const lee = c.npcs['rock-lee'];
    const tenten = c.npcs.tenten;
    const rival = c.npcs.sasuke;
    expect(lee.activityHistory).toBeUndefined();
    expect(rival.activityHistory).toBeUndefined();
    const baseline = { lee: lee.stats.Taijutsu, tenten: tenten.stats.Bukijutsu, kawarimi: rival.jutsus.kawarimi };
    c.xp = 5000;
    advanceNpcDay(c);
    advanceNpcDay(c);
    expect(lee.stats.Taijutsu).toBe(baseline.lee + 0.22);
    expect(tenten.stats.Bukijutsu).toBe(baseline.tenten + 0.23);
    expect(rival.jutsus.kawarimi).toBe(baseline.kawarimi + 1);
    expect(lee.activityHistory).toEqual([{ day: 1, kind: 'treino', focus: { stat: 'Taijutsu', gain: 0.22 } }]);
    sleep(c);
    for (let i = 0; i < 7; i++) sleep(c);
    c = decode(JSON.stringify(c));
    expect(c.npcs['rock-lee'].activityHistory?.map(entry => entry.day)).toEqual([8, 7, 6, 5]);
    expect(c.npcs.sasuke.jutsus.kawarimi).toBe(baseline.kawarimi + 8);
  });

  it('evita crescimento ilimitado e preserva atributos altos de jornadas já existentes', () => {
    const c = fresh();
    c.npcs['rock-lee'].stats.Taijutsu = 30;
    for (let i = 0; i < 80; i++) sleep(c);
    expect(c.npcs['rock-lee'].stats.Taijutsu).toBe(30);
    expect(c.npcs.tenten.stats.Bukijutsu).toBe(CHARACTERS.tenten.stats.Bukijutsu + 6);
    expect(c.npcs.sasuke.jutsus.kawarimi).toBe(100);
  });

  it('carrega saves sem histórico e valida a ordem de registros em jornadas importadas', () => {
    const c = fresh();
    c.version = '0.5.19';
    expect(decode(JSON.stringify(c)).npcs.tenten.activityHistory).toBeUndefined();
    c.npcs.tenten.activityHistory = [{ day: 2, kind: 'treino' }];
    expect(() => decode(JSON.stringify(c))).toThrow('Formato incompatível');
    c.npcs.tenten.activityHistory = [{ day: 1, kind: 'treino' }, { day: 1, kind: 'reparos' }];
    expect(() => decode(JSON.stringify(c))).toThrow('Formato incompatível');
  });

  it('dormir avança o dia, recupera e faz os NPCs treinarem', () => {
    const c = fresh();
    c.hp = 1;
    const sasuke = c.npcs.sasuke.stats.Taijutsu;
    sleep(c);
    expect(c.day).toBe(2);
    expect(c.hp).toBeGreaterThan(1);
    expect(c.npcs.sasuke.stats.Taijutsu).toBeGreaterThan(sasuke);
  });
});

describe('Técnicas que os NPCs praticam por conta própria', () => {
  it('mantém o repertório narrativo dos saves anteriores e usa o domínio acumulado', () => {
    let c = fresh();
    c.day = 14;
    c.era = 'classico';
    expect(npcTechniques(c, 'sasuke').gokakyu).toBe(70);
    expect(npcTechniques(c, 'naruto')['kage-bunshin']).toBeUndefined();
    sleep(c);
    expect(npcTechniques(c, 'sasuke').gokakyu).toBe(71.4);
    c.flags['naruto-kage-bunshin'] = true;
    expect(npcTechniques(c, 'naruto')['kage-bunshin']).toBe(85);
    sleep(c);
    c = decode(JSON.stringify(c));
    expect(npcTechniques(c, 'naruto')['kage-bunshin']).toBe(85.9);
    expect(npcTechniques(c, 'sasuke').gokakyu).toBe(72.8);
  });

  it('faz o treino de Neji desbloquear o Jūken e a IA usar a técnica perto do adversário', () => {
    let c = fresh();
    c.npcs.neji.stats.Percepção = 5.84;
    c.day = 12;
    sleep(c);
    expect(c.npcs.neji.stats.Percepção).toBe(6);
    expect(npcTechniques(c, 'neji')['juken-inicial']).toBeUndefined();
    c.era = 'classico';
    c.xp = 1000;
    sleep(c);
    c = decode(JSON.stringify(c));
    expect(npcTechniques(c, 'neji')['juken-inicial']).toBe(72);
    const player = makeFighter({ id: 'player', name: c.profile.name, role: 'player', stats: c.stats, jutsus: {} }, 0);
    const neji = makeFighter({ id: 'neji', name: 'Neji', role: 'player', stats: c.npcs.neji.stats,
      personality: CHARACTERS.neji.personality, jutsus: npcTechniques(c, 'neji') }, 1);
    const battle = startBattle(player, neji, 19, 0);
    expect(chooseAction(battle, 1, new Rng(19))).toEqual({ type: 'jutsu', id: 'juken-inicial' });
    battle.distance = 2;
    expect(chooseAction(battle, 1, new Rng(19))).not.toEqual({ type: 'jutsu', id: 'juken-inicial' });
  });
});

describe('Treinos de luta e conversas de revisão', () => {
  it('salva o adversário, o resultado e o foco da revisão, com ganho de técnica e vínculo uma vez', () => {
    let c = fresh();
    expect(sparringReview(c, 'shikamaru')).toBeUndefined();
    expect(recordSparring(c, 'shikamaru', 'vitoria', { kunai: 2, shuriken: 2, advance: 1 })).toBe(true);
    expect(recordSparring(c, 'shikamaru', 'derrota', {})).toBe(false);
    c = decode(JSON.stringify(c));
    expect(c.npcs.shikamaru.sparring).toMatchObject({ wins: 1, losses: 0, submissions: 0 });
    expect(sparringReview(c, 'shikamaru')?.last.focus).toBe('Bukijutsu');
    expect(finishSparringReview(c, 'shikamaru', 'tecnica')?.focus).toBe('Bukijutsu');
    expect(c.statXp.Bukijutsu).toBeCloseTo(0.35);
    expect(c.npcs.shikamaru.bond).toMatchObject({ respeito: 2, confianca: 2 });
    expect(finishSparringReview(c, 'shikamaru', 'tecnica')).toBeUndefined();
    c = decode(JSON.stringify(c));
    expect(sparringReview(c, 'shikamaru')).toBeUndefined();
    expect(c.npcs.shikamaru.sparring?.last.reviewed).toBe(true);
  });

  it('separa rendição de derrota e deixa a parceria influenciar apoio de equipe depois de uma luta concluída', () => {
    let c = fresh();
    c.flags.equipe = 'rock-lee,neji';
    const lee = c.npcs['rock-lee'];
    lee.bond.amizade = 18;
    lee.bond.confianca = 18;
    expect(friendlyBattleResult(false, 'yield')).toBe('rendicao');
    expect(recordSparring(c, 'rock-lee', 'rendicao', {})).toBe(true);
    expect(sparringReview(c, 'rock-lee')).toBeUndefined();
    expect(supportAffinity(c, 'rock-lee')).toBe(0);
    sleep(c);
    expect(recordSparring(c, 'rock-lee', 'derrota', { defend: 3 })).toBe(true);
    expect(sparringReview(c, 'rock-lee')?.last.focus).toBe('Resistência');
    expect(finishSparringReview(c, 'rock-lee', 'parceria')).toEqual({ points: 0 });
    expect(c.statXp.Resistência).toBe(0);
    expect(supportAffinity(c, 'rock-lee')).toBe(1);
    c = decode(JSON.stringify(c));
    expect(c.npcs['rock-lee'].sparring).toMatchObject({ wins: 0, losses: 1, submissions: 1 });
  });

  it('aceita saves antigos e rejeita um resultado com data futura', () => {
    const c = fresh();
    c.version = '0.5.21';
    expect(decode(JSON.stringify(c)).npcs.neji.sparring).toBeUndefined();
    expect(recordSparring(c, 'neji', 'derrota', {})).toBe(true);
    c.npcs.neji.sparring!.last.day = c.day + 1;
    expect(() => decode(JSON.stringify(c))).toThrow('Formato incompatível');
  });
});

describe('mundo dinâmico', () => {
  it('reconsulta a próxima cena quando uma mudança invalida um evento já oferecido', () => {
    const c = fresh();
    c.day = EXAM_DAY;
    c.flags['exame:naruto'] = 'reprovado';
    const sequence = eventsForPhase(c, 'night');
    const first = sequence.next().value;
    expect(first?.id).toBe('noite-do-pergaminho');
    const rng = c.rng;
    c.flags['exame:naruto'] = 'aprovado';
    expect(resolveEvent(c, first!, 'procurar')).toBeNull();
    expect(c.rng).toBe(rng);
    expect(c.events['noite-do-pergaminho']).toBeUndefined();
    const substitute = sequence.next().value;
    expect(substitute?.id).toBe('mizuki-sem-alvo');
    resolveEvent(c, substitute!);
    expect(sequence.next().done).toBe(true);
    c.flags['exame:naruto'] = 'reprovado';
    expect(dueEvents(c, 'night')).toEqual([]);
  });

  it('recusa opções incompatíveis e aplica a consequência de uma cena uma vez', () => {
    let c = fresh();
    c.day = EXAM_DAY;
    c.flags['exame:naruto'] = 'reprovado';
    const event = dueEvents(c, 'night').find(event => event.id === 'noite-do-pergaminho')!;
    expect(resolveEvent(c, event, 'avisar')).toBeNull();
    expect(c.events[event.id]).toBeUndefined();
    const reputation = c.reputation;
    expect(resolveEvent(c, event, 'procurar')).not.toBeNull();
    expect(c.reputation - reputation).toBe(5);
    c = decode(JSON.stringify(c));
    expect(resolveEvent(c, event, 'procurar')).toBeNull();
    expect(c.reputation - reputation).toBe(5);
  });


  it('promove colegas vivos na repescagem sem remontar a equipe nem repetir a prova ao recarregar', () => {
    let c = fresh('fiel', 7);
    c.day = CLASS_RETAKE_DAY - 1;
    c.rank = 'Genin';
    c.events['exame-colegas'] = 'canon';
    c.flags.equipe = 'player,sasuke,emi';
    c.flags['exame:sakura'] = 'reprovado';
    c.flags['exame:ino'] = 'reprovado';
    c.npcs.ino.alive = false;
    c.npcs.sakura.jutsus.bunshin = 100;
    c.npcs.sakura.stats['Controle de chakra'] = 20;
    expect(dueEvents(c, 'dawn').some(event => event.id === 'repescagem-colegas')).toBe(false);
    sleep(c);
    runDawn(c);
    c = decode(JSON.stringify(c));
    expect(c.npcs.sakura.rank).toBe('Genin');
    expect(c.flags['exame:sakura']).toBe('aprovado-repescagem');
    expect(npcGraduationLabel(c, 'sakura')).toBe('Aprovado na repescagem');
    expect(c.npcs.ino.rank).toBe('Estudante da Academia');
    expect(c.flags.equipe).toBe('player,sasuke,emi');
    expect(dueEvents(c, 'dawn').some(event => event.id === 'repescagem-colegas')).toBe(false);
  });

  it('encerra uma repescagem sem aprovados e permite que a campanha continue', () => {
    const c = fresh('fiel', 42);
    c.events['exame-colegas'] = 'canon';
    c.day = CLASS_RETAKE_DAY;
    c.flags['exame:naruto'] = 'reprovado';
    c.npcs.naruto.jutsus.bunshin = 0;
    runDawn(c);
    expect(c.events['repescagem-colegas']).toBe('sem-aprovacao');
    expect(npcGraduationLabel(c, 'naruto')).toBe('Continua na Academia');
    expect(dueEvents(c, 'dawn').some(event => event.id === 'repescagem-colegas')).toBe(false);
    sleep(c);
    expect(c.day).toBe(CLASS_RETAKE_DAY + 1);
  });

  it('forma equipe apenas com colegas disponíveis mesmo se houver menos de dois candidatos', () => {
    const c = fresh('alternativo', 29);
    c.day = EXAM_DAY + 1;
    c.rank = 'Genin';
    for (const id of CLASSMATES) {
      c.npcs[id].alive = id === 'ino';
      c.flags[`exame:${id}`] = 'aprovado';
    }
    runDawn(c);
    expect(teamMembers(c)).toEqual(['ino']);
    expect(geninStage(c)).toBe('encontro');
  });

  it('reconcilia a patente de um colega já aprovado em um save antigo', () => {
    const c = fresh();
    c.version = '0.5.21';
    c.flags['exame:naruto'] = 'aprovado-iruka';
    expect(c.npcs.naruto.rank).toBe('Estudante da Academia');
    expect(decode(JSON.stringify(c)).npcs.naruto.rank).toBe('Genin');
    c.npcs.naruto.alive = false;
    expect(decode(JSON.stringify(c)).npcs.naruto.rank).toBe('Estudante da Academia');
  });


  it('na fidelidade máxima Naruto reprova sem a influência do jogador e a noite do pergaminho acontece', () => {
    const c = fresh('fiel');
    c.day = EXAM_DAY;
    runDawn(c);
    expect(c.flags['exame:naruto']).toBe('reprovado');
    const night = dueEvents(c, 'night').map((e) => e.id);
    expect(night).toContain('noite-do-pergaminho');
    expect(night).not.toContain('mizuki-sem-alvo');
    resolveEvent(c, WORLD_EVENTS.find((e) => e.id === 'noite-do-pergaminho')!, 'ficar');
    expect(c.flags['naruto-kage-bunshin']).toBe(true);
    expect(c.flags['exame:naruto']).toBe('aprovado-iruka');
  });

  it('se Naruto treinou com o jogador e passou, o plano de Mizuki não é forçado', () => {
    const c = fresh('fiel');
    c.flags['treino-naruto'] = 4;
    c.npcs.naruto.jutsus.bunshin = 100;
    c.npcs.naruto.stats['Controle de chakra'] = 12;
    c.day = EXAM_DAY;
    runDawn(c);
    expect(c.flags['exame:naruto']).toBe('aprovado');
    const night = dueEvents(c, 'night').map((e) => e.id);
    expect(night).not.toContain('noite-do-pergaminho');
    for (const e of dueEvents(c, 'night')) resolveEvent(c, e);
    expect(c.flags['mizuki-oculto']).toBe(true);
    expect(c.flags['naruto-kage-bunshin']).toBe(false);
  });

  it('o jogador assume o lugar de Naruto na Equipe 7 quando ele não se forma', () => {
    const c = fresh();
    c.rank = 'Genin';
    c.day = EXAM_DAY + 1;
    Object.assign(c.flags, { 'exame:naruto': 'reprovado', 'exame:sasuke': 'aprovado', 'exame:sakura': 'aprovado' });
    const news = resolveEvent(c, WORLD_EVENTS.find((e) => e.id === 'formacao-equipes')!);
    expect(c.flags.equipe).toBe('player,sasuke,sakura');
    expect(news).toContain('Equipe 7');
  });

  it('avisar Iruka evita a pegadinha do monumento', () => {
    const c = fresh();
    c.flags.pegadinha = 'avisar';
    c.day = 7;
    runDawn(c);
    expect(c.events['pegadinha-monumento']).toBe('evitada');
    expect(c.npcs.iruka.bond.confianca).toBeGreaterThan(0);
  });
});


describe('Memorial de Konoha', () => {
  const ready = () => {
    const c = fresh();
    c.map = 'campo';
    c.rank = 'Genin';
    c.day = 18;
    c.period = 1;
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'relato-rank-d:patrulha-ordem': 12, 'ondas-partida': true, 'ondas-acampamento': true, equipe: 'sasuke,sakura', sensei: 'kakashi' });
    return c;
  };
  it('mostra apenas relatórios confirmados e preserva o resultado de cada rota', () => {
    expect(memorialRecords(fresh())).toEqual([]);
    const c = ready();
    c.flags['classico-final'] = 'partiu';
    expect(memorialRecords(c).map(({ id }) => id)).toEqual(['patrulha-ordem']);
    expect(memorialRecords(c)[0].day).toBe(12);
    c.flags['classico-invasao'] = 'evacuar';
    expect(memorialRecords(c)[1].detail).toContain('becos laterais');
    c.flags['classico-invasao'] = 'defender';
    expect(memorialRecords(c)[1].detail).toContain('corredor central');
    c.flags['vale-relato-entregue'] = true;
    expect(memorialRecords(c).map(({ id }) => id)).toEqual(['patrulha-ordem', 'evacuacao', 'vale']);
  });
  it('valida a retirada e entrega a recompensa uma vez após recarregar', () => {
    expect(startLegacy(fresh())).toBe(false);
    const c = ready();
    expect(readLegacyStone(c)).toBe(false);
    expect(startLegacy(c)).toBe(true);
    expect(startLegacy(c)).toBe(false);
    expect(recordLegacyPractice(c, 1, 'sakura')).toBe(false);
    expect(readLegacyStone(c)).toBe(true);
    expect(recordLegacyPractice(c, 0.44, 'sakura')).toBe(false);
    expect(recordLegacyPractice(c, NaN, 'sakura')).toBe(false);
    expect(recordLegacyPractice(c, 0.65, 'neji')).toBe(false);
    expect(recordLegacyPractice(c, 0.65, 'sakura')).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(legacyStage(loaded)).toBe('relato');
    const before = { ...loaded.npcs.sakura.bond };
    expect(finishLegacy(loaded)).toBe(true);
    expect(finishLegacy(loaded)).toBe(false);
    expect(loaded).toMatchObject({ xp: c.xp + 50, reputation: c.reputation + 2, actions: c.actions });
    expect(loaded.npcs.sakura.bond).toMatchObject({ respeito: before.respeito + 3, confianca: before.confianca + 4 });
    expect(legacyStage(decode(JSON.stringify(loaded)))).toBe('concluida');
  });
  it('encaixa visitas na rotina e suspende a missão durante a invasão ou a escolta', () => {
    const c = ready();
    expect(npcAgenda(c).find(npc => npc.id === 'maki')).toMatchObject(MEMORIAL_GUIDE);
    expect(startLegacy(c)).toBe(true);
    expect(npcAgenda(c, false, 2).find(npc => npc.id === 'maki')).toMatchObject(MEMORIAL_GUIDE);
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'invasao');
    expect(memorialOpen(c)).toBe(false);
    expect(readLegacyStone(c)).toBe(false);
    expect(npcAgenda(c).some(npc => npc.id === 'maki')).toBe(false);
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'gaara');
    expect(npcAgenda(c, false, 0).find(npc => npc.id === 'kakashi')).toMatchObject(MEMORIAL_VISITOR);
    c.flags['equipe-em-campo'] = 'gaara';
    expect(npcAgenda(c, false, 0).find(npc => npc.id === 'kakashi')?.map).toBe('suna');
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'akatsuki');
    c.flags['akatsuki-escolta'] = true;
    expect(memorialOpen(c)).toBe(false);
    c.flags['akatsuki-seguro'] = true;
    expect(readLegacyStone(c)).toBe(true);
  });
});


describe('Floresta de Konoha', () => {
  it('liga a entrada à clareira e às duas margens pelas duas pontes', () => {
    const walk = (point: { x: number; y: number }, skip?: (y: number) => boolean) => {
      const queue: [number, number][] = [[WOODS_ENTRY.x, WOODS_ENTRY.y]];
      const visited = new Set([queue[0].join(',')]);
      for (const [x, y] of queue) {
        if (Math.hypot(x - point.x, y - point.y) < 4) return true;
        for (const [dx, dy] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) {
          const px = x + dx, py = y + dy, key = `${px},${py}`;
          if (visited.has(key) || px < WOODS_BOUNDS.x || px > WOODS_BOUNDS.x + WOODS_BOUNDS.w
            || py < WOODS_BOUNDS.y || py > WOODS_BOUNDS.y + WOODS_BOUNDS.h
            || !onWoodsFloor(px, py) || (skip?.(py) && px >= 405 && px <= 465)
            || (px > SHELTER_WALL.x - 3 && px < SHELTER_WALL.x + SHELTER_WALL.w + 3
              && py > SHELTER_WALL.y - 1 && py < SHELTER_WALL.y + SHELTER_WALL.h + 1)) continue;
          visited.add(key);
          queue.push([px, py]);
        }
      }
      return false;
    };
    expect(walk({x: WOODS_EXIT.x + WOODS_EXIT.w, y: WOODS_ENTRY.y})).toBe(true);
    expect(walk(TRACKING_GLADE)).toBe(true);
    expect(walk(RANGER_SHELTER, y => y > 250)).toBe(true);
    expect(walk(RANGER_SHELTER, y => y < 200)).toBe(true);
    expect(walk(WOODS_MENTOR, y => y > 250)).toBe(true);
    expect(walk(WOODS_MENTOR, y => y < 200)).toBe(true);
    for (const herb of WOODS_HERBS) expect(walk(herb)).toBe(true);
    for (const point of [SUPPLY_MARK, SUPPLY_CACHE, ...RESIN_SITES, ...HYUGA_LOOKOUTS, HYUGA_WARD, UZUMAKI_MARK, UZUMAKI_VEIL,
      NARA_LOOKOUT, ...NARA_POSTS, ...YAMANAKA_LISTEN_POSTS, ...YAMANAKA_RETURN_POSTS, ABURAME_RETURN,
      ...ABURAME_ROUTES.flatMap(route => [route.launch, route.crossing]),
      ...INUZUKA_TRAILS.flatMap(trail => [trail.scent, trail.bank]),
      SENJU_LOAD, SENJU_SHELTER, ...SENJU_CROSSINGS.flatMap(bridge => [bridge, bridge.landing]),
      SARUTOBI_WINDSOCK, ...SARUTOBI_POSTS, SARUTOBI_BEACON]) {
      expect(onWoodsFloor(point.x, point.y)).toBe(true);
      expect(walk(point)).toBe(true);
    }
    expect(onWoodsFloor(441, 212)).toBe(false);
  });

  it('recupera um save antigo no trecho próximo quando o novo piso mudou de lugar', () => {
    expect(onWoodsFloor(284, 100)).toBe(false);
    const point = woodsRecoveryPoint(284, 100, onWoodsFloor);
    expect(onWoodsFloor(point.x, point.y)).toBe(true);
    expect(Math.hypot(point.x - 284, point.y - 100)).toBeLessThan(35);
    expect(woodsRecoveryPoint(443, 206, onWoodsFloor)).toEqual(WOODS_ENTRY);
  });

  it('salva as duas amostras e só entrega a recompensa uma vez', () => {
    const c = fresh();
    const herbs = WOODS_HERBS.map(({ id }) => id);
    c.map = 'hospital';
    c.period = 1;
    expect(startHerbMission(c)).toBe(false);
    c.flags['hospital-primeiros-cuidados'] = 'concluida';
    expect(startHerbMission(c)).toBe(true);
    expect(gatherWoodsHerb(c, herbs[0])).toBe(false);
    expect(finishHerbMission(c)).toBe(false);
    c.map = 'bosque';
    expect(gatherWoodsHerb(c, herbs[1])).toBe(true);
    const saved = decode(JSON.stringify(c));
    expect(saved.map).toBe('bosque');
    expect(gatherWoodsHerb(saved, herbs[1])).toBe(false);
    expect(gatherWoodsHerb(saved, herbs[0])).toBe(true);
    expect(herbMission(saved)).toBe('entrega');
    expect(finishHerbMission(saved)).toBe(false);
    saved.map = 'hospital';
    saved.period = 2;
    expect(finishHerbMission(saved)).toBe(false);
    saved.period = 0;
    expect(finishHerbMission(saved)).toBe(true);
    expect(finishHerbMission(saved)).toBe(false);
    expect(saved).toMatchObject({ xp: c.xp + 55, ryo: c.ryo + 40, actions: c.actions, inventory: { [WOODS_COMPRESS.id]: 2 } });
    expect(useWoodsCompress(saved)).toBe(0);
    saved.hp = maxVitals(saved.stats).hp - 7;
    expect(useWoodsCompress(saved)).toBe(7);
    expect(saved.inventory[WOODS_COMPRESS.id]).toBe(1);
    expect(saved.hp).toBe(maxVitals(saved.stats).hp);
    expect(useWoodsCompress(saved)).toBe(0);
    expect(herbMission(decode(JSON.stringify(saved)))).toBe('concluida');
  });

  it('suspende a coleta durante a evacuação e a escolta, e mantém as rotinas da equipe', () => {
    const c = fresh();
    c.map = 'hospital';
    c.rank = 'Genin';
    c.day = 19;
    c.period = 1;
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'ondas-partida': true, 'hospital-primeiros-cuidados': 'concluida',
      'classico-capitulo': 11, equipe: 'sasuke,sakura' });
    expect(startHerbMission(c)).toBe(true);
    c.map = 'bosque';
    expect(npcAgenda(c).find(npc => npc.id === 'tenten')).toMatchObject(WOODS_TENTEN);
    c.flags.equipe = 'tenten,sakura';
    expect(npcAgenda(c).find(npc => npc.id === 'tenten')?.map).not.toBe('bosque');
    c.flags['classico-capitulo'] = 10;
    expect(woodsPatrolClosed(c)).toBe(true);
    expect(gatherWoodsHerb(c, WOODS_HERBS[0].id)).toBe(false);
    c.flags['classico-capitulo'] = 13;
    c.flags['akatsuki-escolta'] = true;
    expect(woodsPatrolClosed(c)).toBe(true);
    c.flags['akatsuki-seguro'] = true;
    expect(gatherWoodsHerb(c, WOODS_HERBS[0].id)).toBe(true);
  });
});


describe('O Shinobi Desaparecido', () => {
  const ready = () => {
    const c = fresh();
    c.map = 'torre'; c.rank = 'Genin';
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true });
    return c;
  };
  const beforeEncounter = () => {
    const c = ready();
    expect(startWoodsSearch(c)).toBe(true);
    c.map = 'bosque';
    for (const clue of SEARCH_CLUES) expect(recordSearchClue(c, clue.id)).toBe(true);
    return c;
  };
  it('abre a busca após a patrulha e revela o encontro só depois das duas pistas', () => {
    expect(startWoodsSearch(fresh())).toBe(false);
    const c = ready();
    expect(startWoodsSearch(c)).toBe(true);
    expect(startWoodsSearch(c)).toBe(false);
    expect(recordSearchClue(c, SEARCH_CLUES[0].id)).toBe(false);
    c.map = 'bosque';
    expect(woodsSearchSpots(c)).toEqual(SEARCH_CLUES);
    expect(startWoodsEscort(c)).toBe(false);
    expect(recordSearchClue(c, SEARCH_CLUES[1].id)).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(woodsSearchSpots(loaded)).toEqual([SEARCH_CLUES[0]]);
    expect(recordSearchClue(loaded, SEARCH_CLUES[1].id)).toBe(false);
    expect(recordSearchClue(loaded, SEARCH_CLUES[0].id)).toBe(true);
    expect(woodsSearchSpots(loaded)).toEqual([SEARCH_THREAT]);
  });
  it('mantém a missão reabrível depois de render-se ou falhar na distração', () => {
    const c = beforeEncounter();
    expect(passWoodsThreat(c, { kind: 'enfrentou', won: false })).toBe(false);
    expect(passWoodsThreat(c, { kind: 'despistou', score: 0.49 })).toBe(false);
    expect(passWoodsThreat(c, { kind: 'despistou', score: Infinity })).toBe(false);
    expect(woodsSearch(c)).toBe('abordagem');
    expect(passWoodsThreat(c, { kind: 'enfrentou', won: true })).toBe(true);
    expect(woodsSearchSpots(c)).toEqual([SEARCH_IORI]);
  });
  it('liga a mentoria Hyūga ao reconhecimento e exige percorrer a rota descoberta', () => {
    let c = beforeEncounter();
    c.era = 'classico';
    c.profile.clan = 'Hyūga';
    c.map = 'campo';
    startAfternoon(c);
    expect(byakuganLesson(c)).toBeUndefined();
    c.jutsus['juken-inicial'] = 44.9;
    expect(byakuganLesson(c)?.ready).toBe(false);
    expect(completeByakuganLesson(c, 1)).toBeUndefined();
    c.jutsus['juken-inicial'] = 45;
    const { actions, chakra } = c;
    expect(completeByakuganLesson(c, Infinity)).toBeUndefined();
    expect(completeByakuganLesson(c, 0.5)).toEqual({ passed: false, nightfall: false });
    expect(c).toMatchObject({ actions: actions - 1, chakra: chakra - 6 });
    expect(knowsByakuganScan(c)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(completeByakuganLesson(c, 0.75)?.passed).toBe(true);
    expect(byakuganLesson(c)).toBeUndefined();
    c.map = 'bosque'; c.x = SEARCH_THREAT.x; c.y = SEARCH_THREAT.y;
    expect(woodsSearchSpots(c)).toEqual([SEARCH_THREAT]);
    expect(passWoodsThreat(c, { kind: 'contornou' })).toBe(false);
    c.chakra = 4;
    expect(scoutWoodsThreat(c)).toBe(false);
    c.chakra = 8;
    c.x = SEARCH_BYPASS.x;
    expect(scoutWoodsThreat(c)).toBe(false);
    c.x = SEARCH_THREAT.x;
    c.profile.clan = 'Uchiha';
    expect(scoutWoodsThreat(c)).toBe(false);
    c.profile.clan = 'Hyūga';
    expect(scoutWoodsThreat(c)).toBe(true);
    expect(scoutWoodsThreat(c)).toBe(false);
    expect(c.chakra).toBe(3);
    c = decode(JSON.stringify(c));
    expect(woodsSearchSpots(c)).toEqual([SEARCH_THREAT, SEARCH_BYPASS]);
    expect(passWoodsThreat(c, { kind: 'contornou' })).toBe(false);
    c.x = SEARCH_BYPASS.x; c.y = SEARCH_BYPASS.y;
    expect(passWoodsThreat(c, { kind: 'contornou' })).toBe(true);
    expect(woodsSearchSpots(c)).toEqual([SEARCH_IORI]);
    expect(startWoodsEscort(c)).toBe(true);
    c.x = WOODS_EXIT.x + WOODS_EXIT.w; c.y = WOODS_ENTRY.y;
    expect(finishWoodsEscort(c)).toBe(true);
    c.map = 'torre';
    expect(finishWoodsSearch(c)).toBe(true);
    expect(finishWoodsSearch(c)).toBe(false);
    expect(c.log.some(line => line.text.includes('evitou um confronto'))).toBe(true);
  });
  it('salva a escolta, exige chegar à saída e valida a recompensa única', () => {
    const c = beforeEncounter();
    expect(passWoodsThreat(c, { kind: 'despistou', score: 0.75 })).toBe(true);
    expect(startWoodsEscort(c)).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(woodsSearch(loaded)).toBe('escolta');
    loaded.x = SEARCH_IORI.x; loaded.y = SEARCH_IORI.y;
    expect(finishWoodsEscort(loaded)).toBe(false);
    loaded.x = WOODS_EXIT.x + WOODS_EXIT.w; loaded.y = WOODS_ENTRY.y;
    expect(finishWoodsEscort(loaded)).toBe(true);
    expect(finishWoodsSearch(loaded)).toBe(false);
    loaded.map = 'torre';
    expect(finishWoodsSearch(loaded)).toBe(true);
    expect(finishWoodsSearch(loaded)).toBe(false);
    expect(loaded).toMatchObject({ xp: c.xp + 90, ryo: c.ryo + 80, reputation: c.reputation + 3,
      inventory: { [TRACKING_SCROLL.id]: 1 }, actions: c.actions });
    expect(woodsSearch(decode(JSON.stringify(loaded)))).toBe('concluida');
  });
  it('mantém as pistas e os personagens no piso da Floresta de Konoha', () => {
    for (const { x, y } of [...SEARCH_CLUES, SEARCH_IORI, SEARCH_THREAT, SEARCH_BYPASS]) {
      expect(onWoodsFloor(x, y)).toBe(true);
    }
  });
});

describe('A assinatura na margem', () => {
  function eligible() {
    const c = fresh();
    Object.assign(c, { version: '0.5.50', map: 'torre', era: 'classico', rank: 'Genin', period: 1 });
    c.profile.clan = 'Uchiha';
    Object.assign(c.flags, { 'genin-etapa': 'concluida', 'academia-concluida': true, 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 11 });
    return c;
  }

  function inspect(c: Campaign, clue: typeof UCHIHA_CLUES[number]) {
    Object.assign(c, { x: clue.x, y: clue.y, map: clue.map });
    return recordUchihaClue(c, clue.id);
  }

  it('oferece a investigação na Torre após o alarme e mantém as pistas separadas das missões principais', () => {
    const c = eligible();
    const [memorial, woods] = UCHIHA_CLUES;
    expect(onWoodsFloor(woods.x, woods.y)).toBe(true);
    c.flags['classico-capitulo'] = 10;
    expect(beginUchihaRecord(c)).toBe(false);
    c.flags['classico-capitulo'] = 11;
    c.profile.clan = 'Nara';
    expect(offerUchihaRecord(c)).toBe(false);
    c.profile.clan = 'Uchiha';
    expect(uchihaClueSpots(c, 'campo')).toEqual([]);
    expect(offerUchihaRecord(c)).toBe(true);
    expect(beginUchihaRecord(c)).toBe(true);
    expect(uchihaClueSpots(c, 'campo')).toEqual([memorial]);
    c.map = 'campo';
    expect(recordUchihaClue(c, memorial.id)).toBe(false);
    expect(inspect(c, woods)).toBe(true);
    const saved = decode(JSON.stringify(c));
    expect(uchihaRecordNotes(saved)).toEqual([woods]);
    expect(uchihaClueSpots(saved, 'bosque')).toEqual([]);
    expect(saved.flags['classico-capitulo']).toBe(11);
    expect(saved.actions).toBe(c.actions);
    expect(inspect(saved, memorial)).toBe(true);
    expect(compareUchihaRecord(saved, 'antes', 'abrigo')).toBe(false);
    saved.map = 'torre';
    expect(compareUchihaRecord(saved, 'depois', 'abrigo')).toBe(false);
    expect(compareUchihaRecord(saved, 'antes', 'distrito')).toBe(false);
    expect(uchihaRecordStage(saved)).toBe('pistas');
    expect(uchihaRecordLabel(saved)).toContain('Leve as duas anotações');
    expect(compareUchihaRecord(saved, 'antes', 'abrigo')).toBe(true);
  });

  it.each(['reservado', 'arquivo'] as const)('salva a escolha %s, paga uma vez e abre uma técnica treinável', result => {
    let c = eligible();
    expect(beginUchihaRecord(c)).toBe(true);
    for (const clue of UCHIHA_CLUES) expect(inspect(c, clue)).toBe(true);
    c.map = 'torre';
    expect(compareUchihaRecord(c, 'antes', 'abrigo')).toBe(true);
    c = decode(JSON.stringify(c));
    expect(uchihaRecordStage(c)).toBe('registro');
    expect(watchfireTrial(c)).toBeUndefined();
    const { xp, ryo } = c;
    expect(finishUchihaRecord(c, '')).toBe(false);
    expect(finishUchihaRecord(c, result)).toBe(true);
    expect(finishUchihaRecord(c, result)).toBe(false);
    expect(c).toMatchObject({ xp: xp + UCHIHA_RECORD_REWARD.xp, ryo: ryo + UCHIHA_RECORD_REWARD.ryo });
    c = decode(JSON.stringify(c));
    expect(uchihaRecordPlacement(c)).toBe(result);
    expect(watchfireTrial(c)?.technique.id).toBe(UCHIHA_WATCHFIRE);
    expect(attemptWatchfire(c, 1)).toBeUndefined();
    c.map = 'campo';
    c.chakra = 30;
    expect(attemptWatchfire(c, 1)).toBeUndefined();
    Object.assign(c.stats, JUTSUS[UCHIHA_WATCHFIRE].requirements);
    c.actions = 1;
    expect(attemptWatchfire(c, 0.6)).toEqual({ passed: false, nightfall: true });
    expect(c.chakra).toBe(21);
    expect(attemptWatchfire(c, 0.75)).toEqual({ passed: true, nightfall: false });
    expect(extraTrainingLeft(c)).toBe(1);
    expect(decode(JSON.stringify(c)).jutsus[UCHIHA_WATCHFIRE]).toBe(30);
    expect(watchfireTrial(c)).toBeUndefined();
  });
});

describe('Mentoria opcional na Floresta de Konoha', () => {
  const ready = () => {
    const c = fresh();
    Object.assign(c, { map: 'bosque', era: 'classico', period: 1, rank: 'Genin', x: WOODS_MENTOR.x, y: WOODS_MENTOR.y });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true, 'ondas-partida': true,
      'ondas-acampamento': true, 'bosque-iori': 'concluida' });
    return c;
  };

  it('mantém o encontro fora do Diário até a descoberta e respeita a ronda, a tarde e o lugar', () => {
    const c = ready();
    expect(woodsMentorshipLabel(c)).toBeUndefined();
    c.flags['bosque-iori'] = 'relato';
    expect(woodsMentorPresent(c)).toBe(false);
    c.flags['bosque-iori'] = 'concluida';
    c.period = 0;
    expect(startWoodsMentorship(c)).toBe(false);
    c.period = 1;
    c.flags['classico-capitulo'] = 10;
    expect(woodsMentorPresent(c)).toBe(false);
    delete c.flags['classico-capitulo'];
    expect(woodsMentorPresent(c)).toBe(true);
    c.x = WOODS_ENTRY.x;
    expect(startWoodsMentorship(c)).toBe(false);
    c.x = WOODS_MENTOR.x;
    expect(startWoodsMentorship(c)).toBe(true);
    expect(woodsMentorshipLabel(c)).toContain('Leitura de rastros');
  });

  it('preserva a leitura após recarregar e permite retomar no dia seguinte à última ação', () => {
    const c = ready();
    c.actions = 1;
    const chakra = c.chakra, xp = c.xp;
    expect(attemptWoodsSubstitution(c, 1)).toBeUndefined();
    expect(startWoodsMentorship(c)).toBe(true);
    expect(passWoodsObservation(c, NaN)).toBe(false);
    expect(passWoodsObservation(c, 0.5)).toBe(false);
    expect(passWoodsObservation(c, 0.75)).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(woodsMentorship(loaded)).toBe('substituicao');
    expect(loaded).toMatchObject({ actions: 1, chakra, xp });
    loaded.chakra = 4;
    expect(attemptWoodsSubstitution(loaded, 1)).toBeUndefined();
    loaded.chakra = chakra;
    expect(attemptWoodsSubstitution(loaded, 0.59)).toEqual({ passed: false, nightfall: true });
    expect(loaded).toMatchObject({ actions: 0, period: 2, chakra: chakra - 5, xp });
    expect(woodsMentorPresent(loaded)).toBe(false);
    expect(woodsMentorship(loaded)).toBe('substituicao');
    sleep(loaded);
    startAfternoon(loaded);
    expect(attemptWoodsSubstitution(loaded, 0.6)).toMatchObject({ passed: true });
  });

  it('ensina a substituição uma vez e disponibiliza a defesa no combate de um save recarregado', () => {
    const c = ready();
    const xp = c.xp;
    expect(startWoodsMentorship(c)).toBe(true);
    expect(passWoodsObservation(c, 1)).toBe(true);
    expect(attemptWoodsSubstitution(c, 1)).toMatchObject({ passed: true, learned: true, mastery: 30 });
    const loaded = decode(JSON.stringify(c));
    expect(woodsMentorshipLabel(loaded)).toContain('Concluída');
    expect(attemptWoodsSubstitution(loaded, 1)).toBeUndefined();
    expect(loaded.xp).toBe(xp + 45);

    const player = makeFighter({ id: 'p', name: loaded.profile.name, role: 'player', stats: loaded.stats, jutsus: loaded.jutsus }, 0);
    const opponent = makeFighter({ id: 'parceiro', name: 'Parceiro', role: 'gen', stats: loaded.stats, jutsus: {} }, 1);
    const fight = startBattle(player, opponent, 1, 0);
    const move = { type: 'jutsu', id: 'kawarimi' } as const;
    expect(available(fight, 0).find(({ action }) => action.type === 'jutsu' && action.id === move.id)).toMatchObject({ ok: true });
    resolveRound(fight, [move, { type: 'defend' }]);
    expect(player.status.substitution).toBe(true);
  });

  it('aprimora a técnica conhecida, respeita o teto e não baixa o domínio', () => {
    for (const [before, after] of [[65, 76], [99, 100], [100, 100]]) {
      const c = ready();
      c.jutsus.kawarimi = before;
      expect(startWoodsMentorship(c)).toBe(true);
      expect(passWoodsObservation(c, 1)).toBe(true);
      expect(attemptWoodsSubstitution(c, 1)).toMatchObject({ passed: true, learned: false, mastery: after });
    }
  });
});



describe('Reserva da patrulha', () => {
  const ready = () => {
    const c = fresh();
    Object.assign(c, { map: 'bosque', era: 'classico', period: 1, rank: 'Genin', day: 19 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'ondas-partida': true, 'classico-capitulo': 11, 'hospital-canteiro': 'concluida' });
    return c;
  };

  it('revela a caixa só depois de examinar o marco e salva a descoberta', () => {
    const c = ready();
    expect(woodsSupplyLabel(c)).toBeUndefined();
    delete c.flags['hospital-canteiro'];
    expect(woodsSupplySpots(c)).toEqual([]);
    c.flags['hospital-canteiro'] = 'concluida';
    expect(woodsSupplySpots(c)).toEqual([SUPPLY_MARK]);
    expect(inspectWoodsSupply(c, SUPPLY_MARK.id)).toBe(false);
    c.x = SUPPLY_CACHE.x; c.y = SUPPLY_CACHE.y;
    expect(inspectWoodsSupply(c, SUPPLY_CACHE.id)).toBe(false);
    c.x = SUPPLY_MARK.x; c.y = SUPPLY_MARK.y;
    expect(inspectWoodsSupply(c, SUPPLY_MARK.id)).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(woodsSupply(loaded)).toBe('busca');
    expect(woodsSupplySpots(loaded)).toEqual([SUPPLY_MARK, SUPPLY_CACHE]);
    loaded.x = SUPPLY_CACHE.x; loaded.y = SUPPLY_CACHE.y;
    expect(inspectWoodsSupply(loaded, SUPPLY_CACHE.id)).toBe(true);
    expect(woodsSupply(loaded)).toBe('relato');
    expect(woodsSupplySpots(loaded)).toEqual([]);
    expect(inspectWoodsSupply(loaded, SUPPLY_CACHE.id)).toBe(false);
  });

  it('registra a ficha uma vez e respeita o plantão da recepção', () => {
    const c = ready();
    c.flags['bosque-reserva'] = 'relato';
    const xp = c.xp;
    expect(deliverWoodsSupply(c)).toBe(false);
    c.map = 'hospital'; c.period = 2;
    expect(deliverWoodsSupply(c)).toBe(false);
    c.period = 0;
    expect(deliverWoodsSupply(c)).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(deliverWoodsSupply(loaded)).toBe(false);
    expect(woodsSupply(loaded)).toBe('concluida');
    expect(loaded.xp).toBe(xp + 35);
    expect(loaded.inventory[WOODS_COMPRESS.id]).toBe(1);
  });

  it('renova cada ponto em outro dia e desconta a resina para obter uma compressa utilizável', () => {
    const c = ready();
    c.flags['bosque-reserva'] = 'concluida';
    const [north, east] = RESIN_SITES;
    c.x = north.x; c.y = north.y;
    expect(inspectWoodsSupply(c, north.id)).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(woodsSupplySpots(loaded)).toEqual([east]);
    expect(inspectWoodsSupply(loaded, north.id)).toBe(false);
    loaded.x = east.x; loaded.y = east.y;
    expect(inspectWoodsSupply(loaded, east.id)).toBe(true);
    expect(woodsSupplySpots(loaded)).toEqual([]);
    expect(exchangeWoodsResin(loaded)).toBe(false);
    loaded.map = 'hospital';
    expect(exchangeWoodsResin(loaded)).toBe(true);
    expect(exchangeWoodsResin(loaded)).toBe(false);
    expect(loaded.inventory[WOODS_RESIN.id]).toBe(0);
    loaded.hp = maxVitals(loaded.stats).hp - 7;
    expect(useWoodsCompress(loaded)).toBe(7);
    loaded.map = 'bosque';
    sleep(loaded);
    expect(woodsSupplySpots(loaded)).toEqual(RESIN_SITES);
  });

  it('suspende a busca e a coleta enquanto a patrulha fecha a trilha', () => {
    const c = ready();
    c.flags['classico-capitulo'] = 10;
    expect(woodsSupplySpots(c)).toEqual([]);
    c.flags['bosque-reserva'] = 'concluida';
    const site = RESIN_SITES[0];
    c.x = site.x; c.y = site.y;
    expect(inspectWoodsSupply(c, site.id)).toBe(false);
    c.flags['classico-capitulo'] = 11;
    expect(inspectWoodsSupply(c, site.id)).toBe(true);
  });
});


describe('Cisterna da patrulha', () => {
  const inside = () => {
    const c = fresh();
    Object.assign(c, { map: 'cisterna', x: CISTERN_ENTRY.x, y: CISTERN_ENTRY.y, day: 19 });
    c.seen.push('cisterna');
    return c;
  };

  it('tem entrada e retorno no piso da floresta, e saída alcançável com a passagem fechada ou aberta', () => {
    expect(onWoodsFloor(CISTERN_MOUTH.x, CISTERN_MOUTH.y)).toBe(true);
    expect(onWoodsFloor(CISTERN_RETURN.x, CISTERN_RETURN.y)).toBe(true);
    const reachable = (drained: boolean) => {
      const key = (x: number, y: number) => y * CISTERN_SIZE.w + x;
      const queue: [number, number][] = [[CISTERN_ENTRY.x, CISTERN_ENTRY.y]];
      const visited = new Set([key(CISTERN_ENTRY.x, CISTERN_ENTRY.y)]);
      for (const [x, y] of queue) {
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx, ny = y + dy, next = key(nx, ny);
          if (visited.has(next) || !onCisternFloor(nx, ny, drained)) continue;
          visited.add(next);
          queue.push([nx, ny]);
        }
      }
      return ({ x, y }: { x: number; y: number }) => visited.has(key(x, y));
    };
    const exit = { x: CISTERN_ENTRY.x, y: CISTERN_EXIT.y + 1 };
    const flooded = reachable(false);
    for (const point of [CISTERN_DRAIN, CISTERN_TABLET, CISTERN_WHEEL, exit]) expect(flooded(point)).toBe(true);
    expect(flooded(CISTERN_RECORD)).toBe(false);
    expect(flooded(CISTERN_REST)).toBe(false);
    const drained = reachable(true);
    for (const point of [CISTERN_RECORD, CISTERN_REST, exit]) expect(drained(point)).toBe(true);
  });

  it('guarda a descoberta para a exploração e impede o acesso durante uma escolta ativa', () => {
    const c = fresh();
    Object.assign(c, { map: 'bosque', x: CISTERN_MOUTH.x, y: CISTERN_MOUTH.y });
    expect(canEnterCistern(c)).toBe(false);
    expect(cisternJournal(c)).toBeUndefined();
    c.flags['bosque-reserva'] = 'concluida';
    expect(canEnterCistern(c)).toBe(true);
    c.flags['bosque-iori'] = 'escolta';
    expect(canEnterCistern(c)).toBe(false);
  });

  it('exige abrir a comporta primeiro e mantém as duas mudanças após recarregar', () => {
    const c = inside();
    c.x = CISTERN_WHEEL.x; c.y = CISTERN_WHEEL.y;
    expect(lowerCisternWater(c)).toBe(false);
    expect(openCisternDrain(c)).toBe(false);
    c.x = CISTERN_DRAIN.x; c.y = CISTERN_DRAIN.y;
    expect(openCisternDrain(c)).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(cisternDrainOpen(loaded)).toBe(true);
    expect(cisternDrained(loaded)).toBe(false);
    expect(openCisternDrain(loaded)).toBe(false);
    loaded.x = CISTERN_WHEEL.x; loaded.y = CISTERN_WHEEL.y;
    expect(lowerCisternWater(loaded)).toBe(true);
    expect(lowerCisternWater(loaded)).toBe(false);
    expect(cisternDrained(decode(JSON.stringify(loaded)))).toBe(true);
  });

  it('paga o registro uma vez e oferece descanso diário sem consumir ação ou curar PV e CH', () => {
    const c = inside();
    c.x = CISTERN_RECORD.x; c.y = CISTERN_RECORD.y;
    expect(readCisternRecord(c)).toBe(false);
    c.flags['cisterna-galeria-seca'] = true;
    const xp = c.xp;
    expect(readCisternRecord(c)).toBe(true);
    const loaded = decode(JSON.stringify(c));
    expect(readCisternRecord(loaded)).toBe(false);
    expect(loaded.xp).toBe(xp + 45);
    loaded.x = CISTERN_REST.x; loaded.y = CISTERN_REST.y;
    expect(restInCistern(loaded)).toBe(0);
    loaded.stamina = 4;
    const otherVitals = { hp: loaded.hp, chakra: loaded.chakra, actions: loaded.actions, period: loaded.period };
    expect(restInCistern(loaded)).toBe(12);
    expect(loaded).toMatchObject({ stamina: 16, ...otherVitals });
    const rested = decode(JSON.stringify(loaded));
    expect(restInCistern(rested)).toBe(0);
    sleep(rested);
    rested.stamina = maxVitals(rested.stats).stamina - 4;
    expect(restInCistern(rested)).toBe(4);
  });
});
