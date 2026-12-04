import { CHINOIKE_ROOM_BOOK, CHINOIKE_ROOM_MAP, CHINOIKE_ROOM_PLATE, mirrorPlateMark } from '../src/data/chinoike-room';
import { CHINOIKE_ROOM_COSTS, chinoikeRoomTrial, finishChinoikeRoom, printChinoikeRoomPlate,
  startChinoikeRoom, stopChinoikeRoom } from '../src/systems/chinoike-room';
import { KURAMA_ROOM_BELLS, KURAMA_ROOM_BOOK, KURAMA_ROOM_KURENAI, KURAMA_ROOM_MAP } from '../src/data/kurama-room';
import { finishKuramaRoom, kuramaRoomDone, kuramaRoomKurenai, kuramaRoomTrial, recordKuramaRoomRound, startKuramaRoom } from '../src/systems/kurama-room';
import { KAGUYA_DRILL_MAP, KAGUYA_DRILL_RACK, KAGUYA_DRILL_REST, braceSide } from '../src/data/kaguya-drill';
import { braceKaguyaDrill, finishKaguyaDrill, kaguyaDrill, kaguyaDrillCarrying, kaguyaDrillDone, kaguyaDrillProgress,
  startKaguyaDrill, stopKaguyaDrill } from '../src/systems/kaguya-drill';
import { CISTERN_FLOW_RACK, CISTERN_FLOW_WEIR } from '../src/data/cistern-flow';
import { alignCisternFlow, cisternFlowDone, cisternFlowTrial, finishCisternFlow, startCisternFlow, stopCisternFlow } from '../src/systems/cistern-flow';
import { SEARCH_BYPASS, SEARCH_CLUES, SEARCH_IORI, SEARCH_THREAT, TRACKING_SCROLL } from '../src/data/woods-search';
import { CISTERN_DRAIN, CISTERN_ENTRY, CISTERN_EXIT, CISTERN_MOUTH, CISTERN_RECORD, CISTERN_REST, CISTERN_RETURN,
  CISTERN_SIZE, CISTERN_TABLET, CISTERN_WHEEL, HOZUKI_GALLERY, HOZUKI_SLIT, onCisternFloor } from '../src/data/woods-cistern';
import { HOZUKI_CISTERN_COST, canEnterCistern, cisternDrained, cisternDrainOpen, cisternJournal, lowerCisternWater,
  finishHozukiCistern, hozukiCisternSpots, hozukiCisternStage, hozukiRecovery, openCisternDrain,
  readCisternRecord, recoverHozukiCylinder, restInCistern, startHozukiCistern } from '../src/systems/woods-cistern';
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
import { cisternFlowGuide, aburameGardenGuide, akimichiPavilionGuide, clanGuide, flowerShopGuide, inuzukaYardGuide, naraGroundsGuide, residenceGuide, sarutobiPostGuide, sealRoomGuide, senjuAnnexGuide, taijutsuGuide, uchihaCourtyardGuide } from '../src/systems/clan-guide';
import { BOUQUETS, YAMANAKA_INO, YAMANAKA_SHOP, YAMANAKA_TABLE } from '../src/data/yamanaka-shop';
import {
  FLOWER_REWARD, FLOWER_TRUST, deliverFlowerOrder, flowerOrder, flowerShopSpots, flowerShopStage, inoAtFlowerShop,
  packFlowerOrder, startFlowerOrder, visitFlowerShop,
} from '../src/systems/yamanaka-shop';
import { NARA_SHELTER_WALL, NARA_TRAILS, NARA_WARDEN } from '../src/data/nara-grounds';
import {
  NARA_GROUNDS, NARA_GROUNDS_TRUST, NARA_ROUTE_COST, NARA_ROUTE_REWARD, finishNaraGrounds, markNaraRoute,
  meetNaraWarden, naraGroundsSpots, naraGroundsStage, naraMarkedTrail, naraSafeTrail, naraTrailReads, observeNaraTrail, startNaraGrounds,
} from '../src/systems/nara-grounds';
import {
  HYUGA_FAMILY_NOTES, HYUGA_FLOOR_MARKS, HYUGA_GATE, HYUGA_HOST, HYUGA_RESIDENCE_BOUNDS, HYUGA_RESIDENCE_WALLS, onHyugaResidenceFloor,
} from '../src/data/hyuga-residence';
import {
  HYUGA_FLOOR_COST, HYUGA_INVITATION_TRUST, completeHyugaFloorPractice, hyugaFloorPractice, hyugaHallOpen,
  hyugaResidenceAccess, hyugaResidenceSpots, readHyugaFamilyNotes,
} from '../src/systems/hyuga-residence';
import { CLAN_NAMES } from '../src/data/clans';
import { AKIMICHI_BLOCK, AKIMICHI_CART, AKIMICHI_LOG, AKIMICHI_WEDGE, onAkimichiBlockedTrail } from '../src/data/akimichi-trail';
import {
  AKIMICHI_TRAIL_COST, AKIMICHI_TRAIL_REWARD, akimichiLogBlocking, akimichiTrailMethod, akimichiTrailSpots,
  akimichiTrailStage, canClearAkimichiLog, clearAkimichiLog, collectAkimichiWedge, finishAkimichiTrail,
  inspectAkimichiCart, planAkimichiWedge, startAkimichiTrail,
} from '../src/systems/akimichi-trail';
import { YUKI_ROOM_BANK, YUKI_ROOM_BOOK, YUKI_ROOM_GAUGE, YUKI_ROOM_LANES, YUKI_ROOM_MAP, YUKI_ROOM_WATER, yukiRoomWalkable } from '../src/data/yuki-room';
import { crossYukiRoom, finishYukiRoom, measureYukiRoom, startYukiRoom, yukiRoomBridge, yukiRoomDone, yukiRoomLevel } from '../src/systems/yuki-room';
import { yukiRoomGuide } from '../src/systems/clan-guide';
import { YUKI_SURVEY } from '../src/systems/yuki-gauge';
import { onYukiIce, YUKI_BANK, YUKI_GAUGE, YUKI_ROPE } from '../src/data/yuki-gauge';
import {
  collectYukiRope, finishYukiSurvey, formYukiIce, planYukiRope, readYukiGauge, stabilizeYukiIce, startYukiSurvey,
  yukiIcePath, yukiReinforcement, yukiSurveySpots, yukiSurveyStage,
} from '../src/systems/yuki-gauge';
import { CHINOIKE_LEDGER, CHINOIKE_SEALS } from '../src/data/chinoike-seal';
import {
  chinoikeExpeditionSpots, chinoikeExpeditionStage, chinoikeLedgerNote, chinoikeSealState, copyChinoikeLedger,
  finishChinoikeExpedition, readChinoikeSeal, startChinoikeExpedition, weakenChinoikeSeal,
} from '../src/systems/chinoike-seal';
import { akimichiRollLesson, completeAkimichiRollLesson } from '../src/systems/akimichi-roll';
import { AKIMICHI_CARGO_POSTS, AKIMICHI_COACH_POST, AKIMICHI_PATIO_DOOR, AKIMICHI_PATIO_ENTRY, AKIMICHI_PATIO_MAP, AKIMICHI_PAVILION } from '../src/data/akimichi-pavilion';
import {
  advanceAkimichiCargo, akimichiCargo, akimichiCargoSpeed, akimichiPavilionDone,
  finishAkimichiCargo, relocateAkimichiCargo, startAkimichiCargo, stopAkimichiCargo, visitAkimichiPavilion,
} from '../src/systems/akimichi-pavilion';
import { YAMANAKA_LISTEN_POSTS, YAMANAKA_RETURN_POSTS } from '../src/data/yamanaka-signal';
import { ABURAME_RETURN, ABURAME_ROUTES } from '../src/data/aburame-scout';
import {
  ABURAME_GARDEN_DESK, ABURAME_GARDEN_DOOR, ABURAME_GARDEN_LANES, ABURAME_GARDEN_MAP, ABURAME_GARDEN_RETURN, ABURAME_GARDEN_SHINO,
} from '../src/data/aburame-garden';
import {
  aburameGardenDone, aburameGardenTrial, aburameGardenWind, dispatchGardenScouts, finishAburameGardenTrial,
  gatherGardenScouts, startAburameGardenTrial, stopAburameGardenTrial, visitAburameGarden,
} from '../src/systems/aburame-garden';
import { INUZUKA_TRAILS } from '../src/data/inuzuka-patrol';
import { INUZUKA_COACH, INUZUKA_SCENT_BOARD, INUZUKA_SCENT_STATIONS, INUZUKA_YARD_DOOR, INUZUKA_YARD_MAP } from '../src/data/inuzuka-yard';
import {
  INUZUKA_REFERENCE_SCENT, finishInuzukaScent, inuzukaScentActive, inuzukaScentClue, inuzukaScentNotes, inuzukaYardCompanion,
  inuzukaYardDone, readInuzukaScent, startInuzukaScent, stopInuzukaScent, visitInuzukaYard,
} from '../src/systems/inuzuka-yard';
import { SENJU_CROSSINGS, SENJU_LOAD, SENJU_SHELTER } from '../src/data/senju-delivery';
import { HOSPITAL_DESK } from '../src/data/hospital';
import { SENJU_ANNEX_DOOR, SENJU_ANNEX_MAP, SENJU_ANNEX_PACK, SENJU_ANNEX_REGISTER, SENJU_ANNEX_SHELVES } from '../src/data/senju-annex';
import {
  breatheInSenjuAnnex, finishSenjuAnnexTrial, packSenjuAnnex, pickSenjuAnnexStock, senjuAnnexDaily, senjuAnnexDone,
  senjuAnnexOpen, senjuAnnexReserve, senjuAnnexSpeed, senjuAnnexTrial, startSenjuAnnexTrial, stopSenjuAnnexTrial, visitSenjuAnnex,
} from '../src/systems/senju-annex';
import { KAGUYA_BRACE, KAGUYA_PARTS } from '../src/data/kaguya-brace';
import { FUMA_STATIONS } from '../src/data/fuma-return';
import {
  catchFumaThrow, finishFumaField, fumaFieldSpots, fumaFieldStage, launchFumaThrow, recoverFumaThrow, startFumaField,
} from '../src/systems/fuma-return';
import { KURAMA_PROBES, KURAMA_SOURCES, kuramaKnotsLabel } from '../src/data/kurama-echo';
import {
  checkKuramaSource, finishKuramaEcho, kuramaEchoClue, kuramaEchoNotes, kuramaEchoSpots, kuramaEchoStage,
  listenWithKuramaVeil, startKuramaEcho,
} from '../src/systems/kurama-echo';
import {
  collectKaguyaPart, finishKaguyaRescue, kaguyaRescueMethod, kaguyaRescueSpots, kaguyaRescueStage,
  planKaguyaParts, releaseKaguyaStretcher, startKaguyaRescue,
} from '../src/systems/kaguya-brace';
import { SARUTOBI_BEACON, SARUTOBI_POSTS, SARUTOBI_WINDSOCK } from '../src/data/sarutobi-signal';
import { SARUTOBI_POST_ASUMA, SARUTOBI_POST_BOOK, SARUTOBI_POST_DOOR, SARUTOBI_POST_LENS, SARUTOBI_POST_MAP, SARUTOBI_POST_REPLY } from '../src/data/sarutobi-post';
import { WatchSignalGame } from '../src/scenes/sarutobi-post';
import {
  SARUTOBI_POST_COSTS, copySarutobiPostSignal, finishSarutobiPostTrial, sarutobiPostAdvanced, sarutobiPostDone,
  sarutobiPostOpen, sarutobiPostTrial, startSarutobiPostTrial, stopSarutobiPostTrial, visitSarutobiPost,
} from '../src/systems/sarutobi-post';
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
import { TOWER_DESK, TOWER_ENTRY, TOWER_RECEPTION } from '../src/data/hokage-tower';
import { UCHIHA_CLUES, UCHIHA_WATCHFIRE } from '../src/data/uchiha-legacy';
import { UCHIHA_COURT_DESK, UCHIHA_COURT_DOOR, UCHIHA_COURT_MAP } from '../src/data/uchiha-courtyard';
import {
  finishUchihaLanternTrial, lightUchihaLantern, startUchihaLanternTrial, stopUchihaLanternTrial, uchihaCourtyardOpen,
  uchihaCourtyardRecord, uchihaLanternDone, uchihaLanternOrder, uchihaLanternTrial, visitUchihaCourtyard,
} from '../src/systems/uchiha-courtyard';
import { HYUGA_KAITEN, HYUGA_LOOKOUTS, HYUGA_PALMS, HYUGA_WARD } from '../src/data/hyuga-patrol';
import {
  attemptHyugaPalms, attemptHyugaScan, finishHyugaPatrol, hyugaPalmsTrial, hyugaPatrolNotes,
  hyugaPatrolSpots, hyugaPatrolStage, releaseHyugaWard, startHyugaPatrol,
} from '../src/systems/hyuga-patrol';
import {
  UZUMAKI_CHEST, UZUMAKI_MARK, UZUMAKI_VEIL, attemptUzumakiVeil, finishUzumakiArchive,
  offerUzumakiArchive, readUzumakiMark, recoverUzumakiLedger, startUzumakiArchive, uzumakiArchiveSpots, uzumakiArchiveStage,
} from '../src/systems/uzumaki-archive';
import { SEAL_ROOM_CASE, SEAL_ROOM_DOOR, SEAL_ROOM_INDEX, SEAL_ROOM_MAP, SEAL_ROOM_TRACE } from '../src/data/uzumaki-room';
import {
  checkSealRoomMold, finishSealRoomTrial, recordSealRoomTrace, sealRoomBrief, sealRoomDone, sealRoomRestoration,
  sealRoomTrial, startSealRoomTrial, stopSealRoomTrial, visitSealRoom,
} from '../src/systems/uzumaki-room';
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
import { FUMA_POST_MAP, FUMA_POST_RACK, FUMA_POST_RANGES, FUMA_POST_TENTEN } from '../src/data/fuma-post';
import { FUMA_POST_TRUST, finishFumaPost, fumaPostDone, fumaPostInstructor, fumaPostTrial, hitFumaPostRange,
  startFumaPost, stopFumaPost } from '../src/systems/fuma-post';
import { nextAtlasPassage, type AtlasPassage } from '../src/render/maps/atlas';
import { CLAN_ENTRANCES } from '../src/systems/clan-entrances';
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

describe('Rotas do Diário no atlas', () => {
  const road = (from: Campaign['map'], to: Campaign['map'], closure?: string): AtlasPassage =>
    ({ from, to, closure, door: { id: `${from}-${to}`, label: to, x: 0, y: 0 } });

  it('indica somente a próxima passagem e encontra o caminho pelos dois andares da Torre', () => {
    const street = road('campo', 'rua'), tower = road('rua', 'torre'), archive = road('torre', 'sala-selos');
    const edges = [street, road('rua', 'campo'), tower, archive, road('sala-selos', 'camara-medicoes')];
    expect(nextAtlasPassage(edges, 'campo', 'camara-medicoes')).toBe(street);
    expect(nextAtlasPassage(edges, 'rua', 'camara-medicoes')).toBe(tower);
    expect(nextAtlasPassage(edges, 'torre', 'camara-medicoes')).toBe(archive);
    expect(nextAtlasPassage(edges, 'sala-selos', 'sala-selos')).toBeUndefined();
  });

  it('respeita o alerta nas entradas e permite sair de dentro sem reabrir o acesso', () => {
    const back = road('bosque', 'campo');
    const edges = [road('rua', 'campo'), road('campo', 'bosque', 'Alerta'), back, road('bosque', 'horto-aburame')];
    expect(nextAtlasPassage(edges, 'rua', 'horto-aburame')).toBeUndefined();
    expect(nextAtlasPassage(edges, 'bosque', 'campo')).toBe(back);
  });
});

describe('Entradas dos clãs no atlas e no mundo', () => {
  const campaign = () => {
    const c = fresh();
    Object.assign(c, { era: 'classico', rank: 'Genin', period: 1, day: 20 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'ondas-acampamento': true, 'classico-capitulo': 9 });
    return c;
  };

  it.each(CLAN_ENTRANCES)('fecha $door.label no alerta e reabre depois', ({ closure }) => {
    const c = campaign();
    expect(closure(c)).toBeUndefined();
    c.flags['classico-capitulo'] = 10;
    expect(closure(c)).toMatch(/alerta|recepção/);
    c.flags['classico-capitulo'] = 11;
    expect(closure(c)).toBeUndefined();
  });

  it('permite visitas públicas antes da graduação e distingue o fechamento noturno do anexo', () => {
    const byDestination = (map: Campaign['map']) => CLAN_ENTRANCES.find(entrance => entrance.to === map)!;
    expect(byDestination('patio-akimichi').closure(fresh())).toBeUndefined();
    expect(byDestination('canil-inuzuka').closure(fresh())).toBeUndefined();
    expect(byDestination('horto-aburame').closure(fresh())).toBeUndefined();
    expect(byDestination('dojo-hyuga').closure(fresh())).toMatch(/graduação/);
    const c = campaign();
    c.period = 2;
    expect(byDestination('anexo-senju').closure(c)).toMatch(/recepção/);
    expect(byDestination('posto-sarutobi').closure(c)).toBeUndefined();
    c.flags['classico-tsunade'] = 'aliados';
    expect(byDestination('anexo-senju').closure(c)).toBeUndefined();
  });
});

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

describe('Sala dos Selos', () => {
  function player(clan: Profile['clan']) {
    const c = fresh('equilibrado', 48);
    Object.assign(c, { version: '0.5.80', era: 'classico', rank: 'Genin', map: SEAL_ROOM_MAP,
      day: 20, period: 1, actions: 3, chakra: 20, x: SEAL_ROOM_INDEX.x, y: SEAL_ROOM_INDEX.y });
    c.profile.clan = clan;
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('treina conservação sem exigir jutsu e cobra apenas depois da conferência', () => {
    let c = player('Sem clã');
    expect(visitSealRoom(c)).toBe(true);
    expect(sealRoomRestoration(c)).toBe(false);
    expect(startSealRoomTrial(c, 'restauro')).toBe(false);
    c.period = 0;
    expect(startSealRoomTrial(c, 'conservacao')).toBe(false);
    c.period = 1;
    expect(startSealRoomTrial(c, 'conservacao')).toBe(true);
    expect(stopSealRoomTrial(c)).toBe(true);
    expect(c).toMatchObject({ chakra: 20, actions: 3 });
    expect(startSealRoomTrial(c, 'conservacao')).toBe(true);
    expect(recordSealRoomTrace(c, 'anel', .95)).toBeUndefined();
    ({ x: c.x, y: c.y } = SEAL_ROOM_TRACE);
    expect(checkSealRoomMold(c, 'intervalos')).toEqual({ matches: false });
    expect(recordSealRoomTrace(c, 'intervalos', 1)).toBeUndefined();
    expect(recordSealRoomTrace(c, 'anel', .55)).toEqual({ passed: false });
    expect(recordSealRoomTrace(c, 'anel', .92)).toEqual({ passed: true });
    c = decode(JSON.stringify(c));
    expect(sealRoomTrial(c)).toMatchObject({ step: 'aferir', target: SEAL_ROOM_CASE });
    expect(finishSealRoomTrial(c)).toBeUndefined();
    ({ x: c.x, y: c.y } = SEAL_ROOM_CASE);
    expect(finishSealRoomTrial(c)).toEqual({ mastery: 0, nightfall: false });
    expect(c).toMatchObject({ chakra: 17, actions: 2, statXp: { Fūinjutsu: .7 } });
    expect(finishSealRoomTrial(c)).toBeUndefined();
    expect(sealRoomDone(c)).toBe(true);
    c.map = 'torre';
    expect(sealRoomGuide(c)?.target).toMatchObject({ map: 'torre', spot: SEAL_ROOM_DOOR });
  });

  it('libera o restauro com o caderno entregue, mantém a missão e melhora o Selo de Dissipação', () => {
    const c = player('Uzumaki');
    learn(c, UZUMAKI_SEAL, 35);
    c.flags['missao-fecho-da-margem'] = 'relato';
    expect(sealRoomRestoration(c)).toBe(false);
    expect(startSealRoomTrial(c, 'restauro')).toBe(false);
    c.map = 'torre';
    ({ x: c.x, y: c.y } = TOWER_RECEPTION);
    expect(finishUzumakiArchive(c)).toBeDefined();
    const mastery = c.jutsus[UZUMAKI_SEAL];
    c.map = SEAL_ROOM_MAP;
    ({ x: c.x, y: c.y } = SEAL_ROOM_INDEX);
    expect(sealRoomRestoration(c)).toBe(true);
    expect(startSealRoomTrial(c, 'restauro')).toBe(true);
    ({ x: c.x, y: c.y } = SEAL_ROOM_TRACE);
    expect(sealRoomBrief(c, 'restauro').mold).toBe('intervalos');
    expect(recordSealRoomTrace(c, 'intervalos', .85)).toEqual({ passed: true });
    ({ x: c.x, y: c.y } = SEAL_ROOM_CASE);
    c.actions = 1;
    const skill = c.stats.Fūinjutsu;
    const previous = c.statXp.Fūinjutsu;
    const chakra = c.chakra;
    expect(finishSealRoomTrial(c)).toMatchObject({ nightfall: true });
    expect(c.stats.Fūinjutsu).toBe(skill);
    expect(c.statXp.Fūinjutsu).toBeCloseTo(previous + 1.1);
    expect(c).toMatchObject({ chakra: chakra - 5, actions: 0, period: 2 });
    expect(c.jutsus[UZUMAKI_SEAL]).toBeGreaterThan(mastery);
    expect(uzumakiArchiveStage(c)).toBe('concluida');
    c.day++;
    expect(sealRoomBrief(c, 'restauro').mold).toBe('anel');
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

  it.each([false, true])('preserva o caminho de volta pelo dojô com a sala aberta = %s', open => {
    const map = {
      bounds: HYUGA_RESIDENCE_BOUNDS, walls: [...HYUGA_DOJO_WALLS, ...HYUGA_RESIDENCE_WALLS],
      walkable: (x: number, y: number) => onHyugaResidenceFloor(x, y, open),
    } as GameMap;
    const queue: [number, number][] = [[HYUGA_DOJO_ENTRY.x, HYUGA_DOJO_ENTRY.y]];
    const reached = new Set([queue[0].join(',')]);
    for (const [x, y] of queue) {
      for (const [dx, dy] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) {
        const next = [x + dx, y + dy] as [number, number];
        const key = next.join(',');
        if (reached.has(key) || blocked(map, ...next)) continue;
        reached.add(key);
        queue.push(next);
      }
    }
    const reaches = (spot: { x: number; y: number }) => queue.some(([x, y]) => Math.hypot(x - spot.x, y - spot.y) < 3);
    for (const point of [HYUGA_DOJO_TARGET, HYUGA_DOJO_BOARD, HYUGA_HOST, HYUGA_GATE]) expect(reaches(point)).toBe(true);
    expect(reaches({ x: HYUGA_DOJO_ENTRY.x, y: HYUGA_DOJO_EXIT.y })).toBe(true);
    expect(reaches(HYUGA_FLOOR_MARKS)).toBe(open);
    expect(reaches(HYUGA_FAMILY_NOTES)).toBe(open);
  });

  it('abre a sala pela confiança, preserva o caderno e mantém o acesso na recarga', () => {
    const c = graduate();
    c.profile.clan = 'Sem clã';
    c.seen.push('dojo-hyuga');
    expect(canEnterHyugaDojo(c)).toBe(true);
    expect(hyugaResidenceAccess(c)).toBe('visitante');
    expect(hyugaResidenceSpots(c)).toEqual([]);
    expect(residenceGuide(c)?.target?.spot).toEqual(HYUGA_HOST);
    c.npcs.hinata.bond.confianca = HYUGA_INVITATION_TRUST - 1;
    expect(hyugaHallOpen(c)).toBe(false);
    c.npcs.hinata.bond.confianca++;
    Object.assign(c, { map: 'dojo-hyuga', x: HYUGA_FAMILY_NOTES.x, y: HYUGA_FAMILY_NOTES.y });
    const restored = decode(JSON.stringify(c));
    expect(hyugaResidenceAccess(restored)).toBe('convidado');
    expect(hyugaResidenceSpots(restored)).toEqual([HYUGA_FLOOR_MARKS]);
    expect(residenceGuide(restored)?.target?.spot).toEqual(HYUGA_FLOOR_MARKS);
    expect(readHyugaFamilyNotes(restored)).toBe(false);
    expect(hyugaDojoPracticeOptions(restored)).toEqual([]);
    restored.profile.clan = 'Hyūga';
    expect(hyugaResidenceAccess(restored)).toBe('morador');
    expect(hyugaResidenceSpots(restored)).toContainEqual(HYUGA_FAMILY_NOTES);
    expect(readHyugaFamilyNotes(restored)).toBe(true);
    expect(readHyugaFamilyNotes(restored)).toBe(true);
    expect(restored.log.filter(({ text }) => text.startsWith('Leu no caderno Hyūga'))).toHaveLength(1);
    restored.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'invasao');
    expect(hyugaResidenceAccess(restored)).toBe('fechado');
    expect(hyugaResidenceSpots(restored)).toEqual([]);
  });

  it('treina percepção e controle sem dar técnica secreta, com custo e um sucesso por dia', () => {
    const c = graduate();
    c.profile.clan = 'Sem clã';
    delete c.jutsus['juken-inicial'];
    c.npcs.neji.bond.confianca = HYUGA_INVITATION_TRUST;
    Object.assign(c, { map: 'dojo-hyuga', x: HYUGA_FLOOR_MARKS.x, y: HYUGA_FLOOR_MARKS.y, chakra: 15, stamina: 15, period: 2 });
    expect(hyugaFloorPractice(c)).toBe('noite');
    expect(completeHyugaFloorPractice(c, 1)).toBeUndefined();
    c.period = 1;
    expect(completeHyugaFloorPractice(c, Infinity)).toBeUndefined();
    expect(completeHyugaFloorPractice(c, .5)).toEqual({ passed: false });
    expect(c.chakra).toBe(15 - HYUGA_FLOOR_COST.chakra);
    expect(c.statXp.Percepção).toBe(0);
    expect(completeHyugaFloorPractice(c, .75)).toEqual({ passed: true });
    const restored = decode(JSON.stringify(c));
    expect(hyugaFloorPractice(restored)).toBe('feito');
    expect(completeHyugaFloorPractice(restored, 1)).toBeUndefined();
    expect(restored.statXp.Percepção).toBeGreaterThan(0);
    expect(restored.statXp['Controle de chakra']).toBeGreaterThan(0);
    expect(restored.actions).toBe(3);
    expect(restored.jutsus).toEqual({});
    sleep(restored);
    expect(hyugaFloorPractice(restored)).toBe('livre');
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

describe('Floricultura Yamanaka', () => {
  function visitor(clan: string) {
    const c = fresh('equilibrado', 75);
    c.profile.clan = clan;
    Object.assign(c, { version: '0.5.74', map: 'rua', era: 'classico', rank: 'Genin', day: 20,
      period: 0, x: YAMANAKA_SHOP.x, y: YAMANAKA_SHOP.y });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('adiciona a visita da manhã, mantém o Campo à tarde e exige vínculo dos visitantes', () => {
    const c = visitor('Sem clã');
    expect(flowerShopGuide(c)).toBeUndefined();
    expect(visitFlowerShop(c)).toBe(true);
    expect(visitFlowerShop(c)).toBe(false);
    expect(flowerShopGuide(c)).toMatchObject({ status: 'Visita', target: { spot: YAMANAKA_SHOP } });
    expect(inoAtFlowerShop(c)).toBe(true);
    expect(npcAgenda(c).filter(({ id }) => id === 'ino')).toEqual([expect.objectContaining(YAMANAKA_INO)]);
    expect(npcAgenda(c, false, 1).filter(({ id }) => id === 'ino')).toEqual([expect.objectContaining({ map: 'campo' })]);
    c.npcs.ino.bond.confianca = FLOWER_TRUST - 1;
    expect(startFlowerOrder(c, 'hospital')).toBe(false);
    c.npcs.ino.bond.confianca++;
    c.period = 1;
    expect(startFlowerOrder(c, 'hospital')).toBe(false);
    c.period = 0;
    c.npcs.ino.alive = false;
    expect(flowerShopGuide(c)?.status).toBe('Visita');
    c.profile.clan = 'Yamanaka';
    expect(flowerShopGuide(c)?.status).toBe('Ino está ausente');
    c.profile.clan = 'Sem clã';
    expect(startFlowerOrder(c, 'hospital')).toBe(false);
    c.npcs.ino.alive = true;
    expect(startFlowerOrder(c, 'hospital')).toBe(true);
    expect(startFlowerOrder(c, 'memorial')).toBe(false);
    c.npcs.ino.bond.confianca = 0;
    expect(flowerShopStage(decode(JSON.stringify(c)))).toBe('preparo');
  });

  it.each(['hospital', 'memorial'] as const)('prepara e entrega em %s uma única vez, com recompensas e destinos próprios', order => {
    const c = visitor('Yamanaka');
    learn(c, YAMANAKA_PULSE, 35);
    c.flags['missao-yamanaka-a-pausa-no-sinal'] = 'escuta';
    const recipe = BOUQUETS[order];
    const alternate = order === 'hospital' ? 'memorial' : 'hospital';
    expect(startFlowerOrder(c, order)).toBe(true);
    expect(flowerOrder(c)).toBe(order);
    expect(flowerShopSpots(c, 'rua')).toEqual([YAMANAKA_TABLE]);
    expect(yamanakaSignalStage(c)).toBe('escuta');
    expect(packFlowerOrder(c, recipe.flower, recipe.package)).toBeUndefined();
    Object.assign(c, { x: YAMANAKA_TABLE.x, y: YAMANAKA_TABLE.y });
    expect(packFlowerOrder(c, BOUQUETS[alternate].flower, recipe.package)).toEqual({ packed: false, missing: 'flores' });
    expect(packFlowerOrder(c, recipe.flower, BOUQUETS[alternate].package)).toEqual({ packed: false, missing: 'proteção' });
    c.period = 1;
    expect(packFlowerOrder(c, recipe.flower, recipe.package)).toEqual({ packed: true });
    const restored = decode(JSON.stringify(c));
    expect(flowerShopGuide(restored)?.target?.spot).toEqual(recipe.spot);
    expect(flowerShopSpots(restored, recipe.map)).toEqual([recipe.spot]);
    expect(flowerShopSpots(restored, BOUQUETS[alternate].map)).toEqual([]);
    expect(deliverFlowerOrder(restored, order)).toBe(false);
    Object.assign(restored, { map: recipe.map, x: recipe.spot.x, y: recipe.spot.y });
    if (order === 'hospital') {
      restored.period = 2;
      expect(deliverFlowerOrder(restored, order)).toBe(false);
      expect(flowerShopGuide(restored)?.status).toBe('Destino fechado');
      restored.period = 1;
    }
    const { xp, ryo, reputation, actions } = restored;
    expect(deliverFlowerOrder(restored, order)).toBe(true);
    expect(deliverFlowerOrder(restored, order)).toBe(false);
    const done = decode(JSON.stringify(restored));
    expect(done).toMatchObject({ xp: xp + FLOWER_REWARD.xp, ryo: ryo + FLOWER_REWARD.ryo, actions,
      reputation: reputation + (order === 'memorial' ? 1 : 0) });
    expect(done.inventory[WOODS_COMPRESS.id] ?? 0).toBe(order === 'hospital' ? 1 : 0);
    expect(done.npcs.ino.bond.confianca).toBe(4);
    expect(flowerShopStage(done)).toBe('concluida');
    expect(yamanakaSignalStage(done)).toBe('escuta');
  });

  it('pausa a encomenda durante o alarme e reabre a mesa quando a vila está segura', () => {
    const c = visitor('Yamanaka');
    expect(startFlowerOrder(c, 'memorial')).toBe(true);
    const chapter = c.flags['classico-capitulo'];
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(item => item.id === 'invasao');
    expect(inoAtFlowerShop(c)).toBe(false);
    expect(flowerShopGuide(c)?.status).toBe('Pausada');
    expect(flowerShopSpots(c, 'rua')).toEqual([]);
    c.flags['classico-capitulo'] = chapter;
    expect(flowerShopSpots(c, 'rua')).toEqual([YAMANAKA_TABLE]);
    expect(flowerShopStage(c)).toBe('preparo');
  });
});

describe('Bosque dos Cervos', () => {
  function ranger(clan: string, seed: number) {
    const c = fresh('equilibrado', seed);
    c.profile.clan = clan;
    Object.assign(c, { version: '0.5.73', map: 'bosque', era: 'classico', rank: 'Genin', day: 20,
      period: 1, x: NARA_WARDEN.x, y: NARA_WARDEN.y });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('permite visita antes do convite e preserva a ordem aceita mesmo quando o vínculo cai', () => {
    const c = ranger('Sem clã', 74);
    expect(naraGroundsGuide(c)).toBeUndefined();
    expect(meetNaraWarden(c)).toBe(true);
    expect(meetNaraWarden(c)).toBe(false);
    expect(naraGroundsGuide(c)).toMatchObject({ status: 'Visita', target: { spot: NARA_WARDEN } });
    c.npcs.shikamaru.bond.confianca = NARA_GROUNDS_TRUST - 1;
    expect(startNaraGrounds(c)).toBe(false);
    c.npcs.shikamaru.bond.confianca++;
    c.period = 2;
    expect(startNaraGrounds(c)).toBe(false);
    c.period = 0;
    expect(startNaraGrounds(c)).toBe(true);
    c.npcs.shikamaru.bond.confianca = 0;
    const restored = decode(JSON.stringify(c));
    expect(naraGroundsStage(restored)).toBe('pistas');
    expect(naraGroundsSpots(restored)).toEqual(Object.values(NARA_TRAILS));
    expect(restored.jutsus).toEqual({});
  });

  it.each([['norte', 74], ['sul', 75]] as const)('exige as duas pistas, marca %s sem repetir o pagamento e preserva o save', (safe, seed) => {
    const c = ranger('Nara', seed);
    learn(c, NARA_SHADOW, 35);
    c.flags['missao-nara-entre-as-sombras'] = 'observacao';
    expect(startNaraGrounds(c)).toBe(true);
    expect(startNaraGrounds(c)).toBe(false);
    expect(naraSafeTrail(c)).toBe(safe);
    expect(naraGroundsGuide(c)?.target?.spot).toEqual(NARA_TRAILS.norte);
    expect(observeNaraTrail(c, 'norte')).toBe(false);
    expect(naraCrossingStage(c)).toBe('observacao');
    const bad = safe === 'norte' ? 'sul' : 'norte';
    Object.assign(c, { x: NARA_TRAILS.norte.x, y: NARA_TRAILS.norte.y });
    expect(observeNaraTrail(c, 'norte')).toBe(true);
    expect(naraTrailReads(c)).toEqual(['norte']);
    expect(naraGroundsGuide(c)?.target?.spot).toEqual(NARA_TRAILS.sul);
    expect(markNaraRoute(c, 'norte')).toBeUndefined();
    const restored = decode(JSON.stringify(c));
    restored.day++;
    expect(naraSafeTrail(restored)).toBe(safe);
    Object.assign(restored, { x: NARA_TRAILS.sul.x, y: NARA_TRAILS.sul.y, stamina: 20 });
    restored.flags['bosque-iori'] = 'escolta';
    expect(naraGroundsGuide(restored)).toMatchObject({ status: 'Pausada' });
    expect(naraGroundsSpots(restored)).toEqual([]);
    expect(observeNaraTrail(restored, 'sul')).toBe(false);
    restored.flags['bosque-iori'] = 'relato';
    expect(observeNaraTrail(restored, 'sul')).toBe(true);
    expect(naraGroundsStage(restored)).toBe('rota');
    expect(naraGroundsGuide(restored)?.target?.spot).toBeUndefined();
    Object.assign(restored, { x: NARA_TRAILS[bad].x, y: NARA_TRAILS[bad].y });
    expect(markNaraRoute(restored, bad)).toEqual({ marked: false });
    expect(restored.stamina).toBe(20);
    Object.assign(restored, { x: NARA_TRAILS[safe].x, y: NARA_TRAILS[safe].y });
    expect(markNaraRoute(restored, safe)).toEqual({ marked: true });
    expect(restored.stamina).toBe(20 - NARA_ROUTE_COST);
    expect(naraMarkedTrail(restored)).toBe(safe);
    expect(finishNaraGrounds(restored)).toBe(false);
    Object.assign(restored, { x: NARA_WARDEN.x, y: NARA_WARDEN.y });
    const xp = restored.xp, ryo = restored.ryo, actions = restored.actions;
    expect(finishNaraGrounds(restored)).toBe(true);
    expect(finishNaraGrounds(restored)).toBe(false);
    expect(restored).toMatchObject({ xp: xp + NARA_ROUTE_REWARD.xp + 9, ryo: ryo + NARA_ROUTE_REWARD.ryo, actions });
    expect(restored.npcs.shikamaru.bond.confianca).toBe(3);
    const finished = decode(JSON.stringify(restored));
    expect(finished.flags[NARA_GROUNDS.key]).toBe('concluida');
    expect(naraMarkedTrail(finished)).toBe(safe);
    expect(naraCrossingStage(finished)).toBe('observacao');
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

describe('Horto Aburame', () => {
  function player(clan: Profile['clan']) {
    const c = fresh('equilibrado', 48);
    Object.assign(c, { version: '0.5.79', era: 'classico', rank: 'Genin', map: ABURAME_GARDEN_MAP,
      day: 20, period: 1, actions: 3, chakra: 22, x: ABURAME_GARDEN_DESK.x, y: ABURAME_GARDEN_DESK.y });
    c.profile.clan = clan;
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('anuncia o acesso na floresta e permite visitantes com a confiança de Shino', () => {
    const c = player('Sem clã');
    expect(onWoodsFloor(ABURAME_GARDEN_DOOR.x, ABURAME_GARDEN_DOOR.y)).toBe(true);
    expect(visitAburameGarden(c)).toBe(true);
    expect(npcAgenda(c).find(npc => npc.id === 'shino')).toMatchObject(ABURAME_GARDEN_SHINO);
    c.npcs.shino.bond.confianca = 7;
    expect(startAburameGardenTrial(c)).toBe(false);
    c.npcs.shino.bond.confianca = 8;
    c.period = 0;
    expect(startAburameGardenTrial(c)).toBe(false);
    c.period = 1;
    c.chakra = 2;
    expect(startAburameGardenTrial(c)).toBe(false);
    c.chakra = 22;
    expect(startAburameGardenTrial(c)).toBe(true);
    expect(stopAburameGardenTrial(c)).toBe(true);
    expect(c).toMatchObject({ chakra: 22, actions: 3 });
    c.map = 'bosque';
    expect(aburameGardenGuide(c)?.target).toMatchObject({ map: 'bosque', spot: ABURAME_GARDEN_DOOR });
    expect(npcAgenda(c).find(npc => npc.id === 'shino')?.map).toBe('campo');
  });

  it('respeita os batedores que estão em missão, salva o voo e premia só após a recolha', () => {
    let c = player('Aburame');
    learn(c, ABURAME_SWARM, 35);
    c.flags['missao-aburame-por-baixo-das-folhas'] = 'sondagem';
    const [north, south] = ABURAME_ROUTES;
    c.flags[north.launch.id] = 'enviada';
    c.flags[south.launch.id] = 'enviada';
    expect(aburameCapacity(c)).toBe(0);
    expect(startAburameGardenTrial(c)).toBe(false);
    c.flags[south.launch.id] = 'recolhida';
    expect(startAburameGardenTrial(c)).toBe(true);
    expect(aburameGardenWind(c)).toBe('oeste');
    const { leste, oeste } = ABURAME_GARDEN_LANES;
    expect(dispatchGardenScouts(c, 'leste')).toBe(false);
    ({ x: c.x, y: c.y } = leste);
    expect(dispatchGardenScouts(c, 'leste')).toBe(true);
    expect(aburameGardenTrial(c)).toMatchObject({ step: 'recuo', target: leste });
    expect(gatherGardenScouts(c)).toBe(true);
    expect(c).toMatchObject({ chakra: 22, actions: 3 });
    ({ x: c.x, y: c.y } = oeste);
    expect(dispatchGardenScouts(c, 'oeste')).toBe(true);
    c = decode(JSON.stringify(c));
    expect(aburameGardenTrial(c)).toMatchObject({ step: 'recolha', target: ABURAME_GARDEN_RETURN });
    expect(gatherGardenScouts(c)).toBe(false);
    expect(finishAburameGardenTrial(c)).toBeUndefined();
    ({ x: c.x, y: c.y } = ABURAME_GARDEN_RETURN);
    expect(gatherGardenScouts(c)).toBe(true);
    ({ x: c.x, y: c.y } = ABURAME_GARDEN_DESK);
    c.actions = 1;
    expect(finishAburameGardenTrial(c)).toMatchObject({ nightfall: true });
    expect(c).toMatchObject({ actions: 0, period: 2, chakra: 19, statXp: { Inteligência: .7 } });
    expect(c.jutsus[ABURAME_SWARM]).toBeGreaterThan(35);
    expect(aburameCapacity(c)).toBe(1);
    expect(c.flags[north.launch.id]).toBe('enviada');
    expect(aburameGardenDone(c)).toBe(true);
    expect(finishAburameGardenTrial(c)).toBeUndefined();
    c.day++;
    expect(aburameGardenWind(c)).toBe('leste');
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

describe('Canil Inuzuka', () => {
  function player(clan: Profile['clan']) {
    const c = fresh('equilibrado', 48);
    Object.assign(c, { version: '0.5.78', era: 'classico', rank: 'Genin', map: INUZUKA_YARD_MAP,
      day: 20, period: 1, actions: 3, stamina: 20, x: INUZUKA_SCENT_BOARD.x, y: INUZUKA_SCENT_BOARD.y });
    c.profile.clan = clan;
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('serve como espaço público e empresta Akamaru somente durante o treino autorizado', () => {
    const c = player('Sem clã');
    expect(visitInuzukaYard(c)).toBe(true);
    expect(npcAgenda(c).find(npc => npc.id === 'kiba')).toMatchObject(INUZUKA_COACH);
    c.npcs.kiba.bond.confianca = 7;
    expect(startInuzukaScent(c)).toBe(false);
    c.npcs.kiba.bond.confianca = 8;
    c.stamina = 3;
    expect(startInuzukaScent(c)).toBe(false);
    c.stamina = 20;
    c.period = 0;
    expect(startInuzukaScent(c)).toBe(false);
    c.period = 1;
    expect(startInuzukaScent(c)).toBe(true);
    expect(inuzukaYardCompanion(c)).toEqual({ name: 'Akamaru', borrowed: true });
    expect(stopInuzukaScent(c)).toBe(true);
    expect(inuzukaYardCompanion(c)).toBeUndefined();
    expect(c).toMatchObject({ stamina: 20, actions: 3 });
    c.map = 'campo';
    expect(npcAgenda(c).find(npc => npc.id === 'kiba')?.map).toBe('campo');
    expect(inuzukaYardGuide(c)?.target).toMatchObject({ map: 'rua', spot: INUZUKA_YARD_DOOR });
    expect(inuzukaCompanion(c)).toBeUndefined();
  });

  it('preserva pistas no save e cobra uma vez, após a comparação correta com o companheiro', () => {
    let c = player('Inuzuka');
    c.actions = 1;
    learn(c, INUZUKA_DASH, 35);
    c.flags['inuzuka-companheiro'] = 'Kumo';
    c.flags['inuzuka-vinculo'] = 36;
    const [basket, box] = INUZUKA_SCENT_STATIONS;
    expect(inuzukaYardCompanion(c)).toEqual({ name: 'Kumo', borrowed: false });
    expect(startInuzukaScent(c)).toBe(true);
    expect(readInuzukaScent(c, basket)).toBe(false);
    expect(finishInuzukaScent(c, basket.id)).toBeUndefined();
    ({ x: c.x, y: c.y } = basket);
    expect(readInuzukaScent(c, basket)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(inuzukaScentNotes(c)).toEqual([basket]);
    expect(inuzukaYardGuide(c)?.target?.spot).toEqual(box);
    expect(inuzukaScentClue(c, basket)).toBe(INUZUKA_REFERENCE_SCENT);
    ({ x: c.x, y: c.y } = box);
    expect(readInuzukaScent(c, box)).toBe(true);
    expect(finishInuzukaScent(c, basket.id)).toBeUndefined();
    ({ x: c.x, y: c.y } = INUZUKA_SCENT_BOARD);
    expect(finishInuzukaScent(c, box.id)).toEqual({ matched: false });
    expect(c).toMatchObject({ stamina: 20, actions: 1 });
    expect(finishInuzukaScent(c, basket.id)).toMatchObject({ matched: true, nightfall: true });
    expect(c).toMatchObject({ stamina: 16, actions: 0, period: 2, statXp: { Percepção: .7 } });
    expect(inuzukaCompanion(c)?.bond).toBe(40);
    expect(inuzukaYardDone(c)).toBe(true);
    expect(finishInuzukaScent(c, basket.id)).toBeUndefined();
    c.map = 'campo';
    expect(startInuzukaPatrol(c)).toBe(false);
    c.day++;
    c.period = 1;
    c.actions = 3;
    expect(startInuzukaPatrol(c)).toBe(true);
    expect(inuzukaScentClue(c, box)).toBe(INUZUKA_REFERENCE_SCENT);
    expect(inuzukaScentActive(c)).toBe(false);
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

describe('Anexo Senju', () => {
  function player(clan: Profile['clan']) {
    const c = fresh('equilibrado', 42);
    Object.assign(c, { version: '0.5.82', era: 'classico', rank: 'Genin', map: SENJU_ANNEX_MAP,
      day: 20, period: 1, actions: 3, stamina: 16, chakra: 22, x: SENJU_ANNEX_REGISTER.x, y: SENJU_ANNEX_REGISTER.y });
    c.profile.clan = clan;
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('separa, embala e entrega pela recepção, mesmo quando recarrega entre as duas áreas', () => {
    let c = player('Sem clã');
    expect(visitSenjuAnnex(c)).toBe(true);
    expect(senjuAnnexDaily(c)).toBe('leitos');
    expect(startSenjuAnnexTrial(c, 'plantao')).toBe(false);
    expect(startSenjuAnnexTrial(c, 'ronda')).toBe(false);
    expect(startSenjuAnnexTrial(c, 'leitos')).toBe(true);
    c = decode(JSON.stringify(c));
    expect(senjuAnnexGuide(c)?.target?.spot).toEqual(SENJU_ANNEX_SHELVES.linho);
    expect(pickSenjuAnnexStock(c, 'linho')).toBeUndefined();
    ({ x: c.x, y: c.y } = SENJU_ANNEX_SHELVES.kits);
    expect(pickSenjuAnnexStock(c, 'kits')).toEqual({ matches: false });
    ({ x: c.x, y: c.y } = SENJU_ANNEX_SHELVES.linho);
    expect(pickSenjuAnnexStock(c, 'linho')).toEqual({ matches: true });
    ({ x: c.x, y: c.y } = SENJU_ANNEX_PACK);
    expect(packSenjuAnnex(c, 'caixa')).toEqual({ matches: false });
    expect(packSenjuAnnex(c, 'cesto')).toEqual({ matches: true });
    expect(senjuAnnexSpeed(c)).toBe(.88);
    expect(finishSenjuAnnexTrial(c)).toBeUndefined();
    c.map = 'hospital';
    c = decode(JSON.stringify(c));
    expect(senjuAnnexTrial(c)?.step).toBe('entregar');
    expect(senjuAnnexGuide(c)?.target?.spot).toEqual(HOSPITAL_DESK);
    ({ x: c.x, y: c.y } = HOSPITAL_DESK);
    expect(c).toMatchObject({ actions: 3, stamina: 16 });
    expect(finishSenjuAnnexTrial(c)).toEqual({ reserve: false, nightfall: false });
    expect(c).toMatchObject({ actions: 2, stamina: 11, statXp: { Resistência: .7 } });
    expect(senjuAnnexDone(c)).toBe(true);
    expect(finishSenjuAnnexTrial(c)).toBeUndefined();
    expect(senjuAnnexGuide(c)?.target?.spot).toEqual(SENJU_ANNEX_DOOR);
  });

  it('libera a reserva com o recibo e limita o Segundo Fôlego mesmo se o pedido for cancelado', () => {
    const c = player('Senju');
    learn(c, SENJU_BREATH, 35);
    expect(senjuAnnexReserve(c)).toBe(false);
    c.flags['missao-senju-ate-o-abrigo'] = 'concluida';
    expect(senjuAnnexReserve(c)).toBe(true);
    c.flags['classico-capitulo'] = 10;
    expect(senjuAnnexOpen(c)).toBe(false);
    expect(startSenjuAnnexTrial(c, 'ronda')).toBe(false);
    c.flags['classico-capitulo'] = 11;
    c.stamina = 5;
    expect(startSenjuAnnexTrial(c, 'ronda')).toBe(true);
    ({ x: c.x, y: c.y } = SENJU_ANNEX_PACK);
    expect(breatheInSenjuAnnex(c)).toBeGreaterThan(0);
    const chakra = c.chakra, stamina = c.stamina;
    expect(stopSenjuAnnexTrial(c)).toBe(true);
    ({ x: c.x, y: c.y } = SENJU_ANNEX_REGISTER);
    expect(startSenjuAnnexTrial(c, 'ronda')).toBe(true);
    ({ x: c.x, y: c.y } = SENJU_ANNEX_SHELVES.reserva);
    expect(pickSenjuAnnexStock(c, 'reserva')).toEqual({ matches: true });
    ({ x: c.x, y: c.y } = SENJU_ANNEX_PACK);
    expect(breatheInSenjuAnnex(c)).toBe(0);
    expect(packSenjuAnnex(c, 'caixa')).toEqual({ matches: true });
    expect(senjuAnnexSpeed(c)).toBe(.74);
    c.map = 'hospital';
    ({ x: c.x, y: c.y } = HOSPITAL_DESK);
    c.actions = 1;
    expect(finishSenjuAnnexTrial(c)).toEqual({ reserve: true, nightfall: true });
    expect(c).toMatchObject({ period: 2, actions: 0, chakra, stamina: stamina - 8, inventory: { [WOODS_COMPRESS.id]: 1 } });
    expect(c.jutsus[SENJU_BREATH]).toBeGreaterThan(35);
    expect(senjuDeliveryStage(c)).toBe('concluida');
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

describe('Posto Sarutobi', () => {
  function player(clan: Profile['clan']) {
    const c = fresh('equilibrado', 42);
    Object.assign(c, { version: '0.5.83', era: 'classico', rank: 'Genin', map: SARUTOBI_POST_MAP,
      day: 20, period: 1, actions: 3, stamina: 16, chakra: 22, x: SARUTOBI_POST_BOOK.x, y: SARUTOBI_POST_BOOK.y });
    c.profile.clan = clan;
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'ondas-acampamento': true, 'classico-capitulo': 11 });
    return c;
  }

  it('memoriza, valida e retoma um código e só cobra a resposta no braseiro', () => {
    let c = player('Sem clã');
    expect(visitSarutobiPost(c)).toBe(true);
    expect(startSarutobiPostTrial(c, 'brasa', () => .1)).toBe(false);
    const draws = [.12, .46, .82];
    expect(startSarutobiPostTrial(c, 'lanterna', () => draws.shift() ?? 0)).toBe(true);
    const code = sarutobiPostTrial(c)!.code;
    expect(code).toEqual(['ponto', 'traco', 'duplo']);
    expect(copySarutobiPostSignal(c, code)).toBe(false);
    ({ x: c.x, y: c.y } = SARUTOBI_POST_LENS);
    const wrong = new WatchSignalGame(code);
    wrong.choose(0);
    wrong.choose(2);
    expect(wrong).toMatchObject({ done: true, score: 0 });
    expect(copySarutobiPostSignal(c, wrong.response)).toBe(false);
    const game = new WatchSignalGame(code);
    expect(game.status()).toBe('Ponto · Traço · Duplo');
    game.choose(0);
    expect(game.status()).toBe('Repetição · 0/3');
    for (const key of [0, 1, 2]) game.choose(key);
    expect(copySarutobiPostSignal(c, game.response)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(sarutobiPostTrial(c)).toMatchObject({ copied: true, code });
    expect(sarutobiPostGuide(c)?.target?.spot).toEqual(SARUTOBI_POST_REPLY);
    expect(finishSarutobiPostTrial(c)).toBeUndefined();
    ({ x: c.x, y: c.y } = SARUTOBI_POST_REPLY);
    expect(finishSarutobiPostTrial(c)).toEqual({ mastery: 0, nightfall: false });
    expect(c).toMatchObject({ actions: 2, stamina: 12, chakra: 22, statXp: { Percepção: .7 } });
    expect(sarutobiPostDone(c)).toBe(true);
    expect(finishSarutobiPostTrial(c)).toBeUndefined();
    c.map = 'torre';
    expect(sarutobiPostGuide(c)?.target?.spot).toEqual(SARUTOBI_POST_DOOR);
  });

  it('fecha no alarme e libera a Brasa depois da missão, sem alterar a agenda de Asuma no Campo', () => {
    const c = player('Sarutobi');
    learn(c, SARUTOBI_EMBERS, 35);
    expect(sarutobiPostAdvanced(c)).toBe(false);
    c.flags['missao-sarutobi-sinal-entre-margens'] = 'concluida';
    expect(sarutobiPostAdvanced(c)).toBe(true);
    c.flags['classico-capitulo'] = 10;
    expect(sarutobiPostOpen(c)).toBe(false);
    expect(startSarutobiPostTrial(c, 'brasa', () => .4)).toBe(false);
    c.flags['classico-capitulo'] = 11;
    expect(npcAgenda(c).find(npc => npc.id === 'asuma')).toMatchObject(SARUTOBI_POST_ASUMA);
    expect(npcAgenda(c, false, 1, 'campo').find(npc => npc.id === 'asuma')?.map).toBe('campo');
    expect(startSarutobiPostTrial(c, 'brasa', () => .4)).toBe(true);
    expect(stopSarutobiPostTrial(c)).toBe(true);
    expect(c).toMatchObject({ actions: 3, stamina: 16, chakra: 22 });
    expect(startSarutobiPostTrial(c, 'brasa', () => .4)).toBe(true);
    ({ x: c.x, y: c.y } = SARUTOBI_POST_LENS);
    const code = sarutobiPostTrial(c)!.code;
    expect(code).toHaveLength(4);
    expect(copySarutobiPostSignal(c, code)).toBe(true);
    ({ x: c.x, y: c.y } = SARUTOBI_POST_REPLY);
    c.actions = 1;
    expect(finishSarutobiPostTrial(c)).toMatchObject({ nightfall: true });
    expect(c).toMatchObject({ actions: 0, period: 2, chakra: 22 - SARUTOBI_POST_COSTS.brasa.chakra });
    expect(c.jutsus[SARUTOBI_EMBERS]).toBeGreaterThan(35);
    c.map = 'campo';
    c.period = 1;
    expect(npcAgenda(c).find(npc => npc.id === 'asuma')?.map).toBe('campo');
    expect(sarutobiSignalStage(c)).toBe('concluida');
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

describe('Exercício Kaguya na Sala de Resgate', () => {
  function player() {
    const c = fresh();
    Object.assign(c, { map: KAGUYA_DRILL_MAP, x: KAGUYA_DRILL_RACK.x, y: KAGUYA_DRILL_RACK.y, hp: 18, stamina: 20,
      era: 'classico', rank: 'Genin', period: 1, day: 20, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  const answers = (c: Campaign) => kaguyaDrill(c)!.loads.map(braceSide);
  const delivery = (c: Campaign) => Object.assign(c, { x: KAGUYA_DRILL_REST.x, y: KAGUYA_DRILL_REST.y });

  it('restaura o terreno da floresta e limita a estação de treino à sala', () => {
    expect(onWoodsFloor(547, 184)).toBe(false);
    expect(onWoodsFloor(RANGER_SHELTER.x, RANGER_SHELTER.y)).toBe(true);
    expect(onWoodsFloor(KAGUYA_BRACE.x, KAGUYA_BRACE.y)).toBe(true);
    const c = player();
    c.map = 'bosque';
    expect(startKaguyaDrill(c, 'ferramentas')).toBe(false);
    c.map = KAGUYA_DRILL_MAP;
    expect(startKaguyaDrill(c, 'ferramentas')).toBe(true);
  });

  it('cobra os calços na entrega e retoma o transporte do mesmo dia após recarga', () => {
    let c = player();
    expect(startKaguyaDrill(c, 'espora')).toBe(false);
    expect(startKaguyaDrill(c, 'ferramentas')).toBe(true);
    expect(braceKaguyaDrill(c, ['centro', 'centro', 'centro'])).toBe(false);
    expect(braceKaguyaDrill(c, answers(c))).toBe(true);
    expect(finishKaguyaDrill(c)).toBeUndefined();
    c = decode(JSON.stringify(c));
    expect(kaguyaDrillCarrying(c)).toBe(true);
    expect(c).toMatchObject({ hp: 18, stamina: 20, actions: 3 });
    delivery(c);
    const initial = c.statXp.Força;
    expect(finishKaguyaDrill(c)).toMatchObject({ mastery: 0, nightfall: false });
    expect(c.statXp.Força).toBeCloseTo(initial + .7);
    expect(c).toMatchObject({ hp: 18, stamina: 16, actions: 2 });
    expect(kaguyaDrillCarrying(c)).toBe(false);
    expect(kaguyaDrillDone(c)).toBe(true);
    expect(finishKaguyaDrill(c)).toBeUndefined();
  });

  it('retoma um transporte anterior na trilha e aponta para o novo suporte', () => {
    let c = player();
    expect(startKaguyaDrill(c, 'ferramentas')).toBe(true);
    expect(braceKaguyaDrill(c, answers(c))).toBe(true);
    Object.assign(c, { version: '0.5.89', map: 'bosque', x: 628, y: 178 });
    c = decode(JSON.stringify(c));
    expect(c.map).toBe('bosque');
    expect(kaguyaDrill(c)).toBeUndefined();
    expect(kaguyaDrillCarrying(c)).toBe(false);
    expect(kaguyaDrillProgress(c)).toMatchObject({ carrying: true, target: KAGUYA_DRILL_REST });
    expect(finishKaguyaDrill(c)).toBeUndefined();
    c.map = KAGUYA_DRILL_MAP;
    delivery(c);
    expect(finishKaguyaDrill(c)?.nightfall).toBe(false);
  });

  it('respeita o laudo, o custo de PV e RES e a interrupção durante alertas', () => {
    const c = player();
    c.profile.clan = 'Kaguya';
    learn(c, KAGUYA_SPUR, 35);
    expect(startKaguyaDrill(c, 'espora')).toBe(false);
    c.flags['missao-kaguya-maca-da-ronda'] = 'concluida';
    c.hp = 4;
    expect(startKaguyaDrill(c, 'espora')).toBe(false);
    c.hp = 18;
    expect(startKaguyaDrill(c, 'espora')).toBe(true);
    expect(kaguyaDrill(c)?.loads).toHaveLength(4);
    c.flags['classico-capitulo'] = 10;
    expect(braceKaguyaDrill(c, answers(c))).toBe(false);
    expect(stopKaguyaDrill(c)).toBe(true);
    expect(c).toMatchObject({ hp: 18, stamina: 20, actions: 3 });
    c.flags['classico-capitulo'] = 11;
    c.actions = 1;
    expect(startKaguyaDrill(c, 'espora')).toBe(true);
    expect(braceKaguyaDrill(c, answers(c))).toBe(true);
    delivery(c);
    expect(finishKaguyaDrill(c)).toMatchObject({ mastery: expect.any(Number), nightfall: true });
    expect(c).toMatchObject({ hp: 14, stamina: 15, actions: 0, period: 2 });
    expect(c.jutsus[KAGUYA_SPUR]).toBeGreaterThan(35);
  });
});

describe('A maca da ronda', () => {
  function rescuer() {
    const c = fresh('equilibrado', 64);
    c.profile.clan = 'Kaguya';
    Object.assign(c, { version: '0.5.63', map: 'hospital', era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  function at(c: Campaign, point: { x: number; y: number }) {
    Object.assign(c, { map: 'bosque', x: point.x, y: point.y });
  }

  it('requer o treino, abre os pontos das ferramentas depois de examinar, e guarda a coleta durante a escolta', () => {
    let c = rescuer();
    expect(startKaguyaRescue(c)).toBe(false);
    learn(c, KAGUYA_SPUR, 35);
    c.period = 2;
    expect(startKaguyaRescue(c)).toBe(false);
    c.period = 1;
    expect(startKaguyaRescue(c)).toBe(true);
    expect(startKaguyaRescue(c)).toBe(false);
    expect(kaguyaRescueSpots(c, 'bosque')).toEqual([KAGUYA_BRACE]);
    const [wedge, rope] = KAGUYA_PARTS;
    at(c, wedge);
    expect(collectKaguyaPart(c, wedge.id)).toBe(false);
    expect(planKaguyaParts(c)).toBe(false);
    at(c, KAGUYA_BRACE);
    expect(planKaguyaParts(c)).toBe(true);
    expect(planKaguyaParts(c)).toBe(false);
    at(c, wedge);
    expect(collectKaguyaPart(c, wedge.id)).toBe(true);
    expect(collectKaguyaPart(c, wedge.id)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(kaguyaRescueSpots(c, 'bosque')).toEqual([KAGUYA_BRACE, rope]);
    at(c, rope);
    c.flags['bosque-iori'] = 'escolta';
    expect(kaguyaRescueSpots(c, 'bosque')).toEqual([]);
    expect(collectKaguyaPart(c, rope.id)).toBe(false);
    c.flags['bosque-iori'] = 'relato';
    expect(collectKaguyaPart(c, rope.id)).toBe(true);
    expect(kaguyaRescueSpots(c, 'bosque')).toEqual([KAGUYA_BRACE]);
  });

  it.each(['espora', 'ferramentas'] as const)('usa %s respeitando os custos e entrega uma vez no Hospital', method => {
    let c = rescuer();
    learn(c, KAGUYA_SPUR, 35);
    expect(startKaguyaRescue(c)).toBe(true);
    at(c, KAGUYA_BRACE);
    Object.assign(c, { hp: 4, stamina: 5 });
    expect(releaseKaguyaStretcher(c, 'espora')).toBe(false);
    Object.assign(c, { hp: 5, stamina: 4 });
    expect(releaseKaguyaStretcher(c, 'espora')).toBe(false);
    if (method === 'espora') {
      c.stamina = 5;
    } else {
      Object.assign(c, { hp: 1, stamina: 0 });
      expect(planKaguyaParts(c)).toBe(true);
      for (const part of KAGUYA_PARTS) {
        at(c, KAGUYA_BRACE);
        expect(releaseKaguyaStretcher(c, 'ferramentas')).toBe(false);
        at(c, part);
        expect(collectKaguyaPart(c, part.id)).toBe(true);
      }
      expect(releaseKaguyaStretcher(c, 'ferramentas')).toBe(false);
      at(c, KAGUYA_BRACE);
    }
    expect(releaseKaguyaStretcher(c, method)).toBe(true);
    expect(releaseKaguyaStretcher(c, method)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(c).toMatchObject({ hp: 1, stamina: 0, actions: 3 });
    expect(kaguyaRescueMethod(c)).toBe(method);
    expect(kaguyaRescueSpots(c, 'bosque')).toEqual([]);
    expect(finishKaguyaRescue(c)).toBeUndefined();
    const { xp, ryo } = c;
    const compresses = c.inventory[WOODS_COMPRESS.id] ?? 0;
    Object.assign(c, { map: 'hospital', period: 2 });
    expect(finishKaguyaRescue(c)).toBeUndefined();
    c.period = 1;
    expect(finishKaguyaRescue(c)?.mastery).toBeCloseTo(method === 'espora' ? 9.9 : 5.7);
    expect(finishKaguyaRescue(c)).toBeUndefined();
    expect(kaguyaRescueStage(c)).toBe('concluida');
    expect(c).toMatchObject({ xp: xp + 70, ryo: ryo + 55, actions: 3, hp: 1, stamina: 0 });
    expect(c.inventory[WOODS_COMPRESS.id]).toBe(compresses + 1);
  });
});

describe('Dicas do clã', () => {
  function player(clan: string) {
    const c = fresh('equilibrado', 65);
    c.profile.clan = clan;
    Object.assign(c, { version: '0.5.64', map: 'rua', era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  const clanMentors = [
    ['Nara', NARA_SHADOW, 'Shikamaru', 'campo'],
    ['Yamanaka', YAMANAKA_PULSE, 'Ino', 'campo'],
    ['Aburame', ABURAME_SWARM, 'Shino', 'campo'],
    ['Inuzuka', INUZUKA_DASH, 'Kiba', 'campo'],
    ['Sarutobi', SARUTOBI_EMBERS, 'Asuma', 'campo'],
    ['Kurama', KURAMA_VEIL, 'Kurenai', 'campo'],
    ['Chinoike', CHINOIKE_GAZE, 'Aki', 'torre'],
    ['Senju', SENJU_BREATH, 'Kaede', 'hospital'],
    ['Kaguya', KAGUYA_SPUR, 'Kaede', 'hospital'],
    ['Uzumaki', UZUMAKI_SEAL, 'Aki', 'torre'],
    ['Hōzuki', HOZUKI_WATER, 'Aki', 'torre'],
    ['Hyūga', 'juken-inicial', 'Hinata', 'campo'],
    ['Uchiha', SHARINGAN_READING, 'Aki', 'torre'],
    ['Fūma', FUMA_RETURN, 'Tenten', 'campo'],
    ['Yuki', HYOTON, 'caderno da família Yuki', 'campo'],
    ['Akimichi', AKIMICHI_ROLL, 'Chōji', 'campo'],
  ] as const;

  it('cobre todos os clãs disponíveis na criação', () => {
    expect(clanMentors.map(([clan]) => clan).sort()).toEqual(CLAN_NAMES.filter(clan => clan !== 'Sem clã').sort());
  });

  it.each(clanMentors)('mostra a oferta real de %s no local correto', (clan, technique, coach, map) => {
    const c = player(clan);
    learn(c, technique, 35);
    if (clan === 'Hyūga') c.flags['byakugan-visao-de-campo'] = true;
    if (clan === 'Inuzuka') c.flags['inuzuka-companheiro'] = 'Kumo';
    if (clan === 'Uchiha') c.flags['classico-capitulo'] = 11;
    const guide = clanGuide(decode(JSON.stringify(c)));
    expect(guide.status).toBe('Missão disponível');
    expect(guide.detail).toContain(coach);
    expect(guide.target?.map).toBe(map);
    if (clan === 'Yuki') expect(guide.target?.spotId).toBe('meditacao');
    else expect(guide.target?.spot).toBeDefined();
    expect(guide.active).toBeUndefined();
  });

  it('mostra graduações, domínio, requisito de atributo e horário em vez de antecipar a oferta', () => {
    const c = player('Nara');
    c.era = 'academia';
    c.rank = 'Estudante da Academia';
    expect(clanGuide(c)).toMatchObject({ status: 'Academia' });
    c.era = 'classico';
    c.rank = 'Genin';
    c.stats.Inteligência = 2;
    expect(clanGuide(c)).toMatchObject({ title: 'Onde termina a sombra', status: 'Requisitos de treino' });
    expect(clanGuide(c).detail).toContain('Inteligência 2/5');
    learn(c, NARA_SHADOW, 35);
    c.period = 0;
    expect(clanGuide(c).status).toBe('Disponível à tarde');
    c.profile.clan = 'Hyūga';
    learn(c, 'juken-inicial', 30);
    expect(clanGuide(c).detail).toContain('30/45%');
    c.profile.clan = 'Uchiha';
    expect(clanGuide(c)).toMatchObject({ status: 'Campanha' });
    expect(clanGuide(c).title).not.toContain('assinatura');
  });

  it('indica o próximo mapa e o retorno ao mentor, inclusive em saves antigos ou enquanto a floresta está fechada', () => {
    const c = player('Hōzuki');
    learn(c, HOZUKI_WATER, 40);
    c.map = 'torre';
    expect(startHozukiCistern(c)).toBe(true);
    expect(clanGuide(c)).toMatchObject({ active: true, target: { map: 'bosque' } });
    c.seen.push('cisterna');
    expect(clanGuide(c).target?.map).toBe('cisterna');
    c.flags['bosque-iori'] = 'escolta';
    expect(clanGuide(c)).toMatchObject({ active: true, status: 'Pausada' });
    expect(clanGuide(c).target).toBeUndefined();
    c.flags['bosque-iori'] = 'relato';
    Object.assign(c, { map: 'cisterna', x: HOZUKI_SLIT.x, y: HOZUKI_SLIT.y, chakra: 18 });
    expect(recoverHozukiCylinder(c, HOZUKI_SLIT.id)).toBe(true);
    expect(clanGuide(decode(JSON.stringify(c))).target?.map).toBe('torre');
  });

  it('distingue os treinos, o caderno Yuki, o local alternativo de Tenten e as missões sem clã', () => {
    const c = player('Akimichi');
    learn(c, AKIMICHI_EXPANSION, 35);
    expect(clanGuide(c)).toMatchObject({ title: 'Circuito da expansão', status: 'Requisitos de treino', target: { map: 'campo' } });
    c.profile.clan = 'Yuki';
    expect(clanGuide(c)).toMatchObject({ title: 'Caderno da família Yuki', target: { map: 'campo', spotId: 'meditacao' } });
    c.profile.clan = 'Fūma';
    c.day = 22;
    expect(clanGuide(c)).toMatchObject({ title: 'A curva da shuriken', target: { map: 'bosque' } });
    learn(c, FUMA_RETURN, 35);
    expect(clanGuide(c)).toMatchObject({ title: 'A curva de volta', target: { map: 'bosque' } });
    c.profile.clan = 'Kurama';
    expect(clanGuide(c)).toMatchObject({ title: 'A direção do reflexo', target: { map: 'campo' } });
    c.profile.clan = 'Chinoike';
    expect(clanGuide(c)).toMatchObject({ title: 'A página sem assinatura', target: { map: 'torre' } });
    c.profile.clan = 'Sem clã';
    expect(clanGuide(c)).toMatchObject({ title: 'O Shinobi Desaparecido', target: { map: 'torre', spot: TOWER_RECEPTION } });
    expect(clanGuide(c).detail).toContain('Aki');
  });

  it('aponta para Daizen com uma ordem da equipe e acompanha Iori quando a busca é aceita', () => {
    const c = player('Sem clã');
    c.flags['genin-etapa'] = 'suprimentos-ordem';
    expect(clanGuide(c)).toMatchObject({ title: 'Suprimentos do campo', status: 'Missão Rank D disponível', target: { spot: TOWER_DESK } });
    expect(deferMission(c, 'suprimentos-ordem')).toBe(true);
    expect(clanGuide(c).status).toBe('Ordem adiada');
    expect(acceptMission(c, 'suprimentos-ordem')).toBe(true);
    expect(clanGuide(c).detail).toContain('0/3');
    expect(pauseAssignment(c, true)).toBe(true);
    expect(clanGuide(c)).toMatchObject({ status: 'Ordem pausada', target: { spot: TOWER_DESK } });

    c.flags['genin-etapa'] = 'concluida';
    c.map = 'torre';
    expect(startWoodsSearch(c)).toBe(true);
    expect(clanGuide(c).target?.spot).toEqual(SEARCH_CLUES[1]);
    c.map = 'bosque';
    for (const clue of SEARCH_CLUES) expect(recordSearchClue(c, clue.id)).toBe(true);
    expect(clanGuide(decode(JSON.stringify(c))).target?.spot).toEqual(SEARCH_THREAT);
    expect(passWoodsThreat(c, { kind: 'despistou', score: 0.9 })).toBe(true);
    expect(clanGuide(c).target?.spot).toEqual(SEARCH_IORI);
    expect(startWoodsEscort(c)).toBe(true);
    expect(clanGuide(c).target?.spot?.id).toBe('iori-saida-oeste');
    Object.assign(c, { x: WOODS_EXIT.x + WOODS_EXIT.w, y: WOODS_ENTRY.y });
    expect(finishWoodsEscort(c)).toBe(true);
    expect(clanGuide(c).target?.spot).toEqual(TOWER_RECEPTION);
  });

  it('liga o guia de taijutsu aos treinos reais, aos seus requisitos e à ação disponível', () => {
    const c = player('Sem clã');
    const lee = taijutsuGuide(c);
    expect(lee).toMatchObject({ title: 'Cadência com Rock Lee', status: 'Preparação', target: { spot: { id: 'rock-lee' } } });
    expect(lee?.detail).toContain('amizade ou respeito');
    c.npcs['rock-lee'].bond.respeito = 10;
    c.map = 'campo'; c.quest = 'aula';
    expect(taijutsuGuide(c)?.status).toBe('Treino opcional');
    expect(completeFieldDrill(c, 'rock-lee', 0.75)?.passed).toBe(true);
    expect(taijutsuGuide(c)).toMatchObject({ title: 'Condicionamento com Guy', target: { spot: { id: 'guy' } } });
    expect(completeFieldDrill(c, 'guy', 0.75)?.passed).toBe(true);
    c.stats.Taijutsu = 4;
    expect(taijutsuGuide(c)?.detail).toContain('Taijutsu 4/5');
    c.stats.Taijutsu = 5;
    c.stats.Resistência = 4;
    c.actions = 0;
    expect(taijutsuGuide(c)?.status).toBe('Sem ações de treino');
    c.actions = 1;
    expect(completeCounterstepDrill(c, 0.85)?.passed).toBe(true);
    expect(taijutsuGuide(c)).toBeUndefined();
    expect(clanGuide(c).title).toBe('O Shinobi Desaparecido');
    c.profile.clan = 'Akimichi';
    expect(taijutsuGuide(c)).toBeUndefined();
  });
});

describe('Sala dos Ecos Kurama', () => {
  function visitor() {
    const c = fresh();
    c.profile.clan = 'Kurama';
    Object.assign(c, { map: KURAMA_ROOM_MAP, x: KURAMA_ROOM_BOOK.x, y: KURAMA_ROOM_BOOK.y,
      era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3, stamina: 23, chakra: 22 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  const at = (c: Campaign, spot: { x: number; y: number }) => Object.assign(c, { x: spot.x, y: spot.y });

  it('mantém Kurenai no Campo e respeita viagem de equipe, horário e alerta', () => {
    const c = visitor();
    expect(kuramaRoomKurenai(c)).toBe(true);
    expect(npcAgenda(c).find(npc => npc.id === 'kurenai')).toMatchObject(KURAMA_ROOM_KURENAI);
    expect(npcAgenda(c, false, 1, 'campo').find(npc => npc.id === 'kurenai')?.map).toBe('campo');
    c.period = 0;
    expect(startKuramaRoom(c, 'escuta')).toBe(false);
    c.period = 1;
    c.flags['classico-capitulo'] = 10;
    expect(startKuramaRoom(c, 'escuta')).toBe(false);
    c.flags['classico-capitulo'] = CHAPTERS.findIndex(chapter => chapter.id === 'gaara');
    c.flags['equipe-em-campo'] = 'gaara';
    c.flags.sensei = 'kurenai';
    expect(kuramaRoomKurenai(c)).toBe(false);
    expect(startKuramaRoom(c, 'escuta')).toBe(false);
  });

  it('valida a fonte no posto de escuta, retoma a série no mesmo dia e cobra uma vez no caderno', () => {
    let c = visitor();
    expect(startKuramaRoom(c, 'veu')).toBe(false);
    expect(startKuramaRoom(c, 'escuta')).toBe(true);
    expect(recordKuramaRoomRound(c, kuramaRoomTrial(c)!.round.source)).toBe(false);
    at(c, KURAMA_ROOM_BELLS);
    const first = kuramaRoomTrial(c)!;
    expect(recordKuramaRoomRound(c, (first.round.source + 1) % 3)).toBe(false);
    expect(recordKuramaRoomRound(c, first.round.source)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(kuramaRoomTrial(c)).toMatchObject({ matches: 1, target: KURAMA_ROOM_BELLS });
    expect(recordKuramaRoomRound(c, kuramaRoomTrial(c)!.round.source)).toBe(true);
    expect(finishKuramaRoom(c)).toBeUndefined();
    at(c, KURAMA_ROOM_BOOK);
    const before = c.statXp.Percepção;
    expect(finishKuramaRoom(c)).toEqual({ mastery: 0, nightfall: false });
    expect(c.statXp.Percepção).toBeCloseTo(before + .7);
    expect(c).toMatchObject({ actions: 2, stamina: 20, chakra: 22 });
    expect(kuramaRoomDone(c)).toBe(true);
    expect(startKuramaRoom(c, 'escuta')).toBe(false);
  });

  it('usa ritmo e timbre no treino com o Véu e registra o custo real na última ação', () => {
    const c = visitor();
    learn(c, KURAMA_VEIL, 35);
    c.flags['missao-kurama-o-eco-na-trilha'] = 'concluida';
    c.chakra = 6;
    expect(startKuramaRoom(c, 'veu')).toBe(false);
    c.chakra++;
    c.actions = 1;
    expect(startKuramaRoom(c, 'veu')).toBe(true);
    at(c, KURAMA_ROOM_BELLS);
    for (let i = 0; i < 3; i++) {
      const { start, reply, source } = kuramaRoomTrial(c)!.round;
      expect(reply.filter((note, index) => note.rhythm === start[index].rhythm && note.tone === start[index].tone)).toHaveLength(1);
      expect(reply.filter((note, index) => note.rhythm === start[index].rhythm)).toHaveLength(2);
      expect(recordKuramaRoomRound(c, source)).toBe(true);
    }
    at(c, KURAMA_ROOM_BOOK);
    expect(finishKuramaRoom(c)).toMatchObject({ mastery: expect.any(Number), nightfall: true });
    expect(c).toMatchObject({ actions: 0, stamina: 23, chakra: 0, period: 2 });
    expect(c.jutsus[KURAMA_VEIL]).toBeGreaterThan(35);
  });
});

describe('O eco na trilha', () => {
  function listener(seed = 42) {
    const c = fresh('equilibrado', seed);
    c.profile.clan = 'Kurama';
    Object.assign(c, { version: '0.5.65', map: 'campo', era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  function at(c: Campaign, point: { x: number; y: number }) {
    Object.assign(c, { map: 'bosque', x: point.x, y: point.y });
  }

  it('só registra uma escuta se houver chakra, mantém a pista após recarregar e pausa durante a escolta', () => {
    let c = listener();
    expect(startKuramaEcho(c)).toBe(false);
    learn(c, KURAMA_VEIL, 35);
    c.period = 0;
    expect(startKuramaEcho(c)).toBe(false);
    c.period = 1;
    expect(startKuramaEcho(c)).toBe(true);
    expect(startKuramaEcho(c)).toBe(false);
    const [north, south] = KURAMA_PROBES;
    expect(clanGuide(c)).toMatchObject({ active: true, target: { map: 'bosque' } });
    expect(kuramaEchoNotes(c)).toEqual([]);
    at(c, north);
    c.chakra = 6;
    expect(listenWithKuramaVeil(c, north.id)).toBe(false);
    c.chakra = 14;
    expect(listenWithKuramaVeil(c, south.id)).toBe(false);
    expect(listenWithKuramaVeil(c, north.id)).toBe(true);
    expect(listenWithKuramaVeil(c, north.id)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(c.chakra).toBe(7);
    expect(kuramaEchoNotes(c)).toEqual([north]);
    expect(kuramaEchoSpots(c, 'bosque')).toEqual([south]);
    at(c, south);
    c.flags['bosque-iori'] = 'escolta';
    expect(kuramaEchoSpots(c, 'bosque')).toEqual([]);
    expect(listenWithKuramaVeil(c, south.id)).toBe(false);
    c.flags['bosque-iori'] = 'relato';
    expect(listenWithKuramaVeil(c, south.id)).toBe(true);
    expect(c.chakra).toBe(0);
    expect(kuramaEchoSpots(c, 'bosque')).toEqual(KURAMA_SOURCES);
  });

  it.each([[42, 0], [43, 1], [44, 2]] as const)('revela só as características corretas e paga uma vez (%s, %s)', (seed, index) => {
    let c = listener(seed);
    learn(c, KURAMA_VEIL, 35);
    expect(startKuramaEcho(c)).toBe(true);
    const source = KURAMA_SOURCES[index];
    at(c, source);
    expect(checkKuramaSource(c, source.id)).toBeUndefined();
    c.chakra = 18;
    for (const probe of KURAMA_PROBES) {
      at(c, probe);
      expect(listenWithKuramaVeil(c, probe.id)).toBe(true);
    }
    c = decode(JSON.stringify(c));
    const [north, south] = KURAMA_PROBES;
    expect(kuramaEchoClue(c, north)).toContain(`selo de ${source.seal}`);
    expect(kuramaEchoClue(c, south)).toContain(kuramaKnotsLabel(source));
    const wrong = KURAMA_SOURCES[(index + 1) % KURAMA_SOURCES.length];
    at(c, wrong);
    expect(checkKuramaSource(c, wrong.id)).toBe('reflexo');
    expect(kuramaEchoStage(c)).toBe('origem');
    expect(c.chakra).toBe(4);
    at(c, source);
    expect(checkKuramaSource(c, source.id)).toBe('sineta');
    expect(checkKuramaSource(c, source.id)).toBeUndefined();
    expect(finishKuramaEcho(c)).toBeUndefined();
    expect(clanGuide(c)).toMatchObject({ active: true, target: { map: 'campo' } });
    const { xp, ryo } = c;
    const trust = c.npcs.kurenai.bond.confianca;
    Object.assign(c, { map: 'campo', period: 0 });
    expect(finishKuramaEcho(c)).toBeUndefined();
    c.period = 1;
    expect(finishKuramaEcho(c)).toEqual({ mastery: 8.5 });
    expect(finishKuramaEcho(c)).toBeUndefined();
    expect(kuramaEchoStage(c)).toBe('concluida');
    expect(c).toMatchObject({ xp: xp + 75, ryo: ryo + 55, actions: 3 });
    expect(c.npcs.kurenai.bond.confianca).toBe(trust + 4);
  });
});

describe('Circuito dos anteparos Fūma', () => {
  const point = (c: Campaign, spot: { x: number; y: number }) => Object.assign(c, { x: spot.x, y: spot.y });

  function visitor(clan = 'Fūma') {
    const c = fresh();
    c.profile.clan = clan;
    Object.assign(c, { map: FUMA_POST_MAP, era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3, stamina: 24 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    c.inventory.shuriken = 0;
    point(c, FUMA_POST_RACK);
    return c;
  }

  it('mantém Tenten em seus outros locais e respeita a escolta, o período e o convite', () => {
    const c = visitor('Sem clã');
    expect(fumaPostInstructor(c)).toBe(true);
    expect(npcAgenda(c).find(npc => npc.id === 'tenten')).toMatchObject(FUMA_POST_TENTEN);
    expect(npcAgenda(c, false, 1, 'campo').find(npc => npc.id === 'tenten')?.map).toBe('campo');
    c.day = 22;
    expect(npcAgenda(c, false, 1, 'bosque').find(npc => npc.id === 'tenten')?.map).toBe('bosque');
    expect(startFumaPost(c, 'madeira')).toBe(false);
    c.npcs.tenten.bond.confianca = FUMA_POST_TRUST;
    c.period = 0;
    expect(startFumaPost(c, 'madeira')).toBe(false);
    c.period = 1;
    c.flags['bosque-iori'] = 'escolta';
    expect(startFumaPost(c, 'madeira')).toBe(false);
    c.flags['bosque-iori'] = 'relato';
    expect(startFumaPost(c, 'madeira')).toBe(true);
    expect(stopFumaPost(c)).toBe(true);
    expect(c).toMatchObject({ actions: 3, stamina: 24, inventory: { shuriken: 0 } });
  });

  it('registra uma série básica por dia e retoma os alvos após carregar', () => {
    let c = visitor();
    const [cedar, stone] = FUMA_POST_RANGES;
    const initial = c.statXp.Bukijutsu;
    expect(startFumaPost(c, 'retorno')).toBe(false);
    expect(startFumaPost(c, 'madeira')).toBe(true);
    point(c, stone);
    expect(hitFumaPostRange(c, stone.id)).toBe(false);
    point(c, cedar);
    expect(hitFumaPostRange(c, cedar.id)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(c.map).toBe(FUMA_POST_MAP);
    expect(fumaPostTrial(c)).toMatchObject({ hits: 1, lane: 'baixa', target: stone });
    point(c, stone);
    expect(hitFumaPostRange(c, stone.id)).toBe(true);
    expect(finishFumaPost(c)).toBeUndefined();
    point(c, FUMA_POST_RACK);
    expect(finishFumaPost(c)).toMatchObject({ mastery: 0, nightfall: false });
    expect(c).toMatchObject({ actions: 2, stamina: 20, inventory: { shuriken: 0 } });
    expect(c.statXp.Bukijutsu).toBeCloseTo(initial + .7);
    expect(fumaPostDone(c)).toBe(true);
    expect(startFumaPost(c, 'madeira')).toBe(false);
    expect(finishFumaPost(c)).toBeUndefined();
  });

  it('ensina domínio após a missão concluída e registra a última ação disponível', () => {
    const c = visitor();
    c.day = 21;
    c.actions = 1;
    c.flags['missao-fuma-a-curva-de-volta'] = 'concluida';
    learn(c, FUMA_RETURN, 35);
    expect(startFumaPost(c, 'retorno')).toBe(true);
    expect(fumaPostTrial(c)).toMatchObject({ total: 3, lane: 'baixa' });
    for (const pointOnRange of [...FUMA_POST_RANGES, FUMA_POST_RANGES[0]]) {
      point(c, pointOnRange);
      expect(hitFumaPostRange(c, pointOnRange.id)).toBe(true);
    }
    point(c, FUMA_POST_RACK);
    expect(finishFumaPost(c)).toMatchObject({ mastery: expect.any(Number), nightfall: true });
    expect(c).toMatchObject({ stamina: 17, actions: 0, period: 2, inventory: { shuriken: 0 } });
    expect(c.jutsus[FUMA_RETURN]).toBeGreaterThan(35);
  });
});

describe('A curva de volta', () => {
  function thrower() {
    const c = fresh('equilibrado', 67);
    c.profile.clan = 'Fūma';
    Object.assign(c, { version: '0.5.66', map: 'campo', era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    c.inventory.shuriken = 1;
    return c;
  }

  function at(c: Campaign, point: { x: number; y: number }) {
    Object.assign(c, { map: 'bosque', x: point.x, y: point.y });
  }

  it('recolhe a arma de um arremesso interrompido após carregar o save e impede duplicação', () => {
    let c = thrower();
    const [first, second] = FUMA_STATIONS;
    expect(startFumaField(c)).toBe(false);
    learn(c, FUMA_RETURN, 35);
    c.period = 0;
    expect(startFumaField(c)).toBe(false);
    c.period = 1;
    expect(startFumaField(c)).toBe(true);
    expect(fumaFieldSpots(c, 'bosque')).toEqual([first]);
    at(c, second);
    expect(launchFumaThrow(c, second)).toBe(false);
    at(c, first);
    const stamina = c.stamina;
    c.stamina = 4;
    expect(launchFumaThrow(c, first)).toBe(false);
    c.stamina = stamina;
    c.inventory.shuriken = 0;
    expect(launchFumaThrow(c, first)).toBe(false);
    c.inventory.shuriken = 1;
    expect(launchFumaThrow(c, first)).toBe(true);
    expect(launchFumaThrow(c, first)).toBe(false);
    expect(c.inventory.shuriken).toBe(0);
    c = decode(JSON.stringify(c));
    expect(c.stamina).toBe(stamina - 5);
    expect(fumaFieldSpots(c, 'bosque')).toEqual([first.landing]);
    expect(recoverFumaThrow(c, first.landing.id)).toBe(false);
    at(c, first.landing);
    c.flags['bosque-iori'] = 'escolta';
    expect(fumaFieldSpots(c, 'bosque')).toEqual([]);
    expect(recoverFumaThrow(c, first.landing.id)).toBe(false);
    c.flags['bosque-iori'] = 'relato';
    expect(recoverFumaThrow(c, first.landing.id)).toBe(true);
    expect(recoverFumaThrow(c, first.landing.id)).toBe(false);
    expect(c.inventory.shuriken).toBe(1);
    expect(fumaFieldSpots(c, 'bosque')).toEqual([first]);
  });

  it.each(['campo', 'bosque'] as const)('devolve o estoque ao aparar e permite relatar a Tenten em %s à tarde', map => {
    let c = thrower();
    c.map = map;
    if (map === 'bosque') c.day = 22;
    learn(c, FUMA_RETURN, 35);
    expect(startFumaField(c)).toBe(true);
    const initial = c.stamina;
    for (const station of FUMA_STATIONS) {
      at(c, station);
      expect(catchFumaThrow(c, station)).toBe(false);
      expect(launchFumaThrow(c, station)).toBe(true);
      expect(catchFumaThrow(c, station)).toBe(true);
      expect(catchFumaThrow(c, station)).toBe(false);
      expect(c.inventory.shuriken).toBe(1);
    }
    c = decode(JSON.stringify(c));
    expect(c.stamina).toBe(initial - 10);
    expect(fumaFieldStage(c)).toBe('relato');
    expect(fumaFieldSpots(c, 'bosque')).toEqual([]);
    const { xp, ryo } = c;
    const respect = c.npcs.tenten.bond.respeito;
    Object.assign(c, { map, period: 0 });
    expect(finishFumaField(c)).toBeUndefined();
    c.period = 1;
    expect(finishFumaField(c)).toEqual({ mastery: 8.5 });
    expect(finishFumaField(c)).toBeUndefined();
    expect(c).toMatchObject({ xp: xp + 75, ryo: ryo + 55, actions: 3 });
    expect(c.npcs.tenten.bond.respeito).toBe(respect + 4);
  });

});

describe('Anexo das Chapas Chinoike', () => {
  function visitor() {
    const c = fresh();
    c.profile.clan = 'Chinoike';
    Object.assign(c, { map: CHINOIKE_ROOM_MAP, x: CHINOIKE_ROOM_BOOK.x, y: CHINOIKE_ROOM_BOOK.y,
      era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3, stamina: 23, chakra: 23 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }
  const at = (c: Campaign, spot: { x: number; y: number }) => Object.assign(c, { x: spot.x, y: spot.y });

  it('valida as estações, conserva a impressão no save e cobra uma vez no registro', () => {
    let c = visitor();
    expect(startChinoikeRoom(c, 'verso')).toBe(false);
    expect(startChinoikeRoom(c, 'contorno')).toBe(true);
    const { marks } = chinoikeRoomTrial(c)!;
    expect(printChinoikeRoomPlate(c, marks)).toBe(false);
    at(c, CHINOIKE_ROOM_PLATE);
    expect(printChinoikeRoomPlate(c, [0, 0, 0])).toBe(false);
    expect(printChinoikeRoomPlate(c, marks)).toBe(true);
    expect(finishChinoikeRoom(c)).toBeUndefined();
    c = decode(JSON.stringify(c));
    expect(chinoikeRoomTrial(c)).toMatchObject({ ready: true, target: CHINOIKE_ROOM_BOOK });
    at(c, CHINOIKE_ROOM_BOOK);
    const before = c.statXp.Percepção;
    expect(finishChinoikeRoom(c)).toEqual({ mastery: 0, nightfall: false });
    expect(c).toMatchObject({ actions: 2, stamina: 20, chakra: 23 });
    expect(c.statXp.Percepção).toBeCloseTo(before + .7);
    expect(startChinoikeRoom(c, 'contorno')).toBe(false);
  });

  it('exige o relatório, espelha Leste e Oeste e usa o custo do Olhar Escarlate', () => {
    const c = visitor();
    learn(c, CHINOIKE_GAZE, 35);
    expect(startChinoikeRoom(c, 'verso')).toBe(false);
    c.flags['missao-chinoike-lacre-da-expedicao'] = 'concluida';
    c.chakra = CHINOIKE_ROOM_COSTS.verso.chakra;
    c.actions = 1;
    expect(startChinoikeRoom(c, 'verso')).toBe(true);
    at(c, CHINOIKE_ROOM_PLATE);
    const { marks } = chinoikeRoomTrial(c)!;
    expect(printChinoikeRoomPlate(c, marks)).toBe(false);
    expect(printChinoikeRoomPlate(c, marks.map(mirrorPlateMark))).toBe(true);
    at(c, CHINOIKE_ROOM_BOOK);
    expect(finishChinoikeRoom(c)).toMatchObject({ mastery: expect.any(Number), nightfall: true });
    expect(c).toMatchObject({ actions: 0, stamina: 23, chakra: 0, period: 2 });
    expect(c.jutsus[CHINOIKE_GAZE]).toBeGreaterThan(35);
  });

  it('pausa durante alerta e permite cancelar sem cobrança', () => {
    const c = visitor();
    expect(startChinoikeRoom(c, 'contorno')).toBe(true);
    c.flags['classico-capitulo'] = 10;
    at(c, CHINOIKE_ROOM_PLATE);
    expect(printChinoikeRoomPlate(c, chinoikeRoomTrial(c)!.marks)).toBe(false);
    expect(stopChinoikeRoom(c)).toBe(true);
    expect(c).toMatchObject({ actions: 3, stamina: 23, chakra: 23 });
  });
});

describe('O lacre da expedição', () => {
  function reader(seed: number) {
    const c = fresh('equilibrado', seed);
    c.profile.clan = 'Chinoike';
    Object.assign(c, { version: '0.5.67', map: 'torre', era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  function at(c: Campaign, point: { x: number; y: number }, map: Campaign['map'] = 'bosque') {
    Object.assign(c, { map, x: point.x, y: point.y });
  }

  it('pede o livro primeiro e não cobra por um reforço inacessível, suspenso ou sem fôlego', () => {
    const c = reader(42);
    expect(startChinoikeExpedition(c)).toBe(false);
    learn(c, CHINOIKE_GAZE, 35);
    expect(startChinoikeExpedition(c)).toBe(true);
    expect(chinoikeExpeditionSpots(c, 'torre')).toEqual([CHINOIKE_LEDGER]);
    expect(clanGuide(c)).toMatchObject({ active: true, target: { map: 'torre', spot: CHINOIKE_LEDGER } });
    const [north, south] = CHINOIKE_SEALS;
    at(c, north);
    c.stamina = 9;
    expect(weakenChinoikeSeal(c, north)).toBe(false);
    expect(copyChinoikeLedger(c)).toBe(false);
    at(c, CHINOIKE_LEDGER, 'torre');
    expect(copyChinoikeLedger(c)).toBe(true);
    expect(copyChinoikeLedger(c)).toBe(false);
    expect(chinoikeExpeditionSpots(c, 'bosque')).toEqual(CHINOIKE_SEALS);
    at(c, north);
    expect(weakenChinoikeSeal(c, south)).toBe(false);
    expect(readChinoikeSeal(c, north)).toBeUndefined();
    c.flags['bosque-iori'] = 'escolta';
    expect(chinoikeExpeditionSpots(c, 'bosque')).toEqual([]);
    expect(weakenChinoikeSeal(c, north)).toBe(false);
    expect(c.stamina).toBe(9);
    c.flags['bosque-iori'] = 'relato';
    c.stamina = 3;
    expect(weakenChinoikeSeal(c, north)).toBe(false);
    expect(c.stamina).toBe(3);
  });

  it.each([[42, 0], [43, 1]] as const)('preserva os estados e distingue a cópia do original (%s, %s)', (seed, index) => {
    let c = reader(seed);
    learn(c, CHINOIKE_GAZE, 35);
    expect(startChinoikeExpedition(c)).toBe(true);
    at(c, CHINOIKE_LEDGER, 'torre');
    expect(copyChinoikeLedger(c)).toBe(true);
    const seal = CHINOIKE_SEALS[index], copy = CHINOIKE_SEALS[1 - index];
    expect(chinoikeLedgerNote(c)).toContain(seal.mark);
    at(c, copy);
    c.chakra = 18;
    c.stamina = 8;
    expect(weakenChinoikeSeal(c, copy)).toBe(true);
    expect(weakenChinoikeSeal(c, copy)).toBe(false);
    expect(readChinoikeSeal(c, copy)).toBe('replica');
    expect(readChinoikeSeal(c, copy)).toBeUndefined();
    expect(chinoikeExpeditionSpots(c, 'bosque')).toEqual([seal]);
    at(c, seal);
    expect(weakenChinoikeSeal(c, seal)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(chinoikeSealState(c, seal)).toBe('enfraquecido');
    expect(chinoikeSealState(c, copy)).toBe('replica');
    expect(c).toMatchObject({ stamina: 0, chakra: 9 });
    c.chakra = 8;
    expect(readChinoikeSeal(c, seal)).toBeUndefined();
    c.chakra = 9;
    expect(readChinoikeSeal(c, seal)).toBe('folha');
    expect(c.chakra).toBe(0);
    expect(chinoikeExpeditionStage(c)).toBe('relato');
    expect(chinoikeExpeditionSpots(c, 'bosque')).toEqual([]);
    expect(finishChinoikeExpedition(c)).toBeUndefined();
    const { xp, ryo, reputation } = c;
    c.map = 'torre';
    expect(finishChinoikeExpedition(c)).toEqual({ mastery: 8.5 });
    expect(finishChinoikeExpedition(c)).toBeUndefined();
    expect(c).toMatchObject({ xp: xp + 75, ryo: ryo + 60, reputation: reputation + 1, stamina: 0 });
  });
});

describe('Câmara de Medições Yuki', () => {
  function trainee() {
    const c = fresh('equilibrado', 42);
    c.profile.clan = 'Yuki';
    Object.assign(c, { era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3, stamina: 16, chakra: 24 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true, 'classico-capitulo': 11 });
    at(c, YUKI_ROOM_BOOK);
    return c;
  }

  function at(c: Campaign, { x, y }: { x: number; y: number }) {
    Object.assign(c, { map: YUKI_ROOM_MAP, x, y });
  }

  it('deixa a travessia possível nos dois sentidos apenas pelo apoio firme', () => {
    for (const lane of YUKI_ROOM_LANES) {
      for (let y = YUKI_ROOM_WATER.y; y < YUKI_ROOM_WATER.y + YUKI_ROOM_WATER.h; y++) {
        expect(yukiRoomWalkable(lane.x, y)).toBe(false);
        expect(yukiRoomWalkable(lane.x, y, lane)).toBe(true);
        expect(yukiRoomWalkable(lane.x + 16, y, lane)).toBe(false);
        for (const other of YUKI_ROOM_LANES.filter(candidate => candidate !== lane)) {
          expect(yukiRoomWalkable(other.x, y, lane)).toBe(false);
        }
      }
    }
  });

  it('retoma a mesma passarela e debita apenas ao registrar a leitura', () => {
    let c = trainee();
    expect(yukiRoomGuide(c)?.target).toMatchObject({ map: YUKI_ROOM_MAP, spot: YUKI_ROOM_BOOK });
    expect(startYukiRoom(c, 'gelo')).toBe(false);
    expect(startYukiRoom(c, 'madeira')).toBe(true);
    at(c, YUKI_ROOM_GAUGE);
    expect(measureYukiRoom(c)).toBe(false);
    at(c, YUKI_ROOM_BANK);
    expect(crossYukiRoom(c, 'baixo')).toBe(false);
    expect(crossYukiRoom(c, yukiRoomLevel(c).id)).toBe(true);
    at(c, YUKI_ROOM_GAUGE);
    c = decode(JSON.stringify(c));
    const lane = yukiRoomLevel(c);
    expect(yukiRoomBridge(c)).toEqual({ lane, mode: 'madeira' });
    expect(measureYukiRoom(c)).toBe(true);
    expect(finishYukiRoom(c)).toBeUndefined();
    expect(c).toMatchObject({ actions: 3, stamina: 16 });
    expect(yukiRoomGuide(c)?.target).toMatchObject({ map: YUKI_ROOM_MAP, spot: YUKI_ROOM_BOOK });
    at(c, YUKI_ROOM_BOOK);
    expect(finishYukiRoom(c)).toMatchObject({ nightfall: false });
    expect(c).toMatchObject({ actions: 2, stamina: 13, chakra: 24, statXp: { Percepção: .7 } });
    expect(yukiRoomBridge(c)).toBeUndefined();
    expect(yukiRoomDone(c)).toBe(true);
    expect(startYukiRoom(c, 'madeira')).toBe(false);
  });

  it('abre o gelo após a missão, preserva a saída quando a prática fecha e cobra uma vez', () => {
    const c = trainee();
    learn(c, HYOTON, 35);
    c.flags[YUKI_SURVEY.key] = 'concluida';
    expect(startYukiRoom(c, 'gelo')).toBe(true);
    const mastery = c.jutsus[HYOTON];
    at(c, YUKI_ROOM_BANK);
    expect(crossYukiRoom(c, yukiRoomLevel(c).id)).toBe(true);
    at(c, YUKI_ROOM_GAUGE);
    c.period = 2;
    expect(measureYukiRoom(c)).toBe(false);
    expect(yukiRoomBridge(c)?.mode).toBe('gelo');
    c.period = 1;
    expect(measureYukiRoom(c)).toBe(true);
    at(c, YUKI_ROOM_BOOK);
    c.actions = 1;
    expect(finishYukiRoom(c)).toMatchObject({ nightfall: true });
    expect(c).toMatchObject({ actions: 0, period: 2, chakra: 13, stamina: 16, statXp: { 'Controle de chakra': .7 } });
    expect(c.jutsus[HYOTON]).toBeGreaterThan(mastery);
    expect(finishYukiRoom(c)).toBeUndefined();
  });
});

describe('A marca da cheia', () => {
  function surveyor() {
    const c = fresh('equilibrado', 69);
    c.profile.clan = 'Yuki';
    Object.assign(c, { version: '0.5.68', map: 'campo', era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  function at(c: Campaign, point: { x: number; y: number }) {
    Object.assign(c, { map: 'bosque', x: point.x, y: point.y });
  }

  it('a régua fica fora do piso normal, com uma passagem contínua de gelo a partir da ponte', () => {
    expect(onWoodsFloor(YUKI_GAUGE.x, YUKI_GAUGE.y)).toBe(false);
    expect(onYukiIce(YUKI_GAUGE.x, YUKI_GAUGE.y)).toBe(true);
    for (let y = 119; y <= YUKI_GAUGE.y; y++) {
      expect(onWoodsFloor(YUKI_GAUGE.x, y) || onYukiIce(YUKI_GAUGE.x, y)).toBe(true);
    }
    expect(onYukiIce(YUKI_GAUGE.x, YUKI_GAUGE.y + 10)).toBe(false);
  });

  it('libera a anotação só para Yuki com Hyōton e preserva as amarras numa recarga', () => {
    let c = surveyor();
    expect(startYukiSurvey(c)).toBe(false);
    learn(c, HYOTON, 35);
    expect(clanGuide(c)).toMatchObject({ title: 'A marca da cheia', target: { map: 'campo', spotId: 'meditacao' } });
    expect(startYukiSurvey(c)).toBe(true);
    expect(startYukiSurvey(c)).toBe(false);
    expect(yukiSurveySpots(c, 'bosque')).toEqual([YUKI_BANK]);
    at(c, YUKI_GAUGE);
    expect(formYukiIce(c)).toBe(false);
    expect(readYukiGauge(c)).toBe(false);
    at(c, YUKI_BANK);
    c.chakra = 10;
    expect(formYukiIce(c)).toBe(false);
    c.chakra = 11;
    expect(formYukiIce(c)).toBe(true);
    expect(c.chakra).toBe(0);
    expect(yukiIcePath(c)).toBe(false);
    expect(stabilizeYukiIce(c, 'guarda')).toBe(false);
    expect(planYukiRope(c)).toBe(true);
    c = decode(JSON.stringify(c));
    expect(yukiSurveySpots(c, 'bosque')).toEqual([YUKI_BANK, YUKI_ROPE]);
    at(c, YUKI_ROPE);
    c.flags['bosque-iori'] = 'escolta';
    expect(yukiSurveySpots(c, 'bosque')).toEqual([]);
    expect(collectYukiRope(c)).toBe(false);
    c.flags['bosque-iori'] = 'relato';
    expect(collectYukiRope(c)).toBe(true);
    expect(collectYukiRope(c)).toBe(false);
    expect(yukiSurveySpots(c, 'bosque')).toEqual([YUKI_BANK]);
  });

  it.each(['guarda', 'amarras'] as const)('abre o gelo com %s e deixa voltar antes de encerrar no caderno', method => {
    let c = surveyor();
    const guard = method === 'guarda';
    learn(c, HYOTON, 35);
    if (guard) learn(c, HYOTON_GUARD, 35);
    expect(startYukiSurvey(c)).toBe(true);
    at(c, YUKI_BANK);
    Object.assign(c, { chakra: guard ? 19 : 11, stamina: 4 });
    expect(formYukiIce(c)).toBe(true);
    if (!guard) {
      expect(planYukiRope(c)).toBe(true);
      at(c, YUKI_ROPE);
      expect(collectYukiRope(c)).toBe(true);
      at(c, YUKI_BANK);
      expect(stabilizeYukiIce(c, method)).toBe(false);
      c.stamina = 5;
    }
    expect(stabilizeYukiIce(c, method)).toBe(true);
    expect(stabilizeYukiIce(c, method)).toBe(false);
    expect(c.chakra).toBe(0);
    expect(c.stamina).toBe(guard ? 4 : 0);
    expect(yukiSurveySpots(c, 'bosque')).toEqual([YUKI_GAUGE]);
    c = decode(JSON.stringify(c));
    expect(yukiReinforcement(c)).toBe(method);
    expect(yukiIcePath(c)).toBe(true);
    expect(readYukiGauge(c)).toBe(false);
    at(c, YUKI_GAUGE);
    expect(readYukiGauge(c)).toBe(true);
    expect(readYukiGauge(c)).toBe(false);
    expect(yukiIcePath(c)).toBe(true);
    expect(finishYukiSurvey(c)).toBeUndefined();
    const { xp, ryo } = c;
    c.map = 'campo';
    const reward = finishYukiSurvey(c);
    expect(reward?.mastery).toBe(8.5);
    expect(reward?.guardMastery).toBeCloseTo(guard ? 5.7 : 0);
    expect(finishYukiSurvey(c)).toBeUndefined();
    expect(yukiSurveyStage(c)).toBe('concluida');
    expect(yukiIcePath(c)).toBe(false);
    expect(c).toMatchObject({ xp: xp + 80, ryo: ryo + 55, actions: 3 });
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


describe('Pavilhão Akimichi', () => {
  function player(clan: Profile['clan']) {
    const c = fresh('equilibrado', 77);
    Object.assign(c, { version: '0.5.77', era: 'classico', rank: 'Genin', map: AKIMICHI_PATIO_MAP,
      day: 20, period: 1, actions: 3, stamina: 20, x: AKIMICHI_PAVILION.x, y: AKIMICHI_PAVILION.y });
    c.profile.clan = clan;
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('indica a entrada pela rua e preserva Chōji no Campo para os treinos anteriores', () => {
    const c = player('Akimichi');
    expect(akimichiPavilionGuide(c)?.target).toMatchObject({ map: AKIMICHI_PATIO_MAP, spot: AKIMICHI_PAVILION });
    expect(npcAgenda(c).find(npc => npc.id === 'choji')).toMatchObject(AKIMICHI_COACH_POST);
    c.map = 'campo';
    expect(startAkimichiCargo(c, 'leve')).toBe(false);
    expect(akimichiPavilionGuide(c)?.target).toMatchObject({ map: 'rua', spot: AKIMICHI_PATIO_DOOR });
    expect(npcAgenda(c).find(npc => npc.id === 'choji')?.map).toBe('campo');
    relocateAkimichiCargo(c);
    expect(c.map).toBe('campo');
  });

  it('aceita visitantes a partir de 8 de confiança e permite interromper sem gastar recursos', () => {
    const c = player('Sem clã');
    expect(visitAkimichiPavilion(c)).toBe(true);
    expect(visitAkimichiPavilion(c)).toBe(false);
    c.npcs.choji.bond.confianca = 7;
    expect(startAkimichiCargo(c, 'leve')).toBe(false);
    c.npcs.choji.bond.confianca = 8;
    c.period = 0;
    expect(startAkimichiCargo(c, 'leve')).toBe(false);
    c.period = 1;
    expect(startAkimichiCargo(c, 'leve')).toBe(true);
    expect(akimichiCargoSpeed(c)).toBe(.82);
    expect(stopAkimichiCargo(c)).toBe(true);
    expect(akimichiCargoSpeed(c)).toBe(1);
    expect(c).toMatchObject({ actions: 3, stamina: 20 });
    expect(akimichiPavilionDone(c)).toBe(false);
  });

  it('exige força, confere posição e ordem, preserva a carga no save e cobra a entrega uma vez', () => {
    let c = player('Akimichi');
    c.stats.Força = 5;
    expect(startAkimichiCargo(c, 'reforcado')).toBe(false);
    c.stats.Força = 7;
    learn(c, AKIMICHI_EXPANSION, 50);
    expect(akimichiRollLesson(c)).toBeDefined();
    expect(startAkimichiCargo(c, 'reforcado')).toBe(true);
    expect(akimichiCargoSpeed(c)).toBe(.66);
    expect(advanceAkimichiCargo(c, AKIMICHI_CARGO_POSTS.ida.id)).toBe(false);
    expect(finishAkimichiCargo(c)).toBeUndefined();
    ({ x: c.x, y: c.y } = AKIMICHI_CARGO_POSTS.contorno);
    expect(advanceAkimichiCargo(c, AKIMICHI_CARGO_POSTS.contorno.id)).toBe(false);
    ({ x: c.x, y: c.y } = AKIMICHI_CARGO_POSTS.ida);
    expect(advanceAkimichiCargo(c, AKIMICHI_CARGO_POSTS.ida.id)).toBe(true);
    c.map = 'campo';
    c = decode(JSON.stringify(c));
    relocateAkimichiCargo(c);
    expect(c).toMatchObject({ map: AKIMICHI_PATIO_MAP, ...AKIMICHI_PATIO_ENTRY, stamina: 20, actions: 3 });
    expect(akimichiCargo(c)).toMatchObject({ load: 'reforcado', step: 'contorno' });
    ({ x: c.x, y: c.y } = AKIMICHI_CARGO_POSTS.contorno);
    expect(advanceAkimichiCargo(c, AKIMICHI_CARGO_POSTS.contorno.id)).toBe(true);
    ({ x: c.x, y: c.y } = AKIMICHI_PAVILION);
    c.actions = 1;
    expect(finishAkimichiCargo(c)).toEqual({ load: 'reforcado', nightfall: true });
    expect(c).toMatchObject({ stamina: 10, actions: 0, period: 2, statXp: { Força: .75, Resistência: .65 } });
    expect(finishAkimichiCargo(c)).toBeUndefined();
    c = decode(JSON.stringify(c));
    expect(akimichiPavilionDone(c)).toBe(true);
    expect(c.jutsus[AKIMICHI_ROLL]).toBeUndefined();
    c.day++;
    c.period = 1;
    c.actions = 3;
    expect(startAkimichiCargo(c, 'leve')).toBe(true);
    c.day++;
    expect(akimichiCargo(c)).toBeUndefined();
    expect(akimichiCargoSpeed(c)).toBe(1);
  });
});

describe('A trilha do abastecimento Akimichi', () => {
  function player() {
    const c = fresh('equilibrado', 70);
    c.profile.clan = 'Akimichi';
    Object.assign(c, { version: '0.5.69', map: 'campo', era: 'classico', rank: 'Genin', day: 20, period: 1 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('só oferece a missão após aprender a técnica e pausa o obstáculo durante a escolta', () => {
    const c = player();
    learn(c, AKIMICHI_EXPANSION, 35);
    expect(startAkimichiTrail(c)).toBe(false);
    learn(c, AKIMICHI_ROLL, 35);
    c.period = 0;
    expect(clanGuide(c).status).toBe('Disponível à tarde');
    expect(startAkimichiTrail(c)).toBe(false);
    c.period = 1;
    expect(akimichiLogBlocking(c)).toBe(false);
    expect(startAkimichiTrail(c)).toBe(true);
    expect(startAkimichiTrail(c)).toBe(false);
    Object.assign(c, { map: 'bosque', x: AKIMICHI_LOG.x, y: AKIMICHI_LOG.y });
    expect(akimichiLogBlocking(c)).toBe(true);
    expect(clanGuide(c).target?.spot).toEqual(AKIMICHI_LOG);
    c.flags['bosque-iori'] = 'escolta';
    expect(akimichiTrailSpots(c, 'bosque')).toEqual([]);
    expect(akimichiLogBlocking(c)).toBe(false);
    expect(clanGuide(c)).toMatchObject({ status: 'Pausada' });
    expect(clearAkimichiLog(c, 'impulso')).toBe(false);
    c.flags['bosque-iori'] = 'relato';
    expect(akimichiLogBlocking(c)).toBe(true);
  });

  it('desocupa a ponte e a carroça desde o encontro com Sabi até concluir a escolta', () => {
    const c = player();
    learn(c, AKIMICHI_ROLL, 35);
    expect(startAkimichiTrail(c)).toBe(true);
    c.map = 'torre';
    expect(startWoodsSearch(c)).toBe(true);
    c.map = 'bosque';
    expect(akimichiLogBlocking(c)).toBe(true);
    for (const clue of SEARCH_CLUES) expect(recordSearchClue(c, clue.id)).toBe(true);
    expect(akimichiLogBlocking(c)).toBe(false);
    expect(akimichiTrailSpots(c, 'bosque')).toEqual([]);
    expect(woodsSearchSpots(c)).toEqual([SEARCH_THREAT]);
    expect(passWoodsThreat(c, { kind: 'despistou', score: 0.75 })).toBe(true);
    expect(akimichiTrailSpots(c, 'bosque')).toEqual([]);
    expect(startWoodsEscort(c)).toBe(true);
    Object.assign(c, { x: WOODS_EXIT.x + WOODS_EXIT.w, y: WOODS_ENTRY.y });
    expect(finishWoodsEscort(c)).toBe(true);
    const restored = decode(JSON.stringify(c));
    expect(akimichiLogBlocking(restored)).toBe(true);
    expect(akimichiTrailStage(restored)).toBe('passagem');
    expect(Math.hypot(AKIMICHI_CART.x - SEARCH_THREAT.x, AKIMICHI_CART.y - SEARCH_THREAT.y)).toBeGreaterThan(AKIMICHI_CART.r + SEARCH_THREAT.r);
  });

  it.each(['impulso', 'calco'] as const)('libera a passagem por %s e entrega a recompensa uma vez após recarregar', method => {
    const c = player();
    learn(c, AKIMICHI_ROLL, 35);
    expect(startAkimichiTrail(c)).toBe(true);
    const { chakra, stamina, reserve } = AKIMICHI_TRAIL_COST;
    Object.assign(c, { map: 'bosque', x: AKIMICHI_CART.x, y: AKIMICHI_CART.y, chakra, stamina: stamina + reserve - 1 });
    expect(inspectAkimichiCart(c)).toBe(false);
    expect(clearAkimichiLog(c, 'calco')).toBe(false);
    Object.assign(c, { x: AKIMICHI_LOG.x, y: AKIMICHI_LOG.y });
    expect(clearAkimichiLog(c, 'impulso')).toBe(false);
    expect(c).toMatchObject({ chakra, stamina: stamina + reserve - 1 });
    if (method === 'calco') {
      expect(planAkimichiWedge(c)).toBe(true);
      expect(clanGuide(c).target?.spot).toEqual(AKIMICHI_WEDGE);
      expect(collectAkimichiWedge(c)).toBe(false);
      Object.assign(c, { x: AKIMICHI_WEDGE.x, y: AKIMICHI_WEDGE.y, stamina });
      expect(collectAkimichiWedge(c)).toBe(true);
      expect(collectAkimichiWedge(c)).toBe(false);
      Object.assign(c, { x: AKIMICHI_LOG.x, y: AKIMICHI_LOG.y });
      expect(clanGuide(c).target?.spot).toEqual(AKIMICHI_LOG);
    } else {
      c.stamina = stamina + reserve;
    }
    const restored = decode(JSON.stringify(c));
    restored.chakra = chakra - 1;
    expect(canClearAkimichiLog(restored, method)).toBe(false);
    restored.chakra = chakra;
    expect(clearAkimichiLog(restored, method)).toBe(true);
    expect(clearAkimichiLog(restored, method)).toBe(false);
    expect(akimichiLogBlocking(restored)).toBe(false);
    expect(restored).toMatchObject({ chakra: 0, stamina: method === 'calco' ? 0 : reserve });
    expect(clanGuide(restored).target?.spot).toEqual(AKIMICHI_CART);
    expect(inspectAkimichiCart(restored)).toBe(false);
    Object.assign(restored, { x: AKIMICHI_CART.x, y: AKIMICHI_CART.y });
    expect(inspectAkimichiCart(restored)).toBe(true);
    expect(clanGuide(restored).target?.map).toBe('campo');
    const delivery = decode(JSON.stringify(restored));
    Object.assign(delivery, { map: 'campo', period: 0 });
    expect(finishAkimichiTrail(delivery)).toBeUndefined();
    delivery.period = 1;
    const before = { xp: delivery.xp, ryo: delivery.ryo, item: delivery.inventory.onigiri ?? 0 };
    expect(finishAkimichiTrail(delivery)?.mastery).toBeGreaterThan(0);
    expect(finishAkimichiTrail(delivery)).toBeUndefined();
    expect(akimichiTrailStage(delivery)).toBe('concluida');
    expect(akimichiTrailMethod(delivery)).toBe(method);
    expect(delivery.xp).toBe(before.xp + AKIMICHI_TRAIL_REWARD.xp);
    expect(delivery.ryo).toBe(before.ryo + AKIMICHI_TRAIL_REWARD.ryo);
    expect(delivery.inventory.onigiri).toBe(before.item + 1);
  });
});

describe('Floresta de Konoha', () => {
  it('liga a entrada à clareira e às duas margens pelas duas pontes', () => {
    const walk = (point: { x: number; y: number }, skip?: (x: number, y: number) => boolean) => {
      const queue: [number, number][] = [[WOODS_ENTRY.x, WOODS_ENTRY.y]];
      const visited = new Set([queue[0].join(',')]);
      for (const [x, y] of queue) {
        if (Math.hypot(x - point.x, y - point.y) < 4) return true;
        for (const [dx, dy] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) {
          const px = x + dx, py = y + dy, key = `${px},${py}`;
          if (visited.has(key) || px < WOODS_BOUNDS.x || px > WOODS_BOUNDS.x + WOODS_BOUNDS.w
            || py < WOODS_BOUNDS.y || py > WOODS_BOUNDS.y + WOODS_BOUNDS.h
            || !onWoodsFloor(px, py) || skip?.(px, py)
            || [SHELTER_WALL, NARA_SHELTER_WALL].some(wall => px > wall.x - 3 && px < wall.x + wall.w + 3
              && py > wall.y - 1 && py < wall.y + wall.h + 1)) continue;
          visited.add(key);
          queue.push([px, py]);
        }
      }
      return false;
    };
    expect(walk({x: WOODS_EXIT.x + WOODS_EXIT.w, y: WOODS_ENTRY.y})).toBe(true);
    expect(walk(TRACKING_GLADE)).toBe(true);
    const closeSouth = (x: number, y: number) => y > 250 && x >= 405 && x <= 465;
    const closeNorth = (x: number, y: number) => y < 200 && x >= 405 && x <= 465;
    expect(walk(RANGER_SHELTER, closeSouth)).toBe(true);
    expect(walk(RANGER_SHELTER, closeNorth)).toBe(true);
    expect(walk(WOODS_MENTOR, closeSouth)).toBe(true);
    expect(walk(WOODS_MENTOR, closeNorth)).toBe(true);
    expect(onWoodsFloor(AKIMICHI_BLOCK.x, AKIMICHI_LOG.y)).toBe(true);
    expect(walk(AKIMICHI_CART, closeNorth)).toBe(true);
    expect(walk(AKIMICHI_CART, (x, y) => closeNorth(x, y) || onAkimichiBlockedTrail(x, y))).toBe(false);
    expect(walk(AKIMICHI_CART, onAkimichiBlockedTrail)).toBe(true);
    expect(walk(AKIMICHI_LOG, onAkimichiBlockedTrail)).toBe(true);
    expect(walk(AKIMICHI_WEDGE, onAkimichiBlockedTrail)).toBe(true);
    for (const herb of WOODS_HERBS) expect(walk(herb)).toBe(true);
    for (const point of [NARA_WARDEN, ...Object.values(NARA_TRAILS), SUPPLY_MARK, SUPPLY_CACHE, ...RESIN_SITES, ...HYUGA_LOOKOUTS, HYUGA_WARD, UZUMAKI_MARK, UZUMAKI_VEIL,
      NARA_LOOKOUT, ...NARA_POSTS, ...YAMANAKA_LISTEN_POSTS, ...YAMANAKA_RETURN_POSTS, ABURAME_RETURN,
      ...ABURAME_ROUTES.flatMap(route => [route.launch, route.crossing]),
      ...INUZUKA_TRAILS.flatMap(trail => [trail.scent, trail.bank]),
      SENJU_LOAD, SENJU_SHELTER, ...SENJU_CROSSINGS.flatMap(bridge => [bridge, bridge.landing]),
      SARUTOBI_WINDSOCK, ...SARUTOBI_POSTS, SARUTOBI_BEACON, KAGUYA_BRACE, ...KAGUYA_PARTS, ...KURAMA_PROBES, ...KURAMA_SOURCES,
      ...FUMA_STATIONS.flatMap(station => [station, station.landing]), ...CHINOIKE_SEALS, YUKI_BANK, YUKI_ROPE]) {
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
  it.each([
    ['Sem clã', { kind: 'despistou', score: 0.75 }],
    ['Akimichi', { kind: 'enfrentou', won: true }],
  ] as const)('paga o mesmo resgate público para %s e preserva os passos de clã', (clan, approach) => {
    const c = beforeEncounter();
    c.profile.clan = clan;
    c.era = 'classico';
    if (clan === 'Akimichi') {
      learn(c, AKIMICHI_ROLL, 35);
      c.flags['missao-akimichi-trilha-do-abastecimento'] = 'conferencia';
    }
    expect(passWoodsThreat(c, approach)).toBe(true);
    expect(startWoodsEscort(c)).toBe(true);
    Object.assign(c, { x: WOODS_EXIT.x + WOODS_EXIT.w, y: WOODS_ENTRY.y });
    expect(finishWoodsEscort(c)).toBe(true);
    const before = decode(JSON.stringify(c));
    const restored = decode(JSON.stringify(c));
    restored.map = 'torre';
    expect(finishWoodsSearch(restored)).toBe(true);
    expect(finishWoodsSearch(restored)).toBe(false);
    expect(restored).toMatchObject({ xp: before.xp + 90, ryo: before.ryo + 80,
      reputation: before.reputation + 3, inventory: { [TRACKING_SCROLL.id]: 1 }, actions: before.actions });
    if (clan === 'Akimichi') expect(akimichiTrailSpots(restored, 'bosque')).toEqual([AKIMICHI_CART]);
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

describe('Pátio do Leque', () => {
  function player() {
    const c = fresh('equilibrado', 42);
    Object.assign(c, { version: '0.5.81', era: 'classico', rank: 'Genin', map: UCHIHA_COURT_MAP,
      day: 20, period: 1, actions: 3, chakra: 24, x: UCHIHA_COURT_DESK.x, y: UCHIHA_COURT_DESK.y });
    c.profile.clan = 'Uchiha';
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'ondas-acampamento': true, 'classico-capitulo': 11 });
    return c;
  }

  it('reabre depois do alarme e deixa a vigília vinculada à conclusão e ao sigilo do registro', () => {
    const c = player();
    expect(visitUchihaCourtyard(c)).toBe(true);
    expect(uchihaCourtyardOpen(c)).toBe(true);
    expect(uchihaCourtyardRecord(c)).toBeUndefined();
    expect(startUchihaLanternTrial(c)).toBe(false);
    Object.assign(c.flags, { 'missao-registro-uchiha': 'concluida', 'uchiha-registro-destino': 'reservado' });
    expect(uchihaCourtyardRecord(c)).toBe('reservado');
    expect(startUchihaLanternTrial(c)).toBe(false);
    c.flags['classico-capitulo'] = 10;
    expect(uchihaCourtyardOpen(c)).toBe(false);
    expect(uchihaCourtyardRecord(c)).toBeUndefined();
    c.flags['classico-capitulo'] = 11;
    Object.assign(c.stats, JUTSUS[UCHIHA_WATCHFIRE].requirements);
    c.x += 35;
    expect(attemptWatchfire(c, 1)).toBeUndefined();
    c.x = UCHIHA_COURT_DESK.x;
    expect(attemptWatchfire(c, 1)?.passed).toBe(true);
    expect(startUchihaLanternTrial(c)).toBe(true);
    expect(stopUchihaLanternTrial(c)).toBe(true);
    c.map = 'rua';
    expect(uchihaCourtyardGuide(c)?.target).toMatchObject({ map: 'rua', spot: UCHIHA_COURT_DOOR });
    c.profile.clan = 'Sem clã';
    expect(uchihaCourtyardRecord(c)).toBeUndefined();
  });

  it('preserva o progresso no save e cobra a ronda apenas depois das três lanternas', () => {
    let c = player();
    Object.assign(c.flags, { 'missao-registro-uchiha': 'concluida', 'uchiha-registro-destino': 'arquivo' });
    learn(c, UCHIHA_WATCHFIRE, 35);
    expect(uchihaCourtyardRecord(c)).toBe('arquivo');
    const [first, second, last] = uchihaLanternOrder(c);
    expect(startUchihaLanternTrial(c)).toBe(true);
    expect(uchihaCourtyardGuide(c)?.target?.spot).toEqual(first);
    expect(lightUchihaLantern(c, first)).toBeUndefined();
    ({ x: c.x, y: c.y } = first);
    expect(lightUchihaLantern(c, first)).toEqual({ right: true });
    expect(lightUchihaLantern(c, first)).toBeUndefined();
    ({ x: c.x, y: c.y } = last);
    expect(lightUchihaLantern(c, last)).toEqual({ right: false });
    expect(uchihaLanternTrial(c)?.lit).toEqual([]);
    ({ x: c.x, y: c.y } = first);
    expect(lightUchihaLantern(c, first)).toEqual({ right: true });
    c = decode(JSON.stringify(c));
    expect(uchihaLanternTrial(c)?.lit).toEqual([first]);
    expect(finishUchihaLanternTrial(c)).toBeUndefined();
    for (const lantern of [second, last]) {
      ({ x: c.x, y: c.y } = lantern);
      expect(lightUchihaLantern(c, lantern)).toEqual({ right: true });
    }
    expect(c).toMatchObject({ actions: 3, chakra: 24 });
    ({ x: c.x, y: c.y } = UCHIHA_COURT_DESK);
    const result = finishUchihaLanternTrial(c);
    expect(result?.mastery).toBeGreaterThan(0);
    expect(c).toMatchObject({ actions: 2, chakra: 18, statXp: { 'Controle de chakra': .55 } });
    expect(uchihaLanternDone(c)).toBe(true);
    expect(finishUchihaLanternTrial(c)).toBeUndefined();
    c.day++;
    expect(uchihaLanternOrder(c)[0]).toEqual(second);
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


describe('O cilindro da cheia', () => {
  function collector() {
    const c = fresh('equilibrado', 63);
    c.profile.clan = 'Hōzuki';
    Object.assign(c, { version: '0.5.62', map: 'torre', era: 'classico', rank: 'Genin', day: 20, period: 1, actions: 3 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida', 'patrulha-concluida': true,
      'ondas-acampamento': true, 'classico-capitulo': 8 });
    return c;
  }

  it('Aki libera a passagem após o treino, sem avançar a reserva original e respeitando o fechamento da floresta', () => {
    const c = collector();
    expect(startHozukiCistern(c)).toBe(false);
    learn(c, HOZUKI_WATER, 35);
    c.profile.clan = 'Senju';
    expect(startHozukiCistern(c)).toBe(false);
    c.profile.clan = 'Hōzuki';
    Object.assign(c, { map: 'bosque', x: CISTERN_MOUTH.x, y: CISTERN_MOUTH.y });
    expect(canEnterCistern(c)).toBe(false);
    expect(startHozukiCistern(c)).toBe(false);
    c.map = 'torre';
    expect(startHozukiCistern(c)).toBe(true);
    expect(startHozukiCistern(c)).toBe(false);
    const loaded = decode(JSON.stringify(c));
    loaded.map = 'bosque';
    expect(canEnterCistern(loaded)).toBe(true);
    expect(loaded.flags['bosque-reserva']).toBeUndefined();
    loaded.flags['bosque-iori'] = 'escolta';
    expect(canEnterCistern(loaded)).toBe(false);
    expect(hozukiCisternSpots(loaded, 'cisterna')).toEqual([]);
    loaded.flags['bosque-iori'] = 'relato';
    expect(canEnterCistern(loaded)).toBe(true);
  });

  it.each(['fresta', 'galeria'] as const)('recupera pela %s sem duplicar cilindro, cobra o custo certo e registra o laudo', method => {
    let c = collector();
    learn(c, HOZUKI_WATER, 35);
    expect(startHozukiCistern(c)).toBe(true);
    Object.assign(c, { map: 'cisterna', x: CISTERN_ENTRY.x, y: CISTERN_ENTRY.y, chakra: 7 });
    expect(hozukiCisternSpots(c, 'cisterna')).toEqual([HOZUKI_SLIT]);
    expect(recoverHozukiCylinder(c, HOZUKI_SLIT.id)).toBe(false);
    const spot = method === 'fresta' ? HOZUKI_SLIT : HOZUKI_GALLERY;
    Object.assign(c, { x: spot.x, y: spot.y });
    expect(recoverHozukiCylinder(c, spot.id)).toBe(false);
    expect(c.chakra).toBe(7);
    if (method === 'fresta') {
      c.chakra = 8;
    } else {
      Object.assign(c, { x: CISTERN_DRAIN.x, y: CISTERN_DRAIN.y });
      expect(openCisternDrain(c)).toBe(true);
      Object.assign(c, { x: CISTERN_WHEEL.x, y: CISTERN_WHEEL.y });
      expect(lowerCisternWater(c)).toBe(true);
      expect(hozukiCisternSpots(c, 'cisterna')).toEqual([HOZUKI_SLIT, HOZUKI_GALLERY]);
    }
    Object.assign(c, { x: spot.x, y: spot.y });
    expect(recoverHozukiCylinder(c, spot.id)).toBe(true);
    expect(c.chakra).toBe(method === 'fresta' ? 0 : 7);
    expect(cisternDrained(c)).toBe(method === 'galeria');
    expect(recoverHozukiCylinder(c, spot.id)).toBe(false);
    c = decode(JSON.stringify(c));
    expect(hozukiRecovery(c)).toBe(method);
    expect(hozukiCisternStage(c)).toBe('relato');
    expect(hozukiCisternSpots(c, 'cisterna')).toEqual([]);
    expect(finishHozukiCistern(c, 'original')).toBeUndefined();
    c.map = 'torre';
    const { xp, ryo, reputation } = c;
    expect(finishHozukiCistern(c, 'posterior')).toBeUndefined();
    expect(hozukiCisternStage(c)).toBe('relato');
    expect(finishHozukiCistern(c, 'original')).toEqual({ mastery: 8.5 });
    expect(finishHozukiCistern(c, 'original')).toBeUndefined();
    expect(hozukiCisternStage(c)).toBe('concluida');
    expect(c).toMatchObject({ xp: xp + 75, ryo: ryo + 55, reputation: reputation + 1, actions: 3 });
    Object.assign(c, { map: 'bosque', x: CISTERN_MOUTH.x, y: CISTERN_MOUTH.y });
    expect(canEnterCistern(c)).toBe(true);
  });
});

describe('Exercício de vazão na cisterna', () => {
  const at = (c: Campaign, spot: { x: number; y: number }) => Object.assign(c, { x: spot.x, y: spot.y });
  const answers = (c: Campaign) => cisternFlowTrial(c)!.readings.map(({ level, drift }) => level + drift);

  function visitor() {
    const c = fresh();
    Object.assign(c, { map: 'cisterna', era: 'classico', rank: 'Genin', day: 20,
      period: 1, actions: 3, stamina: 22, chakra: 22 });
    Object.assign(c.flags, { 'academia-concluida': true, 'genin-etapa': 'concluida',
      'patrulha-concluida': true, 'ondas-acampamento': true, 'classico-capitulo': 8 });
    c.seen.push('cisterna');
    at(c, CISTERN_FLOW_RACK);
    return c;
  }

  it('treina Percepção na galeria alagada, aceita retomada e só cobra ao registrar', () => {
    let c = visitor();
    expect(cisternDrained(c)).toBe(false);
    expect(startCisternFlow(c, 'fluidez')).toBe(false);
    expect(startCisternFlow(c, 'leitura')).toBe(true);
    expect(alignCisternFlow(c, answers(c))).toBe(false);
    at(c, CISTERN_FLOW_WEIR);
    expect(alignCisternFlow(c, [0, 0, 0])).toBe(false);
    expect(c).toMatchObject({ actions: 3, chakra: 22, stamina: 22 });
    expect(alignCisternFlow(c, answers(c))).toBe(true);
    expect(finishCisternFlow(c)).toBeUndefined();
    c = decode(JSON.stringify(c));
    expect(cisternFlowTrial(c)).toMatchObject({ aligned: true, target: CISTERN_FLOW_RACK });
    expect(cisternFlowGuide(c)).toMatchObject({ status: 'Corrente estabilizada' });
    const initial = c.statXp.Percepção;
    at(c, CISTERN_FLOW_RACK);
    expect(finishCisternFlow(c)).toEqual({ mastery: 0, nightfall: false });
    expect(c.statXp.Percepção).toBeCloseTo(initial + .7);
    expect(c).toMatchObject({ actions: 2, chakra: 22, stamina: 19 });
    expect(cisternFlowDone(c)).toBe(true);
    expect(startCisternFlow(c, 'leitura')).toBe(false);
  });

  it('suspende a prática em escoltas e permite cancelar sem alterar a cisterna', () => {
    const c = visitor();
    expect(startCisternFlow(c, 'leitura')).toBe(true);
    c.flags['bosque-iori'] = 'escolta';
    at(c, CISTERN_FLOW_WEIR);
    expect(alignCisternFlow(c, answers(c))).toBe(false);
    expect(stopCisternFlow(c)).toBe(true);
    expect(cisternFlowTrial(c)).toBeUndefined();
    expect(c).toMatchObject({ actions: 3, chakra: 22, stamina: 22 });
    expect(cisternDrained(c)).toBe(false);
  });

  it('completa a Hidratação Parcial na galeria seca com o custo real e a última ação', () => {
    const c = visitor();
    c.profile.clan = 'Hōzuki';
    learn(c, HOZUKI_WATER, 35);
    c.flags['missao-hozuki-cilindro-da-cheia'] = 'concluida';
    c.actions = 1;
    at(c, CISTERN_DRAIN);
    expect(openCisternDrain(c)).toBe(true);
    at(c, CISTERN_WHEEL);
    expect(lowerCisternWater(c)).toBe(true);
    at(c, CISTERN_FLOW_RACK);
    c.chakra = HOZUKI_CISTERN_COST - 1;
    expect(startCisternFlow(c, 'fluidez')).toBe(false);
    c.chakra++;
    expect(startCisternFlow(c, 'fluidez')).toBe(true);
    at(c, CISTERN_FLOW_WEIR);
    expect(cisternFlowTrial(c)?.readings.map(reading => reading.drift)).toEqual([-1, 0, 1, 0]);
    expect(alignCisternFlow(c, answers(c))).toBe(true);
    at(c, CISTERN_FLOW_RACK);
    const result = finishCisternFlow(c);
    expect(result?.nightfall).toBe(true);
    expect(result?.mastery).toBeCloseTo(6.4);
    expect(c).toMatchObject({ actions: 0, chakra: 0, stamina: 22, period: 2 });
    expect(cisternDrained(c)).toBe(true);
    expect(cisternFlowDone(c)).toBe(true);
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
    for (const point of [CISTERN_DRAIN, CISTERN_TABLET, CISTERN_WHEEL, HOZUKI_SLIT, CISTERN_FLOW_RACK, CISTERN_FLOW_WEIR, exit]) expect(flooded(point)).toBe(true);
    expect(flooded(CISTERN_RECORD)).toBe(false);
    expect(flooded(CISTERN_REST)).toBe(false);
    expect(flooded(HOZUKI_GALLERY)).toBe(false);
    const drained = reachable(true);
    for (const point of [CISTERN_RECORD, CISTERN_REST, HOZUKI_SLIT, HOZUKI_GALLERY, CISTERN_FLOW_RACK, CISTERN_FLOW_WEIR, exit]) expect(drained(point)).toBe(true);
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
