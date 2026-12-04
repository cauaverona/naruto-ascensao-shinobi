// Controlador principal de telas, exploração e campanha.
import './styles.css';
import { CHARACTERS, CLASSMATES, GUY_TEAM, type MapId, type Period } from './data/characters';
import { accessorySet, bandPositionOf, BAND_POSITIONS, OUTFITS, SCARVES } from './data/appearance';
import { origin, clanByName } from './data/clans';
import { ACADEMY_STATS, baseStats, combatPower, maxVitals, type Stat } from './data/stats';
import { LESSONS, PERIODS, WEEKDAYS, EXAM_DAY, EXAM_MINIMUM, graduationGrade, ITEMS, QUESTIONS } from './data/academy';
import { MAKI_SPOT, SEAL_CLUES, SEAL_DESTINATIONS } from './data/genin-assignments';
import { MENTOR_LESSON, SUPPORT, type Tactic } from './data/squad';
import { HYOTON, HYOTON_GUARD, JUTSUS, MEDICAL_PALM, techniqueCost, type Jutsu } from './data/jutsus';
import { TRAINING, trainingFor, type TrainingId } from './data/training';
import {
  attemptYukiGuard, awakenHyoton, awakenOcular, HYOTON_GUARD_SCORE, HYOTON_TRIAL_COST, HYOTON_TRIAL_SCORE, ocularTrial, yukiGuardTrial, yukiTrial,
  BYAKUGAN_LESSON_COST, BYAKUGAN_SCAN_COST, byakuganLesson, completeByakuganLesson, knowsByakuganScan,
} from './systems/heritage';
import { newCampaign, addLog, GAME_VERSION, HOME_SPOT, LOOK_DEFAULTS, type Campaign, type Profile, type Settings } from './state/campaign';
import { deleteSlot, importSlot, readSlot, writeSlot, LAST_SLOT_KEY, MAX_SAVE_BYTES, SLOT_COUNT } from './state/save';
import { restoreAll, applyTraining, learn, level, clampVitals, practice, statCost, train } from './systems/progression';
import { guyPreference, requestGuyTeam } from './systems/team-guy';
import { completeCounterstepDrill, completeFieldDrill, COUNTERSTEP_SCORE, counterstepDrill, fieldDrill, fieldMentoringProgress } from './systems/field-mentoring';
import { COMPANION_NAMES, completeClanLesson, inuzukaCompanion, localClanLesson, practiceWithCompanion } from './systems/clan-training';
import { aburameGardenGuide, akimichiPavilionGuide, chinoikeRoomGuide, cisternFlowGuide, clanGuide, flowerShopGuide, fumaPostGuide, inuzukaYardGuide, kaguyaDrillGuide, kuramaRoomGuide, naraGroundsGuide, residenceGuide, sarutobiPostGuide, sealRoomGuide, senjuAnnexGuide, taijutsuGuide, uchihaCourtyardGuide, yukiRoomGuide, type ClanGuide, type ClanGuideTarget } from './systems/clan-guide';
import {
  COPY_TRIAL_PASS, SHARINGAN_TRIAL_CH, SHARINGAN_TRIAL_PASS, completeSharinganCopy, completeSharinganTrial,
  sharinganBattle, sharinganCopies, sharinganStage, sharinganTrial,
} from './systems/sharingan';
import { UCHIHA_CLUES } from './data/uchiha-legacy';
import {
  UCHIHA_COURT_BOARD, UCHIHA_COURT_DESK, UCHIHA_COURT_ENTRY, UCHIHA_COURT_EXIT,
  UCHIHA_COURT_MAP, UCHIHA_LANTERNS,
} from './data/uchiha-courtyard';
import { buildUchihaCourtyard, drawUchihaLanternLight } from './render/maps/uchiha-courtyard';
import {
  UCHIHA_LANTERN_COST, UCHIHA_LANTERN_TITLE, finishUchihaLanternTrial, lightUchihaLantern, startUchihaLanternTrial,
  stopUchihaLanternTrial, uchihaCourtyardRecord, uchihaLanternDone, uchihaLanternOrder,
  uchihaLanternTrial, visitUchihaCourtyard,
} from './systems/uchiha-courtyard';
import { HYUGA_KAITEN, HYUGA_LOOKOUTS, HYUGA_WARD } from './data/hyuga-patrol';
import {
  UCHIHA_RECORD, UCHIHA_RECORD_REWARD, WATCHFIRE_PASS, attemptWatchfire, beginUchihaRecord, compareUchihaRecord, finishUchihaRecord,
  offerUchihaRecord, recordUchihaClue, uchihaClueSpots, uchihaRecordLabel, uchihaRecordNotes, uchihaRecordPlacement,
  uchihaRecordStage, watchfireTrial,
} from './systems/uchiha-legacy';
import {
  HYUGA_PATROL, HYUGA_PATROL_REWARD, PALMS_TRAIN_CH, PALMS_TRAIN_RES, attemptHyugaPalms, attemptHyugaScan,
  finishHyugaPatrol, hyugaPalmsTrial, hyugaPatrolLabel, hyugaPatrolNotes, hyugaPatrolSpots, hyugaPatrolStage,
  offerHyugaPatrol, releaseHyugaWard, startHyugaPatrol,
} from './systems/hyuga-patrol';
import {
  UZUMAKI_ARCHIVE, UZUMAKI_CHEST, UZUMAKI_FIELD_COST, UZUMAKI_FIELD_PASS, UZUMAKI_MARK, UZUMAKI_NOTE, UZUMAKI_REWARD, UZUMAKI_VEIL,
  attemptUzumakiVeil, finishUzumakiArchive, offerUzumakiArchive, readUzumakiMark, recoverUzumakiLedger,
  startUzumakiArchive, uzumakiArchiveLabel, uzumakiArchiveSpots, uzumakiArchiveStage,
} from './systems/uzumaki-archive';
import {
  SEAL_ROOM_CASE, SEAL_ROOM_ENTRY, SEAL_ROOM_EXIT, SEAL_ROOM_INDEX,
  SEAL_ROOM_MAP, SEAL_ROOM_MODES, SEAL_ROOM_MOLDS, SEAL_ROOM_TRACE,
} from './data/uzumaki-room';
import { buildSealRoom, drawSealRoomAura } from './render/maps/uzumaki-room';
import {
  checkSealRoomMold, finishSealRoomTrial, recordSealRoomTrace, sealRoomBrief, sealRoomDone, sealRoomKnown,
  sealRoomRestoration, sealRoomTrial, sealRoomUnlocked, startSealRoomTrial, stopSealRoomTrial, visitSealRoom,
} from './systems/uzumaki-room';
import { NARA_LOOKOUT, NARA_LOOKOUT_NOTE, NARA_POSTS } from './data/nara-crossing';
import { NARA_TRAIL_NOTES, NARA_TRAILS, NARA_WARDEN, NARA_WARDEN_FEET, type NaraTrail } from './data/nara-grounds';
import {
  NARA_GROUNDS, NARA_GROUNDS_TRUST, NARA_ROUTE_COST, NARA_ROUTE_REWARD, finishNaraGrounds, markNaraRoute,
  meetNaraWarden, naraGroundsAccess, naraGroundsLabel, naraGroundsOpen, naraGroundsSpots, naraGroundsStage, naraMarkedTrail, naraSafeTrail,
  naraTrailReads, observeNaraTrail, offerNaraGrounds, startNaraGrounds,
} from './systems/nara-grounds';
import { BOUQUETS, BOUQUET_FLOWERS, BOUQUET_PACKAGES, YAMANAKA_SHOP, YAMANAKA_TABLE, YAMANAKA_TABLE_WALL } from './data/yamanaka-shop';
import {
  FLOWER_MISSION_TITLE, FLOWER_REWARD, FLOWER_TRUST, deliverFlowerOrder, flowerOrder, flowerRecipientReady, flowerShopInvitation,
  flowerShopReady, flowerShopSpots, flowerShopStage, inoAtFlowerShop, offerFlowerOrder, packFlowerOrder, startFlowerOrder, visitFlowerShop,
} from './systems/yamanaka-shop';
import {
  NARA_CROSSING, NARA_FIELD_COST, NARA_REWARD, castNaraCrossing, finishNaraCrossing, naraCrossingLabel, naraCrossingSpots,
  naraCrossingStage, naraSuccessfulPost, offerNaraCrossing, readNaraLookout, startNaraCrossing,
} from './systems/nara-crossing';
import { INUZUKA_DASH } from './data/clan-techniques';
import { npcActivityLabel, npcTechniques } from './systems/npc-progression';
import {
  finishSparringReview, friendlyBattleResult, recordSparring, sparringReview, SPAR_RESULT_LABELS,
} from './systems/sparring';
import { bond, bondLabel } from './systems/relations';
import { supportAffinity } from './systems/genin';
import { answerConversation, conversation } from './content/conversations';
import {
  academyMorning, CLASS_RETAKE_DAY, dueEvents, eligibleClassRetakes, eventsForPhase, extraTrainingLeft, npcGraduationLabel,
  resolveEvent, retakeDay, sleep, startAfternoon, spendAction, spendExtraTraining,
} from './systems/world';
import {
  acceptMission, activeAssignment, assignmentPaused, beginGenin, checkPatrolPost, collectSupply, combatStats, deferMission, equippedGear, finishGenin,
  geninStage, GEAR, missionDeferred, MISSION_OFFERS, nextPatrolPost, pauseAssignment, pendingMission, pendingSupplies, recordSealClue,
  reportPatrol, rescueTora, resolveBells, sealCase, sealClueCount,
  senseiId, setToraPlan, settlePatrolDuel, solveSealCase, SUPPLIES, teamMembers, toraRoute, toraTactic, TORA_TRAILS,
  turnInSupplies, turnInTora, type GearId, type GeninStage, type MissionOffer,
} from './systems/genin';
import { talk } from './content/dialogue';
import { KunaiGame, StrikeGame, ChakraGame, SealsGame, ObservationGame, JutsuPracticeGame, grade, type Minigame } from './scenes/minigames';
import { NaraCrossingTrial, WoodsSubstitutionTrial, WoodsTrackingTrial } from './scenes/woods-trials';
import { ToraGame } from './scenes/tora';
import { drawAssignmentProp, drawExamScroll, drawFieldExamScroll, drawSupply, drawTora, drawTrack, type ExamScroll } from './render/mission-art';
import { BattleScene } from './scenes/battle';
import { makeFighter, startBattle } from './combat/engine';
import { randomSeed, Rng } from './core/rng';
import { drawActor, portrait, drawDialoguePortrait, idlePose, spritesReady, clothes, skinSet, hairSet, trimSet, bandSet, CUTS, FEMININE_CUT, ACCESSORIES, MARKS, type Actor, type Dir } from './render/sprites';
import { drawCombatEffect } from './render/combat-effects';
import { ovalpx, px } from './render/gfx';
import { audio } from './audio';
import { CLAN_ENTRANCES } from './systems/clan-entrances';
import { renderMapAtlas, type MapGoal } from './render/maps/atlas';
import { blocked, type GameMap } from './render/maps/types';
import { buildStreet } from './render/maps/street';
import { buildWavesRoad } from './render/maps/road';
import { ROAD_CAMP, ROAD_ENTRY, ROAD_TAZUNA, ROAD_TRACKS, roadRecoveryPoint } from './data/waves-road-map';
import { VILLAGE_DECK, VILLAGE_ENTRY, VILLAGE_ZABUZA, villageRecoveryPoint } from './data/waves-village-map';
import { ARENA_ENTRY, ARENA_RING, arenaRecoveryPoint } from './data/chunin-arena-map';
import { SUNA_ENTRY, SUNA_SERVICE_GATE, sunaRecoveryPoint } from './data/sand-frontier-map';
import { departForWaves, followRoadTracks, pendingWaveStops, reachRoadCamp, recordWaveStop, wavesStage } from './systems/waves';
import { STORY_OPPONENTS, type Chapter } from './data/classic';
import { FOREST_AMBUSH, ITACHI_ENCOUNTER, SOUND_FOUR, TSUNADE_CONTACTS } from './data/classic-encounters';
import { SOUND_DIALOGUE } from './content/classic-encounters';
import { VALLEY_ENTRY, VALLEY_MAP_FLAG } from './data/valley-map';
import { FOREST_ENTRY, forestRecoveryPoint } from './data/forest-map';
import { canReconcile, classicChapter, recordForestAmbush, resolveChapter } from './systems/classic';
import { ichirakuService, worldPhase, WORLD_PHASE_LABELS } from './systems/narrative';
import {
  dutyDescription, FIRST_MORNING, IRUKA_POST, mentorLocation, npcAgenda, recordTeamDeployment, valleyWitness, type NpcDuty,
} from './systems/npc-agenda';
import {
  advanceLocalMission, bridgeShipment, canAdvanceLocalMission, ICHIRAKU_MISSION, ichirakuCourtesy,
  localMissionState, localMissionsSuspended, RELIEF_RESUPPLY, useIchirakuCourtesy,
} from './systems/local-missions';
import { deliverReliefSupplies, receiveReliefTreatment, RELIEF_POST, reliefPost, reliefPostLabel, reliefTreatment, villageCareUsed } from './systems/relief-post';
import { buildClassicArea, CLASSIC_ENTRY } from './render/maps/classic';
import { buildExamForest } from './render/maps/forest';
import { FOREST_ROUTES, WRITTEN_PASS, WRITTEN_QUESTIONS, type ForestRoute } from './data/chunin';
import { completeForestRoute, findSpareScroll, forestExamSpots, forestRoute, forestScrollStatus, gradeWrittenExam, writtenExam, writtenPassed } from './systems/chunin';
import { GROUP_IDS, INVASION_GROUPS, INVASION_ROUTES, INVASION_SHELTER, type InvasionGroup } from './data/invasion';
import { atEvacuationCheckpoint, chooseInvasionRoute, escortGroup, evacuationCount, groupSafe, invasionReady, invasionRoute,
  invasionSpots, reachEvacuationCheckpoint, rescueEvacuationGroup, secureInvasionRoute, startEvacuation } from './systems/invasion';
import { nextTsunadeContact, pendingSunaGuards, recordSunaGuard, recordSunaLead, recordTsunadeContact, SUNA_GUARDS, sunaLead, sunaLeadReady } from './systems/suna';
import { AKATSUKI_BRIEFING, AKATSUKI_CLUES, AKATSUKI_PASSAGE, AKATSUKI_ROUTES, akatsukiRoute, akatsukiSpots,
  chooseAkatsukiRoute, finishNarutoEscort, NARUTO_PICKUP, narutoSafety, openAkatsukiPassage, pendingAkatsukiClues,
  recordAkatsukiClue, recordItachiEncounter, startNarutoEscort } from './systems/akatsuki';
import { RESCUE_BRIEFING, RESCUE_EXIT, RESCUE_PATHS, chooseRescueRoute, confirmRescueTrail, defeatSoundMember,
  formRescueTeam, nextSoundMember, prepareRescueApproach, rescueGuide, rescueRoute, rescueSpots, rescueWins } from './systems/rescue';
import { VALE_ENDINGS, VALE_LOOKOUT, VALE_REPORT, VALE_REST, recordValleyDuel, restAtValley, turnInValleyReport,
  valleyEnding, valleyReportPending, valleySpots, visitValleyLookout } from './systems/valley';
import { MEMORIAL_GUIDE, MEMORIAL_STONE, MEMORIAL_VISITOR, MEMORIAL_WALL } from './data/memorial';
import {
  canCoverWith, COVER_SCORE, COVER_TITLE, finishLegacy, LEGACY_TITLE, legacyLabel, legacyStage, memorialOpen, memorialRecords, readLegacyStone,
  recordLegacyPractice, startLegacy,
} from './systems/memorial';
import { IORI_ID, SABI_ID, SEARCH_BYPASS, SEARCH_CLUES, SEARCH_IORI, SEARCH_THREAT, TRACKING_SCROLL, WOODS_SEARCH_TITLE } from './data/woods-search';
import {
  DIVERSION_PASS, finishWoodsEscort, finishWoodsSearch, offerWoodsSearch, passWoodsThreat, recordSearchClue,
  scoutWoodsThreat, startWoodsEscort, startWoodsSearch, WOODS_SEARCH_REWARD, woodsSearch, woodsSearchLabel, woodsSearchSpots,
} from './systems/woods-search';
import {
  attemptWoodsSubstitution, passWoodsObservation, startWoodsMentorship, WOODS_MENTOR, WOODS_MENTORSHIP, WOODS_MENTORSHIP_XP,
  WOODS_SUBSTITUTION, woodsMentorPresent, woodsMentorship,
  woodsMentorshipLabel, woodsMentorshipUnlocked,
} from './systems/woods-mentorship';
import { buildKonohaForest } from './render/maps/konoha-forest';
import { drawWoodsSupply } from './render/maps/woods-supplies';
import { drawNaraTrailMarker } from './render/maps/nara-grounds';
import { drawBouquetDelivery } from './render/maps/yamanaka-shop';
import { buildWoodsCistern, drawCisternMouth } from './render/maps/woods-cistern';
import { CISTERN_FLOW_RACK, CISTERN_FLOW_WEIR } from './data/cistern-flow';
import { CisternFlowTrial } from './scenes/cistern-flow';
import {
  CISTERN_FLOW_COSTS, CISTERN_FLOW_TITLE, alignCisternFlow, cisternFlowAdvanced, cisternFlowDone,
  cisternFlowOpen, cisternFlowTrial, finishCisternFlow, startCisternFlow, stopCisternFlow,
} from './systems/cistern-flow';
import { CISTERN_DRAIN, CISTERN_ENTRY, CISTERN_MOUTH, CISTERN_NAME, CISTERN_RECORD, CISTERN_REST,
  CISTERN_TABLET, CISTERN_WHEEL, HOZUKI_CYLINDER_NOTE, HOZUKI_GALLERY, HOZUKI_SLIT } from './data/woods-cistern';
import { canEnterCistern, cisternDrained, cisternDrainOpen, cisternEntranceAvailable, cisternJournal,
  cisternEntranceKnown, cisternRecordRead, CISTERN_RECORD_XP, cisternRestAmount, cisternRestUsed, lowerCisternWater, openCisternDrain,
  HOZUKI_CISTERN, HOZUKI_CISTERN_COST, HOZUKI_CISTERN_REWARD, finishHozukiCistern, hozukiCisternLabel,
  hozukiCisternSpots, hozukiCisternStage, hozukiRecovery, offerHozukiCistern, readCisternRecord,
  recoverHozukiCylinder, restInCistern, startHozukiCistern } from './systems/woods-cistern';
import { RANGER_SHELTER, RESIN_SITES, SUPPLY_CACHE, SUPPLY_MARK, TRACKING_GLADE, WOODS_TENTEN, woodsRecoveryPoint } from './data/konoha-forest';
import {
  canStartHerbMission, deliverWoodsSupply, exchangeWoodsResin, finishHerbMission, gatherWoodsHerb, HERB_MISSION,
  herbMission, herbMissionLabel, inspectWoodsSupply, pendingHerbs, startHerbMission, useWoodsCompress,
  WOODS_COMPRESS, WOODS_RESIN, WOODS_SUPPLY_TITLE, WOODS_SUPPLY_XP, woodsPatrolClosed, woodsSupply, woodsSupplyLabel, woodsSupplySpots,
} from './systems/konoha-forest';
import { buildField } from './render/maps/field';
import { buildClassroom } from './render/maps/classroom';
import { buildHokageTower } from './render/maps/hokage-tower';
import { buildHospital } from './render/maps/hospital';
import { buildHyugaDojo } from './render/maps/hyuga-dojo';
import { drawHyugaHallGate } from './render/maps/hyuga-residence';
import { JukenDojoTrial } from './scenes/juken-dojo';
import { KaitenDojoTrial } from './scenes/kaiten-dojo';
import { AkimichiDrill } from './scenes/akimichi-drill';
import { AKIMICHI_DRILL_COST, AKIMICHI_DRILL_TITLE, akimichiRollLesson, completeAkimichiRollLesson } from './systems/akimichi-roll';
import { YamanakaListenTrial } from './scenes/yamanaka-signal';
import {
  YAMANAKA_LISTEN_POSTS, YAMANAKA_RETURN_POSTS, YAMANAKA_SIGNAL_FINDING, YAMANAKA_SIGNAL_NOTE,
} from './data/yamanaka-signal';
import {
  YAMANAKA_EXPOSURE_COST, YAMANAKA_LISTEN_COST, YAMANAKA_REPLY_COST, YAMANAKA_SIGNAL, YAMANAKA_SIGNAL_REWARD,
  attemptYamanakaListen, finishYamanakaSignal, offerYamanakaSignal, reportYamanakaSignal, startYamanakaSignal,
  yamanakaReport, yamanakaSignalLabel, yamanakaSignalSpots, yamanakaSignalStage,
} from './systems/yamanaka-signal';
import { ABURAME_RETURN, ABURAME_ROUTES } from './data/aburame-scout';
import {
  ABURAME_GARDEN_DESK, ABURAME_GARDEN_ENTRY, ABURAME_GARDEN_EXIT,
  ABURAME_GARDEN_LANES, ABURAME_GARDEN_MAP,
} from './data/aburame-garden';
import { buildAburameGarden, drawGardenScouts } from './render/maps/aburame-garden';
import {
  ABURAME_DISPATCH_COST, ABURAME_PREP_COST, ABURAME_SCOUT, ABURAME_SCOUT_REWARD, aburameCapacity, aburameChosenRoute,
  aburameNeedsPrep, aburameScoutLabel, aburameScoutNotes, aburameScoutSpots, aburameScoutStage,
  collectAburameScouts, dispatchAburameScouts, finishAburameScout, offerAburameScout, startAburameScout, verifyAburameRoute,
} from './systems/aburame-scout';
import {
  ABURAME_GARDEN_COST, ABURAME_GARDEN_TITLE, ABURAME_GARDEN_TRUST, aburameGardenAccess, aburameGardenCanStart,
  aburameGardenColony, aburameGardenDone, aburameGardenOpen, aburameGardenTrial, aburameGardenWind,
  dispatchGardenScouts, finishAburameGardenTrial, gatherGardenScouts, startAburameGardenTrial, stopAburameGardenTrial, visitAburameGarden,
} from './systems/aburame-garden';
import { INUZUKA_TRAILS } from './data/inuzuka-patrol';
import {
  INUZUKA_SCENT_BOARD, INUZUKA_SCENT_STATIONS, INUZUKA_YARD_ENTRY, INUZUKA_YARD_EXIT, INUZUKA_YARD_MAP,
} from './data/inuzuka-yard';
import { drawInuzukaCompanion } from './render/inuzuka-companion';
import { buildInuzukaYard, drawInuzukaScentMark } from './render/maps/inuzuka-yard';
import {
  INUZUKA_PATROL, INUZUKA_PATROL_REWARD, INUZUKA_RECOVERY_COST,
  checkInuzukaScent, finishInuzukaPatrol, inuzukaBagTrail, inuzukaPatrolCompanion, inuzukaPatrolLabel,
  inuzukaPatrolReport, inuzukaPatrolScentNotes, inuzukaPatrolSpots, inuzukaPatrolStage,
  inuzukaScentIsFresh, offerInuzukaPatrol, secureInuzukaBag, startInuzukaPatrol,
} from './systems/inuzuka-patrol';
import {
  INUZUKA_REFERENCE_SCENT, INUZUKA_SCENT_COST, INUZUKA_SCENT_TITLE, INUZUKA_YARD_TRUST, finishInuzukaScent,
  inuzukaScentActive, inuzukaScentCanStart, inuzukaScentClue, inuzukaScentNotes, inuzukaYardAccess, inuzukaYardCompanion,
  inuzukaYardDone, inuzukaYardOpen, readInuzukaScent, startInuzukaScent, stopInuzukaScent, visitInuzukaYard,
} from './systems/inuzuka-yard';
import { SENJU_LOAD, SENJU_SHELTER } from './data/senju-delivery';
import {
  SENJU_ANNEX_DOOR, SENJU_ANNEX_ENTRY, SENJU_ANNEX_EXIT, SENJU_ANNEX_MAP, SENJU_ANNEX_PACK, SENJU_ANNEX_REGISTER,
  SENJU_ANNEX_REQUESTS, SENJU_ANNEX_SHELVES, SENJU_PACKAGES,
} from './data/senju-annex';
import { buildSenjuAnnex, drawSenjuParcel } from './render/maps/senju-annex';
import {
  SENJU_ANNEX_TITLE, breatheInSenjuAnnex, finishSenjuAnnexTrial, packSenjuAnnex, pickSenjuAnnexStock, senjuAnnexBreath,
  senjuAnnexDaily, senjuAnnexDone, senjuAnnexOpen, senjuAnnexReserve, senjuAnnexSpeed, senjuAnnexTrial,
  startSenjuAnnexTrial, stopSenjuAnnexTrial, visitSenjuAnnex,
} from './systems/senju-annex';
import {
  SENJU_BREATH_COST, SENJU_DELIVERY, SENJU_DELIVERY_REWARD, SENJU_LOAD_COST, breatheDuringSenjuDelivery,
  finishSenjuCrossing, finishSenjuDelivery, offerSenjuDelivery, secureSenjuCrossing, senjuDeliveryBreath,
  senjuDeliveryBridge, senjuDeliveryLabel, senjuDeliveryRoute, senjuDeliverySpots, senjuDeliveryStage,
  startSenjuDelivery, takeSenjuLoad, unloadSenjuRemedies,
} from './systems/senju-delivery';
import { SARUTOBI_BEACON, SARUTOBI_POSTS, SARUTOBI_WINDSOCK } from './data/sarutobi-signal';
import {
  SARUTOBI_POST_BOOK, SARUTOBI_POST_ENTRY, SARUTOBI_POST_EXIT, SARUTOBI_POST_LENS,
  SARUTOBI_POST_MAP, SARUTOBI_POST_REPLY,
} from './data/sarutobi-post';
import { buildSarutobiPost, drawWatchpostBeacon } from './render/maps/sarutobi-post';
import { WatchSignalGame } from './scenes/sarutobi-post';
import {
  SARUTOBI_POST_COSTS, SARUTOBI_POST_TITLE, copySarutobiPostSignal, finishSarutobiPostTrial, sarutobiPostAdvanced,
  sarutobiPostDone, sarutobiPostOpen, sarutobiPostTrial, startSarutobiPostTrial, stopSarutobiPostTrial, visitSarutobiPost,
} from './systems/sarutobi-post';
import { drawSarutobiSignal } from './render/sarutobi-signal';
import {
  SARUTOBI_FIELD_COST, SARUTOBI_REWARD, SARUTOBI_SCREEN_COST, SARUTOBI_SIGNAL,
  castSarutobiSignal, confirmSarutobiReply, finishSarutobiSignal, offerSarutobiSignal, recordSarutobiWind,
  sarutobiSignalLabel, sarutobiSignalReport, sarutobiSignalSpots, sarutobiSignalStage, sarutobiTailwind, startSarutobiSignal,
} from './systems/sarutobi-signal';
import { KAGUYA_BRACE, KAGUYA_PARTS } from './data/kaguya-brace';
import { KAGUYA_DRILL_ENTRY, KAGUYA_DRILL_EXIT, KAGUYA_DRILL_MAP, KAGUYA_DRILL_RACK, KAGUYA_DRILL_REST } from './data/kaguya-drill';
import { RESCUE_RACK_DEPTH, buildRescueRoom, drawLoadedRescueRack, drawRescueCarry } from './render/maps/kaguya-drill';
import { StretcherBraceTrial } from './scenes/kaguya-drill';
import {
  KAGUYA_DRILL_COSTS, KAGUYA_DRILL_TITLE, braceKaguyaDrill, finishKaguyaDrill, kaguyaDrill, kaguyaDrillAdvanced,
  kaguyaDrillCarrying, kaguyaDrillDone, kaguyaDrillOpen, kaguyaDrillProgress, kaguyaRoomOpen, startKaguyaDrill, stopKaguyaDrill,
} from './systems/kaguya-drill';
import {
  KAGUYA_BRACE_COST, KAGUYA_BRACE_REWARD, KAGUYA_RESCUE, canUseKaguyaSpur,
  collectKaguyaPart, finishKaguyaRescue, kaguyaPartsMissing, kaguyaPartsPlan, kaguyaRescueLabel,
  kaguyaRescueMethod, kaguyaRescueSpots, kaguyaRescueStage, offerKaguyaRescue, planKaguyaParts,
  releaseKaguyaStretcher, startKaguyaRescue,
} from './systems/kaguya-brace';
import { KURAMA_PROBES, KURAMA_SOURCES, kuramaKnotsLabel } from './data/kurama-echo';
import { ECHO_RHYTHMS, ECHO_TONES, KURAMA_ROOM_BELLS, KURAMA_ROOM_BOOK, KURAMA_ROOM_ENTRY, KURAMA_ROOM_EXIT, KURAMA_ROOM_MAP } from './data/kurama-room';
import { buildKuramaRoom } from './render/maps/kurama-room';
import { KuramaListeningTrial } from './scenes/kurama-room';
import {
  KURAMA_ROOM_COSTS, KURAMA_ROOM_TITLE, finishKuramaRoom, kuramaRoomAdvanced, kuramaRoomDone,
  kuramaRoomKurenai, kuramaRoomOpen, kuramaRoomTrial, recordKuramaRoomRound, startKuramaRoom, stopKuramaRoom,
} from './systems/kurama-room';
import { drawKuramaEcho } from './render/kurama-echo';
import {
  KURAMA_ECHO, KURAMA_ECHO_COST, KURAMA_ECHO_REWARD, checkKuramaSource, finishKuramaEcho,
  kuramaEchoClue, kuramaEchoLabel, kuramaEchoNotes, kuramaEchoSpots, kuramaEchoStage,
  listenWithKuramaVeil, offerKuramaEcho, startKuramaEcho,
} from './systems/kurama-echo';
import { FUMA_STATIONS } from './data/fuma-return';
import { FUMA_POST_ENTRY, FUMA_POST_EXIT, FUMA_POST_MAP, FUMA_POST_RACK, FUMA_POST_RANGES } from './data/fuma-post';
import { buildFumaPost } from './render/maps/fuma-post';
import {
  FUMA_POST_COST, FUMA_POST_TRUST, finishFumaPost, fumaPostAccess, fumaPostAdvanced, fumaPostDone,
  fumaPostInstructor, fumaPostTrial, hitFumaPostRange, startFumaPost, stopFumaPost,
} from './systems/fuma-post';
import { FumaReturnTrial } from './scenes/fuma-return';
import {
  FUMA_COST, FUMA_FIELD, FUMA_FIELD_REWARD, catchFumaThrow, finishFumaField, fumaFieldLabel, fumaFieldSpots,
  fumaFieldStage, launchFumaThrow, offerFumaField, recoverFumaThrow, startFumaField,
} from './systems/fuma-return';
import { CHINOIKE_LEDGER, CHINOIKE_SEALS } from './data/chinoike-seal';
import { CHINOIKE_ROOM_BOOK, CHINOIKE_ROOM_ENTRY, CHINOIKE_ROOM_EXIT, CHINOIKE_ROOM_MAP, CHINOIKE_ROOM_PLATE } from './data/chinoike-room';
import { buildChinoikeRoom } from './render/maps/chinoike-room';
import { ChinoikePlateTrial } from './scenes/chinoike-room';
import {
  CHINOIKE_ROOM_COSTS, CHINOIKE_ROOM_TITLE, chinoikeRoomAdvanced, chinoikeRoomCanWork, chinoikeRoomDone, chinoikeRoomOpen,
  chinoikeRoomTrial, finishChinoikeRoom, printChinoikeRoomPlate, startChinoikeRoom, stopChinoikeRoom,
} from './systems/chinoike-room';
import {
  CHINOIKE_EXPEDITION, CHINOIKE_EXPEDITION_REWARD, CHINOIKE_GAZE_COST, CHINOIKE_OUTER_COST,
  chinoikeExpeditionLabel, chinoikeExpeditionSpots, chinoikeExpeditionStage, chinoikeLedgerNote, chinoikeSealState,
  copyChinoikeLedger, finishChinoikeExpedition, offerChinoikeExpedition, readChinoikeSeal, startChinoikeExpedition, weakenChinoikeSeal,
} from './systems/chinoike-seal';
import { YUKI_ROOM_BANK, YUKI_ROOM_BOOK, YUKI_ROOM_ENTRY, YUKI_ROOM_EXIT, YUKI_ROOM_GAUGE, YUKI_ROOM_LANES, YUKI_ROOM_MAP, YUKI_ROOM_WATER } from './data/yuki-room';
import { buildYukiRoom } from './render/maps/yuki-room';
import {
  YUKI_ROOM_COST, YUKI_ROOM_TITLE, crossYukiRoom, finishYukiRoom, measureYukiRoom, startYukiRoom, stopYukiRoom,
  yukiRoomAdvanced, yukiRoomBridge, yukiRoomCanWork, yukiRoomDone, yukiRoomLevel, yukiRoomOpen, yukiRoomTrial,
} from './systems/yuki-room';
import { YUKI_BANK, YUKI_GAUGE, YUKI_ROPE } from './data/yuki-gauge';
import { drawYukiShelf } from './render/yuki-gauge';
import {
  YUKI_GAUGE_REWARD, YUKI_GUARD_COST, YUKI_ICE_COST, YUKI_ROPE_COST, YUKI_SURVEY,
  collectYukiRope, finishYukiSurvey, formYukiIce, offerYukiSurvey, planYukiRope, readYukiGauge, stabilizeYukiIce,
  startYukiSurvey, yukiIcePath, yukiReinforcement, yukiRopeState, yukiSurveyLabel, yukiSurveySpots, yukiSurveyStage,
} from './systems/yuki-gauge';
import { AKIMICHI_CART, AKIMICHI_WEDGE } from './data/akimichi-trail';
import { drawAkimichiLog, drawAkimichiProp } from './render/akimichi-trail';
import {
  AKIMICHI_LOADS, AKIMICHI_PATIO_ENTRY, AKIMICHI_PATIO_EXIT, AKIMICHI_PATIO_MAP, AKIMICHI_PAVILION,
} from './data/akimichi-pavilion';
import { buildAkimichiPatio, drawAkimichiBale } from './render/maps/akimichi-pavilion';
import {
  AKIMICHI_CARGO_TITLE, AKIMICHI_PAVILION_TRUST, advanceAkimichiCargo, akimichiCargo, akimichiCargoMayStart, akimichiCargoSpeed,
  akimichiPavilionDone, akimichiPavilionInvitation, akimichiPavilionOpen, finishAkimichiCargo, startAkimichiCargo,
  relocateAkimichiCargo, stopAkimichiCargo, visitAkimichiPavilion,
} from './systems/akimichi-pavilion';
import {
  AKIMICHI_TRAIL, AKIMICHI_TRAIL_COST, AKIMICHI_TRAIL_REWARD, akimichiLogBlocking, akimichiTrailLabel,
  akimichiTrailMethod, akimichiTrailSpots, akimichiTrailStage, akimichiWedgeState, canClearAkimichiLog,
  clearAkimichiLog, collectAkimichiWedge, finishAkimichiTrail, inspectAkimichiCart, offerAkimichiTrail,
  planAkimichiWedge, startAkimichiTrail,
} from './systems/akimichi-trail';
import {
  HYUGA_DOJO_BOARD, HYUGA_DOJO_ENTRY, HYUGA_DOJO_TARGET,
} from './data/hyuga-dojo';
import { HYUGA_FAMILY_NOTES, HYUGA_FLOOR_MARKS, HYUGA_GATE, HYUGA_HOST, HYUGA_HOST_FEET } from './data/hyuga-residence';
import {
  HYUGA_FLOOR_COST, HYUGA_FLOOR_TITLE, HYUGA_INVITATION_TRUST, completeHyugaFloorPractice, hyugaFloorPractice,
  hyugaHallOpen, hyugaResidenceAccess, hyugaResidenceSpots, readHyugaFamilyNotes,
} from './systems/hyuga-residence';
import {
  HYUGA_DOJO_COST, KAITEN_TRAIN_COST, completeDojoPractice, dojoPracticeUsed,
  hyugaDojoOpen, hyugaDojoPracticeOptions, kaitenLesson, learnKaitenAtDojo,
} from './systems/hyuga-dojo';
import { HOSPITAL_DESK, HOSPITAL_DOOR, HOSPITAL_ENTRY, HOSPITAL_EXIT, HOSPITAL_PATIENT, HOSPITAL_STREET_ARRIVAL, HOSPITAL_TABLE, HOSPITAL_WALL } from './data/hospital';
import {
  canStartFirstCare, enrollMedicalCourse, finishFirstCare, firstCare, FIRST_CARE_TITLE, firstCareLabel, hearHospitalPatient, hospital,
  hospitalCare, medicalCourse, medicalCourseLabel, MEDICAL_CALIBRATION_SCORE, MEDICAL_COURSE, MEDICAL_EXAM_COST, MEDICAL_EXAM_SCORE,
  receiveHospitalCare, recordHospitalPractice, recordMedicalCalibration, recordMedicalExam, startFirstCare,
} from './systems/hospital';
import { HOKAGE_AUDIENCE, HOKAGE_SEAT, TOWER_DESK, TOWER_DOOR, TOWER_ENTRY, TOWER_EXIT, TOWER_GUARD, TOWER_RECEPTION, TOWER_STREET_ARRIVAL, TOWER_WALL } from './data/hokage-tower';
import { fileTowerAssignmentReport, towerAdministration, TOWER_ADMINISTRATION_LABELS, towerFieldArchive, towerMissionDesk } from './systems/hokage-tower';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const cisternMaps = { flooded: buildWoodsCistern(false), dry: buildWoodsCistern(true) };
const maps: Record<MapId, GameMap> = {
  rua: buildStreet(), campo: buildField(), sala: buildClassroom(), estrada: buildWavesRoad(),
  ondas: buildClassicArea('ondas'), floresta: buildExamForest(), arena: buildClassicArea('arena'),
  suna: buildClassicArea('suna'), vale: buildClassicArea('vale'), torre: buildHokageTower(), hospital: buildHospital(),
  bosque: buildKonohaForest(() => !!c && yukiIcePath(c), () => !!c && akimichiLogBlocking(c)),
  cisterna: cisternMaps.flooded, 'dojo-hyuga': buildHyugaDojo(() => !!c && hyugaHallOpen(c)),
  [AKIMICHI_PATIO_MAP]: buildAkimichiPatio(),
  [INUZUKA_YARD_MAP]: buildInuzukaYard(),
  [ABURAME_GARDEN_MAP]: buildAburameGarden(),
  [SEAL_ROOM_MAP]: buildSealRoom(),
  [UCHIHA_COURT_MAP]: buildUchihaCourtyard(),
  [SENJU_ANNEX_MAP]: buildSenjuAnnex(),
  [SARUTOBI_POST_MAP]: buildSarutobiPost(),
  [FUMA_POST_MAP]: buildFumaPost(),
  [KAGUYA_DRILL_MAP]: buildRescueRoom(),
  [KURAMA_ROOM_MAP]: buildKuramaRoom(),
  [CHINOIKE_ROOM_MAP]: buildChinoikeRoom(),
  [YUKI_ROOM_MAP]: buildYukiRoom(() => c ? yukiRoomBridge(c) : undefined),
};

// ——— Estado de sessão ———
let c: Campaign | null = null;
let slot = 0, snapshot: string | null = null, blockedWrites = false, dirty = false, savedAt = 0;
let busy = false, clock = 0, last = 0, phase = 0, walkFrame = -1, gestureUntil = 0;
let gardenLaunchAt = -5, cisternHydrationAt = -5, kaguyaBraceAt = -5;
let camera = { x: 0, y: 0 }, zoomCloser = innerWidth < 640 && innerHeight > innerWidth;
let lessonMode = false;
const held = new Set<string>();
let turningAtForestExit = false;

interface Npc { id: string; actor: Actor; name: string; x: number; y: number; dir: Dir; frame: number; route: [number, number][]; idx: number; rest: number; dist: number; duty?: NpcDuty }
let npcs: Npc[] = [];
let contact: { kind: 'npc'; npc: Npc } | { kind: 'spot'; id: string; label: string } | null = null;
let escortTrail: { x: number; y: number; dir: Dir }[] = [];
let forestSealUntil = 0;

// ——— Telas ———
type Screen = 'title' | 'slots' | 'create' | 'game';
let screen: Screen = 'title';
function show(id: Screen) {
  screen = id;
  for (const s of ['title', 'slots', 'create', 'game']) $(`s-${s}`).hidden = s !== id;
  held.clear();
  size();
}
document.querySelectorAll<HTMLButtonElement>('[data-back]').forEach((b) => (b.onclick = () => (b.dataset.back === 'title' ? openTitle() : openSlots())));

function safeRead(i: number) { try { return readSlot(localStorage, i); } catch { return null; } }
function lastPlayedSlot() {
  try {
    const value = Number(localStorage.getItem(LAST_SLOT_KEY) ?? -1);
    return Number.isInteger(value) && value >= 0 && value < SLOT_COUNT ? value : -1;
  } catch { return -1; }
}

// Menu principal navegável por teclado, mouse e toque.
const titleFooter = $('title-footer');
titleFooter.prepend(`v${GAME_VERSION} · `);
let menuIndex = 0;
function menuButtons(box: HTMLElement) { return [...box.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')]; }
function setCurrent(box: HTMLElement, i: number) {
  const list = menuButtons(box);
  if (!list.length) return;
  menuIndex = (i + list.length) % list.length;
  list.forEach((b, k) => b.setAttribute('aria-current', String(k === menuIndex)));
}

function openTitle() {
  show('title');
  c = null;
  const lastSlot = lastPlayedSlot();
  const info = lastSlot >= 0 ? safeRead(lastSlot) : null;
  const box = $('mainmenu');
  box.replaceChildren();
  const add = (label: string, fn: () => void) => { const b = document.createElement('button'); b.textContent = label; b.onclick = fn; b.onmouseenter = () => setCurrent(box, menuButtons(box).indexOf(b)); box.append(b); };
  if (info?.kind === 'ok') add('Continuar', () => {
    const current = safeRead(lastSlot);
    if (current?.kind === 'ok') startGame(lastSlot, current.campaign, current.raw);
    else openSlots('A última jornada não está mais disponível.');
  });
  add('Jogar', () => openSlots());
  add(`Som: ${audio.enabled ? 'ligado' : 'desligado'}`, () => { audio.toggleAll(); openTitle(); });
  add('Controles', () => toastTitle('Andar: WASD ou setas · Interagir: E ou Enter · Menu: Esc · No celular, use o direcional e o botão A.'));
  setCurrent(box, 0);
}
function toastTitle(text: string) {
  let p = $('s-title').querySelector<HTMLParagraphElement>('.titletip');
  if (!p) { p = document.createElement('p'); p.className = 'tagline titletip'; p.style.marginTop = '18px'; $('mainmenu').after(p); }
  p.textContent = text;
}

const deleteDialog = $<HTMLDialogElement>('delete-save');
let pendingDelete: { index: number; raw: string } | null = null;

deleteDialog.addEventListener('close', () => {
  const pending = pendingDelete;
  pendingDelete = null;
  if (deleteDialog.returnValue !== 'delete' || !pending) return;
  const { index, raw } = pending;
  const result = deleteSlot(localStorage, index, raw);
  const message = result.ok ? `Save da jornada ${index + 1} excluído.`
    : result.reason === 'conflict' ? 'A jornada mudou em outra aba. Confira antes de tentar excluir de novo.'
    : 'O navegador não conseguiu excluir o save.';
  openSlots(message, index);
});

const saveFile = $<HTMLInputElement>('save-file');
let importTarget: number | null = null;
saveFile.onchange = async () => {
  const index = importTarget;
  const file = saveFile.files?.[0];
  importTarget = null;
  saveFile.value = '';
  if (index === null || !file) return;
  let message = 'O arquivo escolhido não contém uma jornada compatível.';
  if (file.size > MAX_SAVE_BYTES) message = 'O arquivo excede o tamanho máximo de 1 MB.';
  else {
    try {
      const result = importSlot(localStorage, index, await file.text());
      if (result.ok) message = `Save importado para a jornada ${index + 1}.`;
      else if (result.reason === 'conflict') message = 'A jornada foi preenchida. Escolha outro slot vazio.';
      else if (result.reason === 'storage') message = 'O navegador não conseguiu guardar o save importado.';
    } catch { message = 'Não foi possível ler o arquivo escolhido.'; }
  }
  if (screen === 'slots') openSlots(message, index);
};

function exportSave(campaign: Campaign, index: number) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(campaign)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `ascensao-jornada-${index + 1}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}

function openSlots(message = '', focusSlot = 0) {
  show('slots');
  c = null;
  $('slot-status').textContent = message;
  const box = $('slots');
  box.replaceChildren();
  for (let i = 0; i < SLOT_COUNT; i++) {
    const info = safeRead(i);
    const card = document.createElement('article');
    card.className = 'slot-card';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'slot';
    b.dataset.slot = String(i);
    const face = document.createElement('canvas');
    face.width = 36; face.height = 39;
    b.append(face);
    const add = (tag: string, text: string) => { const e = document.createElement(tag); e.textContent = text; b.append(e); };
    add('small', `Jornada ${i + 1}`);
    if (!info || info.kind === 'broken') {
      add('strong', 'Indisponível'); add('span', info?.kind === 'broken' ? `Save ilegível: ${info.error}` : 'Armazenamento bloqueado');
      b.disabled = true;
    } else if (info.kind === 'empty') {
      b.classList.add('empty'); add('strong', 'Vazio'); add('span', 'Criar personagem');
      b.onclick = () => openCreate(i);
    } else {
      const s = info.campaign;
      const fg = face.getContext('2d')!; fg.imageSmoothingEnabled = false;
      fg.translate(-2, -6); drawActor(fg, 20, 44, { role: 'player', look: { ...s.profile }, bandana: s.rank !== 'Estudante da Academia' }, 'down', -1);
      add('strong', s.profile.name);
      add('span', `${s.rank} · Dia ${s.day} · ${PERIODS[s.period]}`);
      add('span', `${s.profile.clan} · ${Math.max(1, Math.round(s.playtime / 60))} min de jogo`);
      b.onclick = () => {
        const current = safeRead(i);
        if (current?.kind === 'ok') startGame(i, current.campaign, current.raw);
        else openSlots('A jornada mudou. Confira os saves disponíveis.', i);
      };
    }
    card.append(b);
    const actions = el('div', 'slot-actions');
    if (info?.kind === 'empty') {
      const upload = el('button', 'ghost slot-import', 'Importar save') as HTMLButtonElement;
      upload.type = 'button';
      upload.setAttribute('aria-label', `Importar save na jornada ${i + 1}`);
      upload.onclick = () => { importTarget = i; saveFile.click(); };
      actions.append(upload);
    } else if (info?.kind === 'ok') {
      const download = el('button', 'ghost slot-export', 'Exportar save') as HTMLButtonElement;
      download.type = 'button';
      download.setAttribute('aria-label', `Exportar save da jornada ${i + 1}`);
      download.onclick = () => {
        const current = safeRead(i);
        if (current?.kind === 'ok') exportSave(current.campaign, i);
        else openSlots('A jornada mudou. Confira os saves disponíveis.', i);
      };
      actions.append(download);
    }
    if (info && info.raw !== null) {
      const raw = info.raw;
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'ghost slot-delete'; del.textContent = 'Excluir save';
      del.setAttribute('aria-label', `Excluir save da jornada ${i + 1}`);
      del.onclick = () => {
        pendingDelete = { index: i, raw };
        $('delete-target').textContent = `Jornada ${i + 1} · ${info.kind === 'ok' ? info.campaign.profile.name : 'Save ilegível'}`;
        deleteDialog.returnValue = 'cancel';
        deleteDialog.showModal();
      };
      actions.append(del);
    }
    if (actions.childElementCount) card.append(actions);
    box.append(card);
  }
  for (const b of menuButtons(box)) {
    b.onmouseenter = b.onfocus = () => setCurrent(box, menuButtons(box).indexOf(b));
  }
  (box.querySelector<HTMLButtonElement>(`[data-slot="${focusSlot}"]:not(:disabled)`) ?? menuButtons(box)[0] ?? $('s-slots').querySelector('button'))?.focus();
}

// ——— Criação de personagem ———
type Key = Exclude<keyof Profile, 'bandAtWaist' | 'bandPosition'> | 'difficulty' | 'fidelity';
interface Opt { key: Key; label: string; values: readonly string[]; colors?: Record<string, string | readonly string[]>; describe?: (v: string) => string }
const palette = (key: Key, label: string, colors: NonNullable<Opt['colors']>): Opt => ({ key, label, colors, values: Object.keys(colors) });
const LABELS: Record<string, string> = { facil: 'Fácil', normal: 'Normal', dificil: 'Difícil', fiel: 'Fiel ao anime', equilibrado: 'Equilibrado', alternativo: 'Mundo alternativo' };
const CREATE_TABS: { id: string; label: string; opts: Opt[] }[] = [
  { id: 'body', label: 'Corpo', opts: [
    { key: 'sex', label: 'Sexo', values: ['Masculino', 'Feminino'] },
    palette('skin', 'Tom de pele', skinSet),
    { key: 'mark', label: 'Marca no rosto', values: MARKS },
  ] },
  { id: 'hair', label: 'Cabelo', opts: [
    { key: 'cut', label: 'Penteado', values: CUTS },
    palette('hair', 'Cor do cabelo', hairSet),
  ] },
  { id: 'outfit', label: 'Roupa', opts: [
    { key: 'outfit', label: 'Modelo', values: OUTFITS },
    palette('coat', 'Cor do traje', clothes),
    { key: 'scarf', label: 'Cachecol', values: SCARVES },
    { ...palette('trim', 'Cor do tecido', trimSet), describe: () => 'Colore o cachecol e os detalhes de tecido do traje.' },
  ] },
  { id: 'accessory', label: 'Acessórios', opts: [
    { key: 'accessory', label: 'Acessório', values: ACCESSORIES },
    { ...palette('accessoryTone', 'Acabamento', accessorySet), describe: () => 'Muda a cor dos óculos, da máscara, do brinco e da presilha.' },
    { ...palette('band', 'Cor da faixa', bandSet), describe: () => 'Colore a faixa opcional e a bandana que você recebe na graduação.' },
  ] },
  { id: 'world', label: 'Mundo', opts: [
    { key: 'difficulty', label: 'Dificuldade', values: ['facil', 'normal', 'dificil'], describe: (v) => ({ facil: 'Adversários mais fracos.', normal: 'O equilíbrio pensado para a campanha.', dificil: 'Adversários batem mais forte.' }[v] ?? '') },
    { key: 'fidelity', label: 'História', values: ['fiel', 'equilibrado', 'alternativo'], describe: (v) => ({ fiel: 'Os acontecimentos seguem o anime, a menos que você mude o rumo de propósito.', equilibrado: 'O anime é a referência, mas o mundo reage às chances e às suas escolhas.', alternativo: 'O mundo se afasta do roteiro com facilidade.' }[v] ?? '') },
  ] },
];
const DEFAULTS: Record<Key, string> = {
  name: '', sex: 'Masculino', skin: 'Dourada', hair: 'Preto', cut: 'Curto', coat: 'Índigo', difficulty: 'normal', fidelity: 'equilibrado',
  ...LOOK_DEFAULTS,
  // O destino do personagem é sorteado quando a jornada começa.
  village: 'Sortear', clan: 'Sortear', element: 'Sortear', talent: 'Sortear', attribute: 'Sortear', past: 'Sortear',
};
let form: Record<Key, string> = { ...DEFAULTS };
function availableChoices(option: Opt): readonly string[] {
  return option.key === 'cut' && form.sex === 'Feminino' ? [...option.values, FEMININE_CUT] : option.values;
}

function setCreateChoice(key: Key, value: string) {
  form[key] = value;
  if (key === 'sex' && value !== 'Feminino' && form.cut === FEMININE_CUT) form.cut = DEFAULTS.cut;
}
let createTab = 0, createRow = 0, previewDir = 0;
let previewWalking = false, previewDirty = true;
const DESTINY_NOTE = 'Seu clã, aldeia, afinidade, talento e histórico são sorteados no início. As trilhas de clã têm treinos iniciais e continuam em desenvolvimento.';
const PREVIEW_DIRS: Dir[] = ['down', 'right', 'up', 'left'];
const PREVIEW_LABELS = ['Frente', 'Perfil direito', 'Costas', 'Perfil esquerdo'];

function readForm(): { p: Profile; s: Settings } {
  const { difficulty, fidelity, ...rest } = form;
  return { p: { ...(rest as unknown as Profile), name: $<HTMLInputElement>('f_name').value.trim() }, s: { difficulty: difficulty as Settings['difficulty'], fidelity: fidelity as Settings['fidelity'] } };
}
function selectCreateTab(i: number, focus = false) {
  createTab = i;
  createRow = 0;
  renderCreate();
  if (focus) $('ctabs').querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus();
}

function renderCreate() {
  const tabs = $('ctabs');
  tabs.replaceChildren(...CREATE_TABS.map((t, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.role = 'tab'; b.textContent = t.label; b.id = `look-tab-${t.id}`;
    b.setAttribute('aria-selected', String(i === createTab));
    b.setAttribute('aria-controls', 'rows');
    b.tabIndex = i === createTab ? 0 : -1;
    b.onclick = () => selectCreateTab(i, true);
    return b;
  }));
  const rows = $('rows');
  rows.replaceChildren();
  const tab = CREATE_TABS[createTab];
  rows.setAttribute('role', 'tabpanel');
  rows.setAttribute('aria-labelledby', `look-tab-${tab.id}`);
  tab.opts.forEach((o, i) => {
    const r = document.createElement('fieldset');
    r.className = 'opt';
    const name = document.createElement('legend');
    name.textContent = o.label;
    const val = document.createElement('b'); val.className = 'opt-value';
    name.append(val);
    const group = document.createElement('div');
    group.className = o.colors ? 'swatches' : 'look-choices';
    for (const value of availableChoices(o)) {
      const b = document.createElement('button');
      const label = LABELS[value] ?? value;
      b.type = 'button';
      b.dataset.choice = value;
      if (o.colors) {
        b.className = 'swatch';
        b.title = label;
        b.setAttribute('aria-label', label);
        const colors = o.colors[value];
        b.style.setProperty('--swatch', typeof colors === 'string' ? colors : `linear-gradient(135deg, ${colors[2]} 0 28%, ${colors[1]} 29% 68%, ${colors[0]} 69%)`);
      } else {
        b.className = 'look-choice';
        b.textContent = label;
      }
      b.onclick = () => { createRow = i; setCreateChoice(o.key, value); updateCreate(); };
      group.append(b);
    }
    r.addEventListener('focusin', () => { createRow = i; updateCreate(); });
    r.append(name, group);
    rows.append(r);
  });
  const d = document.createElement('p'); d.className = 'desc'; d.id = 'optDesc';
  rows.append(d);
  updateCreate();
  $('origin').textContent = DESTINY_NOTE;
}
function updateCreate() {
  const opts = CREATE_TABS[createTab].opts;
  $('rows').querySelectorAll('.opt').forEach((r, i) => {
    const opt = opts[i], value = form[opt.key];
    r.setAttribute('data-current', String(i === createRow));
    r.querySelector('.opt-value')!.textContent = LABELS[value] ?? value;
    r.querySelectorAll<HTMLButtonElement>('[data-choice]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.choice === value)));
  });
  const o = opts[createRow];
  $('optDesc').textContent = o?.describe?.(form[o.key]) ?? '';
  previewDirty = true;
}
function cycleOpt(dirn: -1 | 1) {
  const o = CREATE_TABS[createTab].opts[createRow];
  const values = availableChoices(o);
  const i = values.indexOf(form[o.key]);
  setCreateChoice(o.key, values[(i + dirn + values.length) % values.length]);
  updateCreate();
  $('rows').querySelectorAll('.opt')[createRow]?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
}
function drawPreview() {
  if (!previewWalking && !previewDirty) return;
  previewDirty = false;
  const g2 = $<HTMLCanvasElement>('preview').getContext('2d')!;
  g2.clearRect(0, 0, 96, 104);
  g2.imageSmoothingEnabled = false;
  const dir = PREVIEW_DIRS[previewDir % 4];
  g2.save(); g2.scale(2, 2); drawActor(g2, 24, 47, { role: 'player', look: readForm().p }, dir, previewWalking ? Math.floor(clock * 6) % 4 : -1); g2.restore();
}
function openCreate(i: number) {
  slot = i;
  form = { ...DEFAULTS };
  $<HTMLInputElement>('f_name').value = '';
  createTab = 0; createRow = 0;
  previewWalking = false;
  $('preview-motion').setAttribute('aria-pressed', 'false');
  rotatePreview(-previewDir);
  show('create');
  renderCreate();
  $('f_name').focus();
}
function rotatePreview(step: number) {
  previewDir = (previewDir + step + 4) % 4;
  $('preview-facing').textContent = PREVIEW_LABELS[previewDir];
  previewDirty = true;
}
$('rotL').onclick = () => rotatePreview(-1);
$('rotR').onclick = () => rotatePreview(1);
$('preview-motion').onclick = () => {
  previewWalking = !previewWalking;
  $('preview-motion').setAttribute('aria-pressed', String(previewWalking));
  previewDirty = true;
};
$('f_name').oninput = () => ($('origin').textContent = DESTINY_NOTE);
$('randomize').onclick = () => {
  for (const t of CREATE_TABS) for (const o of t.opts) if (t.id !== 'world' && o.key !== 'sex') {
    const values = availableChoices(o);
    setCreateChoice(o.key, values[Math.floor(Math.random() * values.length)]);
  }
  updateCreate();
};
$('form').onsubmit = (e) => {
  e.preventDefault();
  const { p, s } = readForm();
  if (!p.name) { $('f_name').focus(); $<HTMLInputElement>('f_name').placeholder = 'Seu shinobi precisa de um nome'; return; }
  const current = safeRead(slot);
  if (current?.kind !== 'empty') { openSlots('Esta jornada não está mais vazia ou acessível.', slot); return; }
  startGame(slot, newCampaign(p, s, randomSeed()), null);
};

// ——— Salvamento ———
function save(manual = false): boolean {
  if (!c || blockedWrites) return false;
  const r = writeSlot(localStorage, slot, c, snapshot);
  if (r.ok) { snapshot = r.raw; dirty = false; if (manual) toast(`Campanha salva no slot ${slot + 1}.`); return true; }
  if (r.reason === 'conflict') { blockedWrites = true; toast('Outra aba alterou esta campanha. Volte às campanhas para recarregar.'); }
  else toast('O navegador não conseguiu salvar a campanha.');
  return false;
}
window.addEventListener('pagehide', () => { if (dirty) save(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && dirty) save(); });

// ——— Início da campanha ———
function startGame(i: number, camp: Campaign, raw: string | null) {
  slot = i; c = camp; snapshot = raw; blockedWrites = false; busy = false; lessonMode = false;
  relocateAkimichiCargo(camp);
  if (!akimichiCargo(camp)) stopAkimichiCargo(camp);
  if (!inuzukaScentActive(camp)) stopInuzukaScent(camp);
  if (!aburameGardenTrial(camp)) stopAburameGardenTrial(camp);
  if (!sealRoomTrial(camp)) stopSealRoomTrial(camp);
  if (!uchihaLanternTrial(camp)) stopUchihaLanternTrial(camp);
  if (!senjuAnnexTrial(camp)) stopSenjuAnnexTrial(camp);
  if (!sarutobiPostTrial(camp)) stopSarutobiPostTrial(camp);
  if (!fumaPostTrial(camp)) stopFumaPost(camp);
  if (!cisternFlowTrial(camp)) stopCisternFlow(camp);
  if (!kaguyaDrillProgress(camp)) stopKaguyaDrill(camp);
  if (!kuramaRoomTrial(camp)) stopKuramaRoom(camp);
  if (!chinoikeRoomTrial(camp)) stopChinoikeRoom(camp);
  if (!yukiRoomTrial(camp)) stopYukiRoom(camp);
  kaguyaBraceAt = -5;
  gardenLaunchAt = -5;
  cisternHydrationAt = -5;
  maps.cisterna = cisternDrained(camp) ? cisternMaps.dry : cisternMaps.flooded;
  try { localStorage.setItem(LAST_SLOT_KEY, String(i)); } catch { /* sem armazenamento */ }
  show('game');
  shownMap = null;
  // Aulas e minijogos começam do mesmo checkpoint após fechar o navegador.
  if (c.map === 'sala' && classicChapter(c)?.id !== 'escrita') enterMap('rua', 450, 204, 'down', false);
  else if (c.map === 'vale' && valleyReportPending(c)) enterMap('rua', 470, 238, 'down', false);
  else if (c.map === 'floresta' && blocked(maps.floresta, c.x, c.y)) {
    const bank = forestRecoveryPoint(c.x, c.y);
    enterMap('floresta', bank.x, bank.y, 'right', false);
  }
  else if (c.map === YUKI_ROOM_MAP && c.y < YUKI_ROOM_WATER.y && !yukiRoomBridge(c)) {
    enterMap(YUKI_ROOM_MAP, YUKI_ROOM_ENTRY.x, YUKI_ROOM_ENTRY.y, YUKI_ROOM_ENTRY.dir, false);
  }
  else if (blocked(maps[c.map], c.x, c.y)) {
    const newBuilding = (c.map === 'rua' ? [
      { wall: TOWER_WALL, arrival: TOWER_STREET_ARRIVAL },
      { wall: HOSPITAL_WALL, arrival: HOSPITAL_STREET_ARRIVAL },
      { wall: YAMANAKA_TABLE_WALL, arrival: YAMANAKA_TABLE },
    ] : [])
      .find(({ wall }) => camp.x > wall.x - 3 && camp.x < wall.x + wall.w + 3
        && camp.y > wall.y - 1 && camp.y < wall.y + wall.h + 1);
    const entry = newBuilding ? newBuilding.arrival
      : c.map === 'rua' ? HOME_SPOT : c.map === 'campo'
        ? (c.x > MEMORIAL_WALL.x - 3 && c.x < MEMORIAL_WALL.x + MEMORIAL_WALL.w + 3
          && c.y > MEMORIAL_WALL.y - 1 && c.y < MEMORIAL_WALL.y + MEMORIAL_WALL.h + 1 ? MEMORIAL_STONE : { x: 596, y: 240 })
      : c.map === 'sala' ? { x: 240, y: 230 } : c.map === 'estrada' ? roadRecoveryPoint(c.x, c.y)
        : c.map === 'vale' ? VALLEY_ENTRY : c.map === 'ondas' ? villageRecoveryPoint(c.x, c.y)
          : c.map === 'bosque' ? woodsRecoveryPoint(c.x, c.y, (x, y) => !blocked(maps.bosque, x, y))
          : c.map === 'arena' ? arenaRecoveryPoint(c.x, c.y)
          : c.map === 'suna' ? sunaRecoveryPoint(c.x, c.y) : c.map === 'torre' ? TOWER_ENTRY : c.map === 'hospital' ? HOSPITAL_ENTRY
            : c.map === 'cisterna' ? CISTERN_ENTRY : c.map === 'dojo-hyuga' ? HYUGA_DOJO_ENTRY
              : c.map === AKIMICHI_PATIO_MAP ? AKIMICHI_PATIO_ENTRY : c.map === INUZUKA_YARD_MAP ? INUZUKA_YARD_ENTRY
                : c.map === ABURAME_GARDEN_MAP ? ABURAME_GARDEN_ENTRY : c.map === SEAL_ROOM_MAP ? SEAL_ROOM_ENTRY
                  : c.map === UCHIHA_COURT_MAP ? UCHIHA_COURT_ENTRY : c.map === SENJU_ANNEX_MAP ? SENJU_ANNEX_ENTRY
                    : c.map === SARUTOBI_POST_MAP ? SARUTOBI_POST_ENTRY
                      : c.map === FUMA_POST_MAP ? FUMA_POST_ENTRY
                        : c.map === KAGUYA_DRILL_MAP ? KAGUYA_DRILL_ENTRY
                          : c.map === KURAMA_ROOM_MAP ? KURAMA_ROOM_ENTRY
                            : c.map === CHINOIKE_ROOM_MAP ? CHINOIKE_ROOM_ENTRY
                              : c.map === YUKI_ROOM_MAP ? YUKI_ROOM_ENTRY : CLASSIC_ENTRY;
    enterMap(c.map, entry.x, entry.y, c.map === 'arena' ? 'up' : 'right', false);
  }
  else enterMap(c.map, c.x, c.y, c.dir, false);
  if (c.rank === 'Genin' && !geninStage(c)) {
    for (const event of dueEvents(c, 'dawn').filter((e) => e.id === 'formacao-equipes')) resolveEvent(c, event);
    placeNpcs();
  }
  save();
  refresh();
  if (c.day === 1 && c.quest === 'matricula-ficha' && c.log.length <= 1 && !c.flags['intro-academia-lida']) {
    const cl = clanByName(c.profile.clan);
    void say(null, [origin(c.profile), `Clã: ${c.profile.clan}. ${cl.blurb}`, `Talento natural: ${c.profile.talent}.`, `Manhã do primeiro dia. ${c.profile.name} sai de casa com a ficha da Academia em mente.`, 'A ficha de matrícula fica no quadro de avisos da Rua da Academia, perto da escadaria.']).then(() => {
      if (c !== camp) return;
      camp.flags['intro-academia-lida'] = true;
      save();
    });
  }
}

// ——— NPCs por mapa e período ———
function actorFor(id: string): Actor {
  const d = CHARACTERS[id];
  const grad = String(c?.flags[`exame:${id}`] ?? '').startsWith('aprovado');
  return { role: d.role, look: d.look, spriteId: id, bandana: grad || d.rank === 'Jōnin' || d.rank === 'Genin' };
}

function placeNpcs() {
  if (!c) return;
  if (recordTeamDeployment(c)) dirty = true;
  npcs = [];
  for (const { id, map, x, y, dir, route, duty } of npcAgenda(c, lessonMode)) {
    if (map !== c.map) continue;
    npcs.push({ id, actor: actorFor(id), name: CHARACTERS[id].name, x, y, dir: dir ?? 'down',
      frame: -1, route: route ?? [], idx: 0, rest: 1.5, dist: 0, duty });
  }
  const trip = wavesStage(c);
  if ((geninStage(c) === 'ondas' || trip) && c.map === 'rua') {
    npcs.push({ id: 'tazuna', name: 'Tazuna', actor: TAZUNA, ...TAZUNA_SPOT, dir: 'down', frame: -1, route: [], idx: 0, rest: 0, dist: 0 });
  }
  if (c.map === 'estrada' && trip) {
    npcs.push({ id: 'tazuna', name: 'Tazuna', actor: TAZUNA, ...ROAD_TAZUNA, dir: 'left', frame: -1, route: [], idx: 0, rest: 0, dist: 0 });
  }
}

const GENIN_OBJECTIVES: Record<GeninStage, string> = {
  encontro: 'Encontre seu sensei no Campo de Treino',
  sinos: 'Fale com seu sensei para começar o teste dos sinos',
  'suprimentos-ordem': 'Missão disponível · Suprimentos do campo',
  suprimentos: 'Missão D · Confira os suprimentos com a equipe no Campo de Treino',
  entrega: 'Missão D · Entregue os suprimentos ao sensei ou na Torre do Hokage',
  'tora-ordem': 'Missão disponível · Captura de Tora',
  busca: 'Missão D · Examine os rastros de Tora no Campo de Treino',
  retorno: 'Missão D · Entregue Tora ao sensei ou na Torre do Hokage',
  'selo-ordem': 'Missão disponível · O lacre trocado',
  'selo-pistas': 'Missão D · Examine as pistas na Rua da Academia',
  'patrulha-ordem': 'Missão disponível · A ronda das lanternas',
  'patrulha-rota': 'Missão D · Confira os pontos de ronda no Campo de Treino',
  'patrulha-relato': 'Missão D · Relate a ronda ao sensei ou na Torre do Hokage',
  ondas: 'Fale com Tazuna na Rua da Academia',
  concluida: 'Vida Genin concluída · Continue treinando e explorando Konoha',
};

const TAZUNA_SPOT = { x: 649, y: 212 };
const TAZUNA: Actor = {
  role: 'player', spriteId: 'tazuna', look: { skin: 'Bronzeada', hair: 'Prateado', cut: 'Curto', coat: 'Azul-claro',
    outfit: 'Túnica cruzada', scarf: 'Lenço curto', trim: 'Preto', accessory: 'Óculos redondos', accessoryTone: 'Bronze' },
};

function toraSpot(campaign: Campaign) {
  const { x, y } = toraRoute(campaign).shelter;
  return { id: 'tora', x, y, r: 22, label: 'Tora' };
}
function chapterSpots(camp: Campaign, chapter: Chapter) {
  const chapterSpot = { id: `classico-${chapter.id}`, label: chapter.title, x: chapter.x, y: chapter.y, r: 24 };
  if (chapter.id === 'invasao') return invasionSpots(camp, chapterSpot);
  if (chapter.id === 'akatsuki') return akatsukiSpots(camp, { ...chapterSpot, id: 'akatsuki-kisame', label: 'Kisame na praça' });
  if (chapter.id === 'som') return rescueSpots(camp);
  if (chapter.id === 'vale') return valleySpots(camp, { ...chapterSpot, label: 'Sasuke na laje do outro lado' });
  if (chapter.id === 'gaara') {
    const guards = pendingSunaGuards(camp);
    if (guards.length) return guards;
  }
  if (chapter.id === 'torre' && !camp.flags[FOREST_AMBUSH.id]) return [FOREST_AMBUSH];
  if (chapter.id === 'tsunade') {
    if (!sunaLeadReady(camp)) return [sunaLead(camp)];
    const next = nextTsunadeContact(camp);
    if (next) return [next];
  }
  const waves = pendingWaveStops(camp, chapter.id);
  if (waves.length) return waves;
  const forest = forestExamSpots(camp, chapter.id);
  if (chapter.id === 'ceu' && forest) return forest;
  return [chapterSpot, ...(forest ?? [])];
}

function primaryMissionSpots(area = c?.map) {
  if (!c) return [];
  if (area === 'bosque') return woodsSearchSpots(c);
  if (assignmentPaused(c)) return [];
  if (area === 'rua' && valleyReportPending(c)) return [VALE_REPORT];
  const chapter = classicChapter(c);
  if (chapter && chapter.area === area) return chapterSpots(c, chapter);
  if (area === 'estrada') {
    const stage = wavesStage(c);
    return stage === 'estrada' ? [ROAD_TRACKS] : stage === 'acampamento' ? [ROAD_CAMP] : [];
  }
  const stage = geninStage(c);
  if (area === 'rua' && stage === 'selo-pistas') return [...SEAL_CLUES];
  if (area !== 'campo') return [];
  if (stage === 'patrulha-rota') {
    const post = nextPatrolPost(c);
    return post ? [post] : [];
  }
  switch (stage) {
    case 'suprimentos': return pendingSupplies(c).map((spot) => ({ ...spot, r: 18 }));
    case 'busca': return c.flags['tora-rastro'] ? [toraSpot(c)] : TORA_TRAILS.map(({ id, x, y, r, label }) => ({ id, x, y, r, label }));
    default: return [];
  }
}

function missionSpots(area = c?.map) {
  if (!c || !area) return [];
  const localPatrol = area === 'bosque' ? hyugaPatrolSpots(c) : [];
  return [...primaryMissionSpots(area), ...uchihaClueSpots(c, area), ...localPatrol,
    ...uzumakiArchiveSpots(c, area), ...naraCrossingSpots(c, area), ...yamanakaSignalSpots(c, area), ...aburameScoutSpots(c, area),
    ...inuzukaPatrolSpots(c, area), ...senjuDeliverySpots(c, area), ...sarutobiSignalSpots(c, area),
    ...hozukiCisternSpots(c, area), ...kaguyaRescueSpots(c, area), ...kuramaEchoSpots(c, area), ...fumaFieldSpots(c, area),
    ...chinoikeExpeditionSpots(c, area), ...yukiSurveySpots(c, area), ...akimichiTrailSpots(c, area)];
}
function serviceSpots(area = c?.map) {
  if (!c || !area) return [];
  if (area === UCHIHA_COURT_MAP) return uchihaLanternTrial(c) ? [...UCHIHA_LANTERNS] : [];
  if (area === ABURAME_GARDEN_MAP) {
    const trial = aburameGardenTrial(c);
    if (trial?.step === 'escolha') return Object.values(ABURAME_GARDEN_LANES);
    return trial && trial.step !== 'relato' ? [trial.target] : [];
  }
  if (area === INUZUKA_YARD_MAP) return inuzukaScentActive(c) ? [...INUZUKA_SCENT_STATIONS] : [];
  if (area === AKIMICHI_PATIO_MAP) {
    const cargo = akimichiCargo(c);
    return cargo && cargo.step !== 'volta' ? [cargo.target] : [];
  }
  if (area === 'dojo-hyuga') return hyugaResidenceSpots(c);
  if (area === 'bosque') return [
    ...(herbMission(c) === 'coleta' && !woodsPatrolClosed(c) ? pendingHerbs(c) : []),
    ...(cisternEntranceAvailable(c) ? [CISTERN_MOUTH] : []),
    ...(naraGroundsOpen(c) ? [NARA_WARDEN, ...naraGroundsSpots(c)] : []),
  ];
  const flowers = flowerShopSpots(c, area);
  if (area !== 'rua') return flowers;
  const clinic = reliefPost(c);
  return clinic && clinic.state !== 'reservado' ? [...flowers, RELIEF_POST] : flowers;
}

function worldSpots() {
  const spots = [...map().spots, ...missionSpots(), ...serviceSpots()];
  if (c) {
    if (woodsMentorPresent(c)) spots.push(WOODS_MENTOR);
    spots.push(...woodsSupplySpots(c));
  }
  return spots;
}

async function offerMission(camp: Campaign, offer: MissionOffer, who: { name: string; actor: Actor }) {
  const { name, briefing } = MISSION_OFFERS[offer];
  const decision = await say(who, [`Missão Rank D · ${name}`, ...briefing], [
    { id: 'aceitar', label: 'Aceitar agora' },
    { id: 'depois', label: 'Treinar primeiro' },
  ]);
  if (decision === 'depois') {
    deferMission(camp, offer);
    return;
  }
  if (decision !== 'aceitar') return;
  const ally = offer === 'selo-ordem' ? await chooseSupport(camp, 'Quem vai ajudar a cruzar as pistas da encomenda?', 'Investigar por conta própria') : '';
  acceptMission(camp, offer, ally);
}

async function offerBridgeShipment(camp: Campaign, who: { name: string; actor: Actor }) {
  const shipment = bridgeShipment(camp);
  const current = localMissionState(camp, shipment);
  if (canAdvanceLocalMission(camp, shipment, undefined)) {
    const choice = await say(who, [
      'A ponte já está em uso, e quero garantir que a próxima carga chegue inteira.',
      shipment.briefing,
    ], [{ id: 'ajudar', label: 'Ajudar com a remessa da ponte' }, { id: 'depois', label: 'Deixar para outra hora' }]);
    if (choice === 'ajudar' && advanceLocalMission(camp, shipment, undefined)) save();
    return true;
  }
  if (canAdvanceLocalMission(camp, shipment, 'entrega')) {
    const choice = await say(who, ['Está com o recibo? Com ele posso marcar a partida da carroça.'], [
      { id: 'entregar', label: 'Entregar o recibo da remessa' }, { id: 'depois', label: 'Voltar depois' },
    ]);
    if (choice === 'entregar' && advanceLocalMission(camp, shipment, 'entrega')) {
      save();
      const items = Object.entries(shipment.reward.items).map(([id, quantity]) => `${quantity} × ${ITEMS[id].name}`).join(' e ');
      await say(who, [`Obrigado. Receba ${shipment.reward.ryo} ryō e ${items}. Vou avisar os trabalhadores antes de partir.`]);
    }
    return true;
  }
  if (current && current !== 'concluida' && shipment.eligible(camp) && !localMissionsSuspended(camp)) {
    const step = shipment.steps.find(step => step.id === current);
    if (step) await say(who, [step.label]);
    return true;
  }
  return false;
}

async function talkToTazuna(who: { name: string; actor: Actor }) {
  const camp = c;
  if (!camp) return;
  const trip = wavesStage(camp);
  if (trip) {
    const chapter = classicChapter(camp);
    if (trip === 'pausa' && chapter?.id !== 'barco') {
      if (camp.map === 'rua' && await offerBridgeShipment(camp, who)) return;
      await say(who, [chapter?.area === 'ondas'
        ? 'A travessia já ficou para trás. Se quiserem voltar à ponte, falem com Iruka. Ele sabe onde a equipe parou.'
        : 'A ponte ficou em pé. Os trabalhadores já voltaram à obra e mandaram agradecer por terem chegado juntos à margem.']);
      return;
    }
    if (camp.map === 'estrada') {
      await say(who, [trip === 'pausa' ? 'O barco está amarrado perto do acampamento. Podemos atravessar quando a equipe estiver pronta.'
        : 'Costumo cruzar o riacho com a carroça. Olhem como as rodas marcaram a saída da estrada.']);
      return;
    }
    const choice = await say(who, [
      trip === 'partida' && camp.flags['ondas-postura'] === 'investigar'
        ? 'Você pediu detalhes da rota. Vamos cruzar um riacho por uma ponte de madeira e parar antes da margem. Fiquem atentos a desvios recentes.'
        : 'Posso levar vocês até a trilha do riacho. A primeira parada fica depois da ponte de madeira.',
    ], [{ id: 'partir', label: trip === 'partida' ? 'Partir com a equipe' : 'Voltar à estrada' },
      { id: 'depois', label: 'Ficar em Konoha por enquanto' }]);
    if (choice !== 'partir') return;
    departForWaves(camp);
    enterMap('estrada', ROAD_ENTRY.x, ROAD_ENTRY.y, 'right', false);
    save();
    return;
  }
  if (geninStage(camp) !== 'ondas') return;
  const decision = await say(who, [
    'Sou Tazuna. Estou construindo uma ponte no País das Ondas e preciso de escolta até lá.',
    'Quando falta barco, falta comida. A ponte vai deixar minha vila comprar mantimentos sem depender de quem controla a travessia.',
    'No papel é uma missão de rank C. Se quiserem conferir o percurso, esta é a hora.',
  ], [
    { id: 'investigar', label: 'Pedir detalhes sobre o risco' },
    { id: 'aceitar', label: 'Aceitar a escolta' },
    { id: 'depois', label: 'Conversar mais tarde' },
  ]);
  if ((decision === 'investigar' || decision === 'aceitar') && finishGenin(camp, decision)) {
    placeNpcs();
    save();
    await say(who, [decision === 'investigar' ? 'Tudo bem. Conto mais sobre o caminho antes da partida.' : 'Tenho muita coisa para terminar na ponte. Conto com sua equipe.',
      'Vida Genin concluída. Volte a falar comigo quando sua equipe estiver pronta para sair.']);
  }
}

async function talkToSensei(who: { name: string; actor: Actor }) {
  const active = c;
  if (!active) return;
  if (assignmentPaused(active)) {
    await say(who, ['Guardei o progresso da equipe. Use Retomar missão no Diário quando quiser voltar ao trabalho.']);
    return;
  }
  const offer = pendingMission(active);
  if (offer) {
    await offerMission(active, offer, who);
    placeNpcs();
    return;
  }
  const team = teamMembers(active);
  switch (geninStage(active)) {
    case 'encontro': {
      const group = [active.profile.name, ...team.map((id) => CHARACTERS[id].name)].join(', ');
      await say(who, [`Eu sou ${who.name}, seu sensei. Nossa equipe: ${group}.`,
        MENTOR_LESSON[senseiId(active)],
        'Pegue estas luvas. Você pode equipá-las em Itens. Antes da primeira missão, quero ver vocês trabalhando juntos.']);
      beginGenin(active);
      break;
    }
    case 'sinos': {
      const ready = await say(who, ['Há dois sinos. Escolha um apoio e faça pelo menos duas aproximações limpas.'],
        [{ id: 'pronto', label: 'Começar o teste' }, { id: 'depois', label: 'Preparar primeiro' }]);
      if (ready !== 'pronto') return;
      const ally = await chooseSupport(active, 'Quem vai abrir espaço para você?', 'Fazer a aproximação sozinho', 'sinos');
      const help = SUPPORT[ally];
      if (help) await say({ name: CHARACTERS[ally].name, actor: actorFor(ally) }, [
        help.tactic === 'bloqueio' ? 'Vou fechar a lateral. Você vai ter mais tempo para passar.' :
          help.tactic === 'rastreio' ? 'Vou observar o centro da guarda e marcar a abertura para você.' :
            'Na hora em que o sensei olhar para mim, vá pelos fundos.',
      ]);
      const score = await runMini(new StrikeGame(5, 'Teste dos sinos', 'Avance quando o marcador entrar na faixa.', 'bell', help?.tactic, supportAffinity(active, ally)));
      const choice = await say(who, ['A distração funcionou. Um dos colegas está cercado, e os sinos estão ao seu alcance.'],
        [{ id: 'ajudar', label: 'Recuar e ajudar a equipe' }, { id: 'sozinho', label: 'Tentar pegar os sinos sozinho' }]);
      if (!resolveBells(active, score, choice === 'ajudar')) {
        await say(who, [choice !== 'ajudar' ? 'Volte para a formação. O teste termina quando a equipe trabalha junta.' :
          'Vocês voltaram juntos, mas ainda abriram a guarda. Esperem a marca dourada e tentem de novo.']);
        return;
      }
      await say(who, [score >= 0.6 ? 'Vocês entraram no tempo certo e voltaram juntos. Passaram.' : 'A entrada foi apertada. Vocês se reorganizaram a tempo e estão aprovados.',
        'Temos um primeiro trabalho de rank D. Treinem ou descansem. Quando estiverem prontos, falem comigo para conhecer a missão.']);
      break;
    }
    case 'entrega':
      if (turnInSupplies(active)) {
        save();
        await say(who, [`Suprimentos conferidos. Aqui estão os ${MISSION_OFFERS['suprimentos-ordem'].reward} ryō da missão.`,
          'Há outro trabalho reservado. Voltem quando quiserem receber a próxima missão.']);
      }
      break;
    case 'retorno':
      if (turnInTora(active)) {
        save();
        await say(who, [`Tora voltou para casa. A cliente deixou ${MISSION_OFFERS['tora-ordem'].reward} ryō pela missão.`,
          'Uma encomenda ficou sem destino. Fale comigo de novo quando quiser examinar o caso.']);
      }
      break;
    case 'selo-pistas': {
      const count = sealClueCount(active);
      if (count < SEAL_CLUES.length) {
        await say(who, [`Você conferiu ${count} de ${SEAL_CLUES.length} pistas. Compare o livro, a cera e o recibo antes de indicar um destino.`]);
        return;
      }
      const destination = await say(who, ['Temos o livro, o fragmento e o recibo. Para onde vai a encomenda?'],
        [...SEAL_DESTINATIONS, { id: 'reler', label: 'Reler as pistas' }]);
      if (destination === 'reler') {
        await say(null, [...sealCase(active).clues]);
        return;
      }
      if (solveSealCase(active, destination)) {
        save();
        const name = SEAL_DESTINATIONS.find(({ id }) => id === destination)?.label;
        await say(who, [`A encomenda chegou a ${name}. Vocês ganharam ${MISSION_OFFERS['selo-ordem'].reward} ryō. Um dos postos do campo também pediu nossa ajuda.`]);
      } else {
        await say(who, ['Esse destino não combina com o recibo. Confira a descrição da carga e a marca na cera.']);
        const ally = String(active.flags['selo-apoio'] ?? '');
        const tactic = SUPPORT[ally]?.tactic;
        if (tactic && teamMembers(active).includes(ally)) {
          const evidence = { rastreio: 1, bloqueio: 0, distracao: 2 };
          await say({ name: CHARACTERS[ally].name, actor: actorFor(ally) }, [
            'Preste atenção nesta pista antes de escolher de novo.', sealCase(active).clues[evidence[tactic]],
          ]);
        }
      }
      break;
    }
    case 'patrulha-relato':
      if (reportPatrol(active)) {
        save();
        await say(who, [`Os postos estão confirmados e Maki assinou o relatório. A ronda rendeu ${MISSION_OFFERS['patrulha-ordem'].reward} ryō.`,
          active.flags['ondas-postura'] ? 'Seu relatório foi anexado ao registro da escolta de Tazuna.' :
            'Chegou um pedido de escolta. Quando quiser, fale com Tazuna aqui na rua.']);
      }
      break;
    case 'ondas':
      await say(who, ['Tazuna está ao meu lado. Fale com ele quando quiser saber sobre a escolta.']);
      return;
    default: await say(who, talk(active, senseiId(active))); return;
  }
  placeNpcs();
}

async function chooseSupport(campaign: Campaign, prompt: string, solo = 'Fazer a aproximação sozinho', bonus?: 'sinos' | 'ronda', excluded = '') {
  const members = teamMembers(campaign).filter((id) => id !== excluded && SUPPORT[id] && campaign.npcs[id]?.alive);
  if (!members.length) return '';
  const names = { rastreio: 'Ler sinais', bloqueio: 'Fechar passagem', distracao: 'Distrair' };
  const choice = await say(null, [prompt], [
    ...members.map((id) => {
      const affinity = supportAffinity(campaign, id);
      const extra = !affinity ? '' : bonus === 'sinos' ? ` · Faixa +${affinity * 3} p.p.` : bonus === 'ronda' ? ` · Rival perde ${affinity * 5} RES` : '';
      return { id, label: `${CHARACTERS[id].name} · ${names[SUPPORT[id].tactic]}${extra}` };
    }),
    { id: 'sozinho', label: solo },
  ]);
  return members.includes(choice) ? choice : '';
}

async function examineTrail(id: string) {
  if (!c || assignmentPaused(c) || geninStage(c) !== 'busca' || c.flags['tora-rastro']) return;
  const route = toraRoute(c);
  if (route.id !== id) { await say(null, ['A marca foi deixada há tempo. Tora deve ter passado por outro caminho.']); return; }
  const ally = await chooseSupport(c, `Este rastro é fresco. Ele segue para ${route.shelter.name}. Quem vai ajudar na aproximação?`);
  if (ally) {
    const support = SUPPORT[ally];
    await say({ name: CHARACTERS[ally].name, actor: actorFor(ally) }, [support.trail, support.plan]);
  } else await say(null, ['Você guarda a pista e segue para o esconderijo.']);
  if (setToraPlan(c, ally)) toast('Rastro confirmado. Siga até o esconderijo.');
}

async function catchTora() {
  if (!c) return;
  const tactic = toraTactic(c);
  const score = await runMini(new ToraGame(tactic ?? 'sozinho'));
  if (score < 1) { await say(null, ['Tora deu um salto e voltou para o esconderijo. Espere a poeira baixar e tente de novo.']); return; }
  if (rescueTora(c)) {
    save();
    await say(null, ['Você conseguiu pegar Tora. Encontre seu sensei na Rua da Academia.']);
  }
}

async function patrolDuel(who: { name: string; actor: Actor }) {
  if (!c || assignmentPaused(c) || geninStage(c) !== 'patrulha-rota' || nextPatrolPost(c)) return;
  const decision = await say(who, ['Sou Maki, da guarda. Poste aceso, marca conferida. Agora mostrem como a equipe reage quando alguém fecha a passagem.',
    'Nesta missão, as kunai e os shuriken que você usar saem do estoque.'],
    [{ id: 'pronto', label: 'Começar o duelo da ronda' }, { id: 'depois', label: 'Preparar a equipe' }]);
  if (decision !== 'pronto') return;
  const ally = await chooseSupport(c, 'Quem vai preparar a entrada no duelo?', 'Começar sem apoio', 'ronda');
  const tactic = SUPPORT[ally]?.tactic;
  if (ally) await say({ name: CHARACTERS[ally].name, actor: actorFor(ally) }, [
    tactic === 'rastreio' ? 'Vi onde ela está. Você pode começar a longa distância.' :
      tactic === 'bloqueio' ? 'Eu fecho a lateral. Você começa perto dela.' :
        'Deixa comigo. Quando você entrar, ela já vai ter gasto fôlego seguindo a distração.',
  ]);
  const won = await runBattle('maki', 'Ronda das lanternas', { kind: 'missao', tactic, affinity: supportAffinity(c, ally) });
  if (settlePatrolDuel(c, won === true)) {
    if (ally) bond(c, ally, { confianca: 4 }, 'Preparou comigo a entrada no duelo da ronda.');
    placeNpcs();
    save();
    await say(who, ['Perceberam a abertura e mantiveram a passagem segura. Levem meu relatório ao sensei.']);
  } else {
    restoreAll(c);
    save();
    await say(who, ['Pausa para água. A ronda continua aqui. Quando estiver pronto, tente de novo, com outra abertura se quiser.']);
  }
}

function drawMissionSpot(spot: ReturnType<typeof missionSpots>[number]) {
  const { x, y, id } = spot;
  if (id === 'tora') drawTora(g, x, y, 1, 1, calm.matches ? 0 : Math.floor(clock * 3) % 2);
  else if (id.startsWith('rastro-')) drawTrack(g, x, y, id);
  else if (id.startsWith('selo-') || id.startsWith('patrulha-')) drawAssignmentProp(g, id, x, y, calm.matches ? 0 : clock);
  else if (id === HYUGA_WARD.id) {
    ovalpx(g, x, y, 9, 3, '#465242');
    px(g, x - 8, y - 6, 16, 6, '#797c62');
    px(g, x - 6, y - 8, 12, 3, '#a5a88a');
    px(g, x - 3, y - 9, 7, 6, '#e4d2a1');
    px(g, x - 2, y - 8, 5, 1, '#6d9b9a');
    px(g, x - 1, y - 6, 3, 1, '#75adb0');
  } else if (id.startsWith('hyuga-')) {
    ovalpx(g, x, y, 6, 2, '#535341');
    px(g, x - 2, y - 18, 4, 18, '#624733');
    px(g, x - 7, y - 17, 14, 9, '#483e35');
    px(g, x - 5, y - 16, 10, 5, '#d6ac67');
    px(g, x - 3, y - 16, 6, 3, '#f3dca0');
    px(g, x - 3, y - 6, 7, 2, '#b4cfc6');
  } else if (id.startsWith('aburame-')) {
    ovalpx(g, x, y, 11, 3, '#464b36');
    if (id === ABURAME_RETURN.id) {
      px(g, x - 8, y - 8, 16, 8, '#5d6453');
      px(g, x - 6, y - 10, 12, 6, '#8f9872');
      px(g, x - 4, y - 9, 4, 2, '#c3c294');
      for (let i = 0; i < 5; i++) {
        const angle = i * Math.PI * .4 + (calm.matches ? 0 : clock * 2.7);
        const tx = x + Math.cos(angle) * (6 + i * 2), ty = y - 13 + Math.sin(angle) * 5;
        px(g, tx, ty, 2, 2, '#354237');
        px(g, tx + 1, ty - 1, 1, 1, '#bed0a0');
      }
    } else {
      const verification = id.startsWith('aburame-verificar-');
      px(g, x - 2, y - 13, 4, 13, '#5f4b37');
      px(g, x - 7, y - 14, 14, 7, '#51483a');
      px(g, x - 6, y - 13, 12, 4, verification ? '#b69d68' : '#899a67');
      px(g, x - 3, y - 12, 5, 2, '#e0d5a7');
    }
  } else if (id.startsWith('yuki-')) {
    if (id === YUKI_BANK.id) {
      ovalpx(g, x, y, 9, 3, '#514a39');
      px(g, x - 7, y - 8, 14, 8, '#67716b');
      px(g, x - 5, y - 9, 11, 3, '#a5ab90');
      px(g, x - 2, y - 7, 5, 3, '#3d5556');
      if (c && yukiSurveyStage(c) === 'reforco') px(g, x - 3, y - 5, 6, 2, '#a6d3d6');
    } else if (id === YUKI_ROPE.id) {
      ovalpx(g, x, y, 8, 3, '#4c4a38');
      ovalpx(g, x, y - 4, 7, 4, '#967044');
      ovalpx(g, x, y - 5, 5, 3, '#d0a46c');
      ovalpx(g, x, y - 5, 2, 1, '#6e5437');
      px(g, x + 3, y - 2, 7, 1, '#dab17c');
    } else {
      px(g, x - 3, y - 19, 7, 19, '#634d37');
      px(g, x - 2, y - 18, 5, 16, '#d0b58a');
      for (let line = 0; line < 4; line++) px(g, x - 2, y - 17 + line * 4, line % 2 ? 2 : 4, 1, '#806242');
      px(g, x - 3, y - 10, 7, 2, '#a75746');
    }
  } else if (id === CHINOIKE_LEDGER.id) {
    ovalpx(g, x, y, 13, 3, '#664832');
    px(g, x - 12, y - 4, 3, 4, '#5e402b');
    px(g, x + 9, y - 4, 3, 4, '#5e402b');
    px(g, x - 13, y - 7, 26, 4, '#94623e');
    px(g, x - 9, y - 12, 18, 7, '#905146');
    px(g, x - 7, y - 13, 14, 7, '#e1c895');
    px(g, x, y - 13, 1, 7, '#b69567');
    px(g, x - 5, y - 11, 4, 1, '#af955e');
    px(g, x + 2, y - 10, 4, 1, '#af955e');
  } else if (id.startsWith('chinoike-chapa-')) {
    const seal = CHINOIKE_SEALS.find(candidate => candidate.id === id);
    const weakened = seal && c && chinoikeSealState(c, seal) === 'enfraquecido';
    ovalpx(g, x, y, 11, 3, '#4b4433');
    px(g, x - 1, y - 18, 3, 18, '#594b3a');
    px(g, x - 8, y - 17, 16, 12, '#503f35');
    px(g, x - 7, y - 16, 14, 10, '#ad815e');
    px(g, x - 5, y - 15, 10, 1, '#dfad78');
    for (let i = 0; i < (seal?.grooves ?? 0); i++) px(g, x - 3 + i * 4, y - 13, 2, 6, '#685240');
    px(g, x - 7, y - 7, weakened ? 6 : 14, 2, weakened ? '#a75d4d' : '#d8825d');
    if (!weakened && !calm.matches) {
      const shift = Math.floor(clock * 5) % 6;
      px(g, x - 6 + shift, y - 19, 3, 1, '#e4b27e');
    }
  } else if (id.startsWith('fuma-')) {
    if (id.startsWith('fuma-shuriken-')) {
      ovalpx(g, x, y, 8, 2, '#4c4d3c');
      px(g, x - 1, y - 7, 3, 9, '#4e535b');
      px(g, x - 4, y - 4, 9, 3, '#4e535b');
      px(g, x, y - 6, 1, 7, '#ced2c0');
      px(g, x - 3, y - 3, 7, 1, '#ced2c0');
    } else {
      ovalpx(g, x, y, 10, 3, '#403b2c');
      px(g, x - 2, y - 19, 4, 19, '#765238');
      px(g, x + 1, y - 19, 1, 16, '#aa8456');
      ovalpx(g, x, y - 20, 10, 8, '#534733');
      ovalpx(g, x, y - 20, 8, 6, '#c29b64');
      ovalpx(g, x, y - 20, 5, 4, '#5a6148');
      px(g, x - 5, y - 23, 8, 1, '#e1c188');
    }
  } else if (id.startsWith('kaguya-')) {
    ovalpx(g, x, y, id === KAGUYA_BRACE.id ? 16 : 8, 3, '#4b4234');
    if (id === KAGUYA_BRACE.id) {
      px(g, x - 14, y - 12, 27, 9, '#3b3e38');
      px(g, x - 12, y - 11, 22, 6, '#667a69');
      px(g, x - 11, y - 10, 19, 2, '#aab098');
      px(g, x - 16, y - 13, 32, 2, '#9b7450');
      px(g, x - 16, y - 5, 32, 2, '#bc9667');
      px(g, x - 9, y - 13, 2, 10, '#d3c297');
      px(g, x + 8, y - 13, 2, 10, '#d3c297');
      px(g, x + 11, y - 15, 4, 15, '#665042');
      px(g, x + 12, y - 14, 2, 6, '#a98762');
    } else if (id === KAGUYA_PARTS[0].id) {
      px(g, x - 7, y - 3, 14, 3, '#805538');
      px(g, x - 3, y - 6, 9, 4, '#bb895a');
      px(g, x + 1, y - 8, 5, 3, '#dcb080');
    } else {
      ovalpx(g, x, y - 5, 7, 4, '#986b45');
      ovalpx(g, x, y - 6, 5, 3, '#d4ab6b');
      ovalpx(g, x, y - 6, 2, 1, '#735439');
      px(g, x + 3, y - 3, 6, 1, '#e4c187');
    }
  } else if (id.startsWith('hozuki-')) {
    ovalpx(g, x, y, 11, 3, '#383e3c');
    px(g, x - 10, y - 9, 20, 8, '#596863');
    px(g, x - 8, y - 11, 16, 3, '#8c9281');
    px(g, x - 6, y - 8, 12, 4, '#303c3a');
    if (id === HOZUKI_GALLERY.id) {
      px(g, x - 5, y - 8, 11, 3, '#ad8252');
      px(g, x + 3, y - 9, 3, 5, '#b4584c');
      px(g, x - 4, y - 8, 5, 1, '#dac693');
    } else {
      const glint = calm.matches ? 0 : Math.floor(clock * 4) % 5;
      px(g, x - 4 + glint, y - 6, 3, 1, '#7aa7a5');
      px(g, x + 2, y - 7, 2, 1, '#a1c7bc');
    }
  } else if (id.startsWith('senju-')) {
    ovalpx(g, x, y, 12, 3, '#484136');
    if (id === SENJU_LOAD.id || id === SENJU_SHELTER.id) {
      if (id === SENJU_SHELTER.id) {
        px(g, x - 10, y - 6, 2, 6, '#584033');
        px(g, x + 8, y - 6, 2, 6, '#584033');
        px(g, x - 12, y - 8, 24, 3, '#a47951');
      }
      const top = id === SENJU_LOAD.id ? y - 11 : y - 18;
      px(g, x - 8, top + 2, 16, 9, '#77534b');
      px(g, x - 7, top, 14, 4, '#bb9780');
      px(g, x - 7, top + 3, 14, 6, '#a6755b');
      px(g, x - 4, top + 1, 2, 9, '#e0c8a5');
      px(g, x + 3, top + 1, 2, 9, '#e0c8a5');
      px(g, x - 2, top + 4, 5, 4, '#ede4c2');
      px(g, x, top + 5, 1, 2, '#a45144');
    } else {
      px(g, x - 2, y - 14, 4, 14, '#624b3a');
      px(g, x - 5, y - 13, 10, 4, '#c6bd9d');
      px(g, x + 1, y - 10, 5, 3, '#ae5e4c');
    }
  } else if (id.startsWith('inuzuka-')) {
    if (id.startsWith('inuzuka-faro-')) {
      for (const [dx, dy] of [[-6, -1], [-1, -4], [4, -7]]) {
        px(g, x + dx, y + dy, 4, 2, '#604636');
        px(g, x + dx + 1, y + dy + 2, 3, 1, '#b0875e');
      }
    } else {
      ovalpx(g, x, y, 9, 3, '#454134');
      px(g, x - 8, y - 7, 15, 6, '#4f5145');
      px(g, x - 6, y - 9, 10, 3, '#939278');
      px(g, x - 2, y - 5, 9, 2, '#6d7960');
      px(g, x + 4, y - 11, 2, 8, '#b69058');
    }
  } else if (id.startsWith('yamanaka-')) {
    ovalpx(g, x, y, 10, 3, '#454a48');
    if (id === YAMANAKA_RETURN_POSTS[1].id) {
      px(g, x - 9, y - 12, 18, 12, '#5e473e');
      px(g, x - 8, y - 12, 16, 4, '#a48663');
      px(g, x - 6, y - 13, 12, 4, '#dccaac');
      px(g, x, y - 13, 1, 4, '#92768a');
    } else {
      px(g, x - 4, y - 15, 8, 15, '#5b5b63');
      px(g, x - 4, y - 15, 3, 13, '#8e8292');
      px(g, x - 7, y - 16, 14, 3, '#a49aad');
      px(g, x - 2, y - 11, 4, 5, '#b8a6c3');
      px(g, x - 1, y - 10, 2, 2, '#f0dbc9');
    }
  } else if (id.startsWith('nara-')) {
    ovalpx(g, x, y, 7, 2, '#454135');
    px(g, x - 2, y - 16, 4, 16, '#655040');
    px(g, x - 7, y - 17, 14, 8, '#544231');
    px(g, x - 6, y - 16, 12, 5, '#b78e58');
    if (id === NARA_LOOKOUT.id) {
      px(g, x - 3, y - 15, 6, 1, '#ead6a6');
      px(g, x - 3, y - 13, 4, 1, '#ead6a6');
    } else {
      px(g, x - 5, y - 15, 10, 2, '#87adb9');
      px(g, x + (id === NARA_POSTS[0].id ? 2 : -4), y - 14, 2, 2, '#87adb9');
    }
  } else if (id === UZUMAKI_MARK.id) {
    ovalpx(g, x, y, 9, 3, '#423e31');
    px(g, x - 7, y - 13, 14, 13, '#605e55');
    px(g, x - 6, y - 14, 11, 3, '#909078');
    px(g, x - 5, y - 11, 10, 9, '#aaa088');
    px(g, x - 4, y - 9, 7, 1, '#715651');
    px(g, x + 2, y - 8, 1, 4, '#715651');
    px(g, x - 2, y - 5, 4, 1, '#715651');
    px(g, x - 2, y - 7, 1, 2, '#715651');
  } else if (id === UZUMAKI_VEIL.id) {
    ovalpx(g, x, y, 12, 4, '#384e47');
    px(g, x - 9, y - 9, 18, 9, '#53675d');
    px(g, x - 6, y - 12, 11, 4, '#758574');
    const glow = !calm.matches && Math.floor(clock * 4) % 2 ? '#a9d5c8' : '#77a69b';
    px(g, x - 8, y - 8, 6, 1, glow);
    px(g, x + 2, y - 8, 6, 1, glow);
    px(g, x - 4, y - 5, 9, 1, glow);
  } else if (id === UZUMAKI_CHEST.id) {
    ovalpx(g, x, y, 13, 3, '#4a4434');
    px(g, x - 11, y - 11, 22, 11, '#553a2d');
    px(g, x - 10, y - 8, 20, 7, '#9a6441');
    px(g, x - 10, y - 11, 20, 3, '#bc8b57');
    for (const offset of [-8, 6]) px(g, x + offset, y - 10, 2, 9, '#6e5840');
    px(g, x - 2, y - 7, 4, 4, '#e2bd76');
    px(g, x, y - 6, 1, 2, '#50372a');
  } else if (id.startsWith('uchiha-')) {
    ovalpx(g, x, y, 9, 2, '#514137');
    px(g, x - 9, y - 9, 18, 9, '#4e392f');
    px(g, x - 8, y - 9, 16, 6, '#956745');
    px(g, x - 7, y - 12, 14, 5, '#6d4c3c');
    px(g, x - 6, y - 11, 12, 3, '#c18a5a');
    px(g, x - 3, y - 11, 7, 2, '#e9cd9c');
    px(g, x - 1, y - 7, 3, 4, '#c5a36a');
  } else if (id.startsWith('chunin-rota-')) {
    px(g, x - 1, y - 17, 3, 17, '#594333');
    px(g, x - 7, y - 17, 15, 7, '#78563b');
    px(g, x - 5, y - 16, 10, 3, id.endsWith('norte') ? '#d6bc82' : '#8ec5cb');
  } else if (id === RELIEF_POST.id || id === 'invasao-abrigo' || id === 'invasao-baliza' || id === 'invasao-preparar') {
    const banner = id === RELIEF_POST.id || id === 'invasao-abrigo' ? '#73a490' : id === 'invasao-baliza' ? '#e1c083' : '#b8755f';
    px(g, x - 1, y - 22, 3, 22, '#594333');
    px(g, x + 2, y - 21, 11, 9, '#5f4b39');
    px(g, x + 2, y - 20, 10, 6, banner);
    px(g, x + 5, y - 17, 4, 1, '#f5deae');
  } else if (id === AKATSUKI_PASSAGE.id) {
    px(g, x - 1, y - 17, 3, 16, '#65563f');
    px(g, x - 3, y - 25, 7, 10, '#4d3e38');
    px(g, x - 2, y - 23, 5, 6, '#de9754');
    px(g, x - 1, y - 23, 3, 4, '#ffe4aa');
  } else if (id === 'resgate-rastro-norte' || id === 'resgate-rastro-sul') {
    drawTrack(g, x, y, id.endsWith('norte') ? 'rastro-norte' : 'rastro-sul');
    px(g, x - 11, y - 2, 4, 2, '#d4b9a0');
    px(g, x + 9, y - 7, 5, 2, '#d4b9a0');
  } else if (id === 'resgate-fio') {
    px(g, x - 11, y - 12, 3, 13, '#62553d');
    px(g, x + 10, y - 12, 3, 13, '#62553d');
    px(g, x - 8, y - 6, 18, 1, '#ead3a3');
    px(g, x - 2, y - 7, 4, 5, '#b3604c');
  } else if (id === 'resgate-norte' || id === 'resgate-sul') {
    drawAssignmentProp(g, id.endsWith('norte') ? 'patrulha-fita' : 'patrulha-luz', x, y, calm.matches ? 0 : clock);
  } else if (id === VALE_REST.id) {
    drawAssignmentProp(g, 'patrulha-luz', x, y, calm.matches ? 0 : clock);
  } else if (id.startsWith('invasao-grupo-') || Object.hasOwn(SUNA_ACTORS, id) || id.startsWith('akatsuki-') || id === 'classico-akatsuki') {
    return; // Os personagens da missão são desenhados com os demais atores.
  } else if (id.startsWith('resgate-') || id === RESCUE_EXIT.id || id.startsWith('vale-') || id === 'classico-vale') {
    return;
  } else if (id === 'classico-ceu' || id === 'classico-terra') {
    drawFieldExamScroll(g, x, y, id === 'classico-ceu' ? 'ceu' : 'terra');
  } else if (id === 'classico-torre') {
    drawFieldExamScroll(g, x - 4, y - 6, 'ceu');
    drawFieldExamScroll(g, x + 4, y, 'terra');
  } else if (id.startsWith('chunin-reserva-')) {
    drawFieldExamScroll(g, x, y, 'reserva');
  } else if (id === ROAD_TRACKS.id || id === ROAD_CAMP.id || id === 'classico-barco'
      || id === 'ondas-caixote' || id === 'ondas-amarra' || Object.hasOwn(WAVES_ACTORS, id)
      || id === 'classico-preliminar' || id === 'classico-final') {
    return; // A arte do mapa e os atores já representam esses pontos.
  } else if (id.startsWith('ondas-') || id.startsWith('classico-')) {
    px(g, x - 6, y - 8, 12, 6, '#68462e');
    px(g, x - 4, y - 7, 8, 4, '#efcc85');
    px(g, x - 1, y - 8, 2, 6, '#ad653a');
  } else drawSupply(g, x, y, id);
}

// ——— Mapas e câmera ———
const cv = $<HTMLCanvasElement>('stage');
const g = cv.getContext('2d', { alpha: false })!;
function map() { return maps[c!.map]; }
let shownMap: MapId | null = null;

function enterMap(id: MapId, x: number, y: number, dir: Dir, fade = true) {
  const go = () => {
    if (!c) return;
    if (c.map !== id) {
      if (c.map === AKIMICHI_PATIO_MAP && stopAkimichiCargo(c)) toast('Fardo guardado · Circuito interrompido');
      if (c.map === INUZUKA_YARD_MAP && stopInuzukaScent(c)) toast('Amostras guardadas · Treino interrompido');
      if (c.map === ABURAME_GARDEN_MAP && stopAburameGardenTrial(c)) toast('Insetos recolhidos · Treino interrompido');
      if (c.map === SEAL_ROOM_MAP && stopSealRoomTrial(c)) toast('Molde guardado · Treino interrompido');
      if (c.map === UCHIHA_COURT_MAP && stopUchihaLanternTrial(c)) toast('Lanternas apagadas · Ronda interrompida');
      if (c.map === 'bosque' || c.map === KAGUYA_DRILL_MAP) kaguyaBraceAt = -5;
      if (c.map === YUKI_ROOM_MAP && stopYukiRoom(c)) toast('Passarela recolhida · Prática interrompida');
      if (c.map === CHINOIKE_ROOM_MAP && stopChinoikeRoom(c)) toast('Molde guardado · Prática interrompida');
      if (c.map === KURAMA_ROOM_MAP && stopKuramaRoom(c)) toast('Caderno guardado · Escuta interrompida');
      if (c.map === KAGUYA_DRILL_MAP && stopKaguyaDrill(c)) toast('Maca guardada · Exercício interrompido');
      if (c.map === 'cisterna') {
        cisternHydrationAt = -5;
        if (stopCisternFlow(c)) toast('Ficha guardada · Exercício interrompido');
      }
      if (c.map === FUMA_POST_MAP && stopFumaPost(c)) toast('Equipamento devolvido · Circuito interrompido');
      if (c.map === SARUTOBI_POST_MAP && stopSarutobiPostTrial(c)) toast('Turno interrompido · Código devolvido ao livro');
      if ((c.map === SENJU_ANNEX_MAP || c.map === 'hospital') && id !== SENJU_ANNEX_MAP && id !== 'hospital'
        && stopSenjuAnnexTrial(c)) toast('Suprimentos guardados · Reposição interrompida');
      dirty = true;
    }
    c.map = id; c.x = x; c.y = y; c.dir = dir;
    if (id === INUZUKA_YARD_MAP && visitInuzukaYard(c)) dirty = true;
    if (id === ABURAME_GARDEN_MAP && visitAburameGarden(c)) dirty = true;
    if (id === SEAL_ROOM_MAP && visitSealRoom(c)) dirty = true;
    if (id === UCHIHA_COURT_MAP && visitUchihaCourtyard(c)) dirty = true;
    if (id === SENJU_ANNEX_MAP && visitSenjuAnnex(c)) dirty = true;
    if (id === SARUTOBI_POST_MAP && visitSarutobiPost(c)) dirty = true;
    if (id === 'vale') c.flags[VALLEY_MAP_FLAG] = true;
    escortTrail = [];
    if (id === 'campo' && c.period === 0 && academyMorning(c) === 'free' && retakeDay(c) !== null) startAfternoon(c);
    if (!c.seen.includes(id)) c.seen.push(id);
    const changed = shownMap !== id; shownMap = id;
    placeNpcs();
    size();
    camera = limits();
    refresh();
    if (changed) banner(maps[id]);
  };
  if (!fade) { go(); return; }
  busy = true;
  $('fade').classList.add('on');
  setTimeout(() => { go(); $('fade').classList.remove('on'); setTimeout(() => (busy = false), 200); }, 260);
}

function limits() {
  const m = map();
  const cx = Math.round(c!.x - cv.width / 2), cy = Math.round(c!.y - cv.height * 0.58);
  return {
    x: m.w <= cv.width ? Math.round((m.w - cv.width) / 2) : Math.max(0, Math.min(m.w - cv.width, cx)),
    y: m.h <= cv.height ? Math.round((m.h - cv.height) / 2) : Math.max(0, Math.min(m.h - cv.height, cy)),
  };
}

/** Tela cheia: escala inteira de pixels, a área lógica cresce até cobrir a janela. */

function size() {
  const W = innerWidth, H = innerHeight;
  const portraitMode = H > W;
  let s = portraitMode ? Math.max(2, Math.round(W / 210)) : Math.max(1, Math.round(Math.min(W / 440, H / 250)));
  if (c?.map === 'vale' && !portraitMode) s = Math.min(s, Math.max(1, Math.floor(H / map().h)));
  if (c?.map === 'bosque' && !portraitMode && s > 2) s--;
  if (zoomCloser) s += 1;

  const lw = Math.ceil(W / s), lh = Math.ceil(H / s);
  if (cv.width !== lw || cv.height !== lh) { cv.width = lw; cv.height = lh; }
  cv.style.width = lw * s + 'px'; cv.style.height = lh * s + 'px';
  g.imageSmoothingEnabled = false;
}
window.addEventListener('resize', () => { size(); if (c) camera = limits(); });

// ——— HUD ———
function refresh() {
  if (!c) return;
  const v = maxVitals(c.stats);
  const extra = c.map === 'campo' ? extraTrainingLeft(c) : 0;
  const actionCount = c.period === 1 ? ` · ${c.actions} ${c.actions === 1 ? 'ação' : 'ações'}` : extra ? ` · ${extra} ${extra === 1 ? 'treino extra' : 'treinos extras'}` : '';
  $('clock').textContent = `Dia ${c.day} · ${WEEKDAYS[(c.day - 1) % 7]} · ${PERIODS[c.period]}${actionCount}`;
  $('who').textContent = c.profile.name;
  $('rank').textContent = `${c.rank} · Nível ${level(c)}`;
  $('bars').replaceChildren(...([['PV', c.hp, v.hp, 'var(--hp)'], ['CH', c.chakra, v.chakra, 'var(--ch)'], ['RES', c.stamina, v.stamina, 'var(--st)']] as const).map(([a, b, mx, col]) => {
    const e = document.createElement('div'); e.className = 'bar';
    const label = document.createElement('span'); label.textContent = a;
    const track = document.createElement('i'); track.style.setProperty('--v', `${Math.max(0, Math.min(100, (b / mx) * 100))}%`); track.style.setProperty('--c', col);
    const num = document.createElement('em'); num.textContent = `${Math.round(b)}/${mx}`;
    e.append(label, track, num); return e;
  }));
  $('objective').textContent = objective(c);
  const face = $<HTMLCanvasElement>('hudFace').getContext('2d')!;
  face.imageSmoothingEnabled = false; face.clearRect(0, 0, 40, 40); face.drawImage(portrait(playerActor()), 0, 0);
}
function playerActor(): Actor { return { role: 'player', look: { ...c!.profile }, bandana: c!.rank !== 'Estudante da Academia' }; }
function banner(m: GameMap) {
  const b = $('banner');
  $('bannerRegion').textContent = m.region;
  $('bannerName').textContent = m.name;
  b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');
}

function todayLesson(cc: Campaign) { return LESSONS.find((l) => l.day === cc.day); }

function objective(cc: Campaign): string {
  if (cc.map === YUKI_ROOM_MAP) return `${YUKI_ROOM_TITLE} · ${yukiRoomTrial(cc)?.target.label ?? YUKI_ROOM_BOOK.label}`;
  if (cc.map === CHINOIKE_ROOM_MAP) return `${CHINOIKE_ROOM_TITLE} · ${chinoikeRoomTrial(cc)?.target.label ?? CHINOIKE_ROOM_BOOK.label}`;
  if (cc.map === KURAMA_ROOM_MAP) return `${KURAMA_ROOM_TITLE} · ${kuramaRoomTrial(cc)?.target.label ?? KURAMA_ROOM_BOOK.label}`;
  const brace = kaguyaDrill(cc);
  if (brace) return `${KAGUYA_DRILL_TITLE} · ${brace.target.label}`;
  if (cc.map === KAGUYA_DRILL_MAP) return 'Sala de Resgate · Consulte a bancada';
  const cargo = akimichiCargo(cc);
  if (cargo) return `${AKIMICHI_CARGO_TITLE} · ${cargo.target.label}`;
  const seal = sealRoomTrial(cc);
  if (seal) return `${SEAL_ROOM_MODES[seal.mode].title} · ${seal.target.label}`;
  const rounds = uchihaLanternTrial(cc);
  if (rounds) return `${UCHIHA_LANTERN_TITLE} · ${rounds.count === rounds.order.length
    ? 'Volte à mesa de vigília' : `${rounds.count}/${rounds.order.length} acesas`}`;
  const supply = senjuAnnexTrial(cc);
  if (supply) return `${SENJU_ANNEX_TITLE} · ${supply.step === 'entregar' ? 'Entregue o volume a Kaede'
    : supply.step === 'embalar' ? SENJU_ANNEX_PACK.label : 'Confira o pedido no Diário'}`;
  const watch = sarutobiPostTrial(cc);
  if (watch) return `${SARUTOBI_POST_TITLE} · ${watch.target.label}`;
  if (inuzukaScentActive(cc)) return inuzukaScentNotes(cc).length === INUZUKA_SCENT_STATIONS.length
    ? `${INUZUKA_SCENT_TITLE} · Compare as amostras na mesa`
    : `${INUZUKA_SCENT_TITLE} · Examine os dois pontos`;
  const garden = aburameGardenTrial(cc);
  if (garden) return `${ABURAME_GARDEN_TITLE} · ${garden.step === 'escolha' ? 'Escolha o anteparo' : garden.target.label}`;
  if (cc.map === 'cisterna') {
    const flow = cisternFlowTrial(cc);
    if (flow) return `${CISTERN_FLOW_TITLE} · ${flow.target.label}`;
    return cisternJournal(cc) ?? CISTERN_NAME;
  }
  if (cc.map === 'dojo-hyuga') return cc.period === 0 && hyugaDojoOpen(cc) && npcs.some(npc => npc.id === 'neji')
    ? 'Dojô Hyūga · Neji no tatami · Residência a leste'
    : 'Dojô Hyūga · Quadro de treinos ou varanda da residência a leste';
  if (cc.quest === 'matricula-ficha') return 'Pegue a ficha no quadro de avisos';
  if (cc.quest === 'matricula-entrega') return 'Entregue a ficha a Iruka';
  if (valleyReportPending(cc)) return 'Vale do Fim · Entregue o relato a Iruka na Rua da Academia';
  const stage = geninStage(cc);
  const chapter = classicChapter(cc);
  if (chapter) {
    if (cc.map !== chapter.area) return chapter.id === 'invasao'
      ? 'Invasão · Volte à Rua da Academia para continuar' : `${chapter.title} · Fale com Iruka na Academia para retomar`;
    const stops = pendingWaveStops(cc, chapter.id);
    if (stops.length) return chapter.id === 'haku' ? `Investigue o cais · ${2 - stops.length}/2 pistas` : `Evacue a ponte · ${2 - stops.length}/2 grupos em segurança`;
    const route = forestRoute(cc);
    if (chapter.id === 'ceu' && route) return `Céu · Cruze pela rota indicada no mapa: ${FOREST_ROUTES[route].label}`;
    if (chapter.id === 'terra' && cc.flags['chunin-floresta-reserva']) return 'Terra · Procure a equipe do Som e proponha a troca';
    if (chapter.id === 'gaara') {
      const pending = pendingSunaGuards(cc).length;
      if (pending) return `Fronteira · Consulte o posto oeste e a duna sul · ${SUNA_GUARDS.length - pending}/${SUNA_GUARDS.length}`;
    }
    if (chapter.id === 'tsunade' && !sunaLeadReady(cc)) return `Tsunade · ${sunaLead(cc).id === 'suna-carta' ? 'Encontre a mensageira da Areia' : 'Passe no posto de socorro'}`;
    if (chapter.id === 'tsunade' || chapter.id === 'torre') return chapterSpots(cc, chapter)[0].label;
    if (chapter.id === 'akatsuki') {
      const remaining = pendingAkatsukiClues(cc).length;
      if (remaining) return `Visitantes · Investigue o Ichiraku e a praça · ${AKATSUKI_CLUES.length - remaining}/${AKATSUKI_CLUES.length}`;
      const next = chapterSpots(cc, chapter)[0];
      return `Visitantes · ${next.label}`;
    }
    if (chapter.id === 'som') {
      if (cc.flags['resgate-equipe'] && !rescueRoute(cc)) return 'Resgate · Examine a passarela norte ou as pedras do vau';
      return `Resgate · ${rescueWins(cc)}/${SOUND_FOUR.length} · ${chapterSpots(cc, chapter)[0].label}`;
    }
    if (chapter.id === 'vale') return `Vale do Fim · ${chapterSpots(cc, chapter)[0].label}`;
    if (chapter.id === 'invasao') {
      const route = invasionRoute(cc);
      if (!route) return 'Invasão · Encontre a guarda no leste da praça';
      if (!cc.flags['invasao-passagem-pronta']) return `Invasão · Libere a passagem: ${INVASION_ROUTES[route].label}`;
      const count = evacuationCount(cc), group = escortGroup(cc);
      if (count === GROUP_IDS.length) return 'Evacuação concluída · Entregue o relatório à guarda';
      if (group) {
        const target = atEvacuationCheckpoint(cc, group) ? INVASION_SHELTER : INVASION_GROUPS[group].checkpoint[route];
        return `Escolta · ${target.label} · ${count}/${GROUP_IDS.length} grupos em segurança`;
      }
      return `Invasão · Encontre os moradores · ${count}/${GROUP_IDS.length} grupos em segurança`;
    }
    return chapter.objective;
  }
  if (cc.flags['classico-final']) return 'Clássico concluído · Explore e treine em Konoha';
  if (stage === 'concluida') {
    const trip = wavesStage(cc);
    if (cc.map !== 'estrada') return trip === 'pausa' ? 'País das Ondas · Acampamento montado' : 'País das Ondas · Fale com Tazuna quando quiser partir';
    if (trip === 'estrada') return 'Escolta · Examine as marcas de carroça junto ao riacho';
    if (trip === 'acampamento') return 'Escolta · Cruze a ponte e monte o acampamento';
    return 'Escolta · Acampamento montado antes da travessia';
  }
  if (assignmentPaused(cc)) return 'Treino livre · Retome a missão no Diário quando quiser';
  if (missionDeferred(cc)) return `Treino livre · Fale com ${CHARACTERS[senseiId(cc)].name} quando quiser aceitar a missão`;
  if (stage === 'busca' && cc.flags['tora-rastro']) return 'Missão D · Aproxime-se de Tora no esconderijo';
  if (stage === 'selo-pistas') {
    const count = sealClueCount(cc);
    return count === SEAL_CLUES.length ? 'Missão D · Informe o destino ao sensei' : `${GENIN_OBJECTIVES[stage]} · ${count}/${SEAL_CLUES.length}`;
  }
  if (stage === 'patrulha-rota' && !nextPatrolPost(cc)) return 'Missão D · Encontre Maki no Campo de Treino';
  if (stage === 'suprimentos') return `${GENIN_OBJECTIVES.suprimentos} · ${SUPPLIES.length - pendingSupplies(cc).length}/${SUPPLIES.length}`;
  if (stage) return GENIN_OBJECTIVES[stage];
  if (cc.rank === 'Genin') return 'Você é genin! Amanhã saem as equipes';
  const retake = retakeDay(cc);
  if (cc.period === 0) {
    const session = academyMorning(cc);
    if (session === 'exam') {
      const title = retake !== null ? 'Repescagem' : 'Exame de graduação';
      return cc.map === 'sala' ? `${title} em andamento` : `${title} hoje! Entre na Academia`;
    }
    if (retake !== null) return `Repescagem dia ${retake} · Vá ao Campo de Treino`;
    if (session === 'lesson') {
      const title = todayLesson(cc)?.title;
      return cc.map === 'sala' ? `Aula em andamento · ${title}` : `Aula de hoje: ${title}. Entre na Academia`;
    }
    return 'Manhã livre';
  }
  if (cc.period === 1 && retake !== null) return `Repescagem dia ${retake} · Treine o Bunshin ou fale com Iruka · ${cc.actions} ações`;
  if (cc.period === 1) return `Tarde livre: treine no Campo de Treino (oeste) · ${cc.actions} ações`;
  const extra = extraTrainingLeft(cc);
  if (extra && cc.map === 'campo') return `${extra} ${extra === 1 ? 'treino extra disponível' : 'treinos extras disponíveis'} · Descanse quando quiser`;
  return 'Noite: jante no Ichiraku ou volte para casa e durma';
}

let toastTimer = 0;
function toast(text: string, ms = 3200) {
  const t = $('toast');
  t.textContent = text; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => (t.hidden = true), ms);
}

// ——— Diálogo ———
let dialogResolve: ((v: string) => void) | null = null;
let dialogLines: string[] = [], dialogIndex = 0, dialogChoices: { id: string; label: string }[] = [];

function say(who: { name: string; actor?: Actor } | null, lines: string[], choices: { id: string; label: string }[] = []): Promise<string> {
  busy = true; held.clear();
  dialogLines = lines; dialogIndex = 0; dialogChoices = choices;
  $('talk').hidden = false;
  $('speaker').textContent = who?.name ?? '';
  const h = $<HTMLCanvasElement>('head');
  h.hidden = !who?.actor;
  if (who?.actor) {
    const hg = h.getContext('2d')!;
    hg.imageSmoothingEnabled = false;
    hg.clearRect(0, 0, h.width, h.height);
    drawDialoguePortrait(hg, who.actor);
  }
  renderLine();
  return new Promise((res) => (dialogResolve = res));
}
function renderLine() {
  $('words').textContent = dialogLines[dialogIndex];
  const box = $('choices');
  box.replaceChildren();
  const lastLine = dialogIndex >= dialogLines.length - 1;
  $('next').hidden = lastLine && dialogChoices.length > 0;
  if (lastLine && dialogChoices.length) {
    dialogChoices.forEach((ch, i) => {
      const b = document.createElement('button');
      b.textContent = `${i + 1}. ${ch.label}`;
      b.onclick = () => closeDialog(ch.id);
      box.append(b);
    });
    markChoice(0);
  }
}
function advanceDialog() {
  if (!dialogResolve) return;
  audio.sfx('tick');
  if (dialogIndex >= dialogLines.length - 1) { if (!dialogChoices.length) closeDialog(''); return; }
  dialogIndex++;
  renderLine();
}
function closeDialog(choice: string) {
  $('talk').hidden = true;
  const r = dialogResolve; dialogResolve = null;
  busy = false;
  refresh();
  r?.(choice);
}

// ——— Interação ———
function nearestContact() {
  if (!c) return null;
  let best: typeof contact = null, dist = 30;
  for (const n of npcs) { const d = Math.hypot(c.x - n.x, c.y - n.y); if (d < dist) { dist = d; best = { kind: 'npc', npc: n }; } }
  for (const s of worldSpots()) {
    const distance = Math.hypot(c.x - s.x, c.y - s.y);
    // Um ponto próximo pode ter prioridade sobre um NPC, mas não sobre outro ponto mais perto.
    const closer = best?.kind === 'spot' ? distance <= dist : distance < dist + 6;
    if (distance < s.r && closer) {
      dist = distance;
      best = { kind: 'spot', id: s.id, label: s.label };
    }
  }
  return best;
}

async function interact() {
  if (!c || busy || $<HTMLDialogElement>('menu').open) return;
  if (!contact) return;
  gestureUntil = clock + 0.28;
  if (contact.kind === 'npc') await talkTo(contact.npc);
  else await useSpot(contact.id);
  dirty = true; save(); refresh();
}

async function talkToGuy(who: { name: string; actor: Actor }) {
  if (!c) return;
  if (c.quest.startsWith('matricula')) {
    await say(who, ['Primeiro entregue sua matrícula a Iruka. Depois venha treinar com a gente.']);
    return;
  }
  const preferred = guyPreference(c);
  const choice = await say(who, [
    'Rock Lee, Neji e Tenten são Genin do Time 3. Pode treinar com eles enquanto estiver na Academia.',
    preferred ? `Sua preferência está registrada com ${CHARACTERS[preferred].name}. Podemos trocar até a formação das equipes.` :
      'Na sua graduação eu posso abrir uma vaga no nosso rodízio. Escolha um parceiro e eu sorteio o outro entre os dois restantes.',
  ], [
    ...GUY_TEAM.filter((id) => c!.npcs[id]?.alive).map((id) => ({ id, label: `Pedir vaga com ${CHARACTERS[id].name}` })),
    ...(preferred ? [{ id: 'cancelar', label: 'Voltar ao sorteio regular' }] : []),
    { id: 'depois', label: 'Decidir mais tarde' },
  ]);
  if (choice === 'depois') return;
  if (choice === 'cancelar' && requestGuyTeam(c, null)) {
    await say(who, ['Tudo bem. Iruka vai incluir você no sorteio regular.']);
    return;
  }
  if (requestGuyTeam(c, choice)) {
    await say(who, [`Registrado. Depois de passar no exame, você vai para o Time 3 com ${CHARACTERS[choice].name} e mais um dos nossos Genin.`]);
  }
}

async function talkAboutRelationship(campaign: Campaign, id: string, who: { name: string; actor: Actor }) {
  const topic = conversation(campaign, id);
  if (!topic) return;
  const answer = await say(who, [topic.text], [...topic.answers, { id: 'depois', label: 'Deixar para depois' }]);
  const response = answerConversation(campaign, id, answer);
  if (!response) return;
  save();
  await say(who, [response]);
}

async function offerFieldDrill(who: { name: string; actor: Actor }, coach: string) {
  const camp = c;
  const drill = camp && fieldDrill(camp, coach);
  if (!camp || !drill) return false;
  const choice = await say(who, [drill.opener], [
    { id: 'praticar', label: `${drill.title} (1 ação · ${drill.cost} RES)` },
    { id: 'conversar', label: 'Continuar a conversa' },
  ]);
  if (choice !== 'praticar') return false;
  if (camp.stamina < drill.cost) {
    await say(who, ['Descanse um pouco antes da série. Vamos tentar quando tiver recuperado o fôlego.']);
    return true;
  }
  const score = await runMini(new StrikeGame(camp.stats.Força, drill.title,
    'Faça seis passagens. Aperte quando o marcador cruzar a faixa dourada.', 'track',
    coach === 'rock-lee' ? 'bloqueio' : undefined), true);
  if (score === null || c !== camp) return true;
  const result = completeFieldDrill(camp, drill.coach, score);
  if (!result) return true;
  if (result.nightfall) showNightfall();
  const progress = drill.stats.map(stat => {
    const gain = result.gains.find(item => item.stat === stat);
    return gain ? `${stat} +${gain.points}` : `${stat} ${progressPercent(camp, stat)}%`;
  }).join(' · ');
  save();
  refresh();
  const response = result.passed
    ? coach === 'rock-lee' ? 'Sua base ficou firme até o fim. Fale com Guy aqui no Campo à tarde, ele vai montar a próxima série para você.'
      : 'Você manteve a guarda até o fim. Descanse e volte outro dia para repetir a série.'
    : 'O ritmo quebrou em algumas passagens. Você já praticou a base. Quando quiser tentar de novo, encurte o passo.';
  await say(who, [response, progress]);
  return true;
}

async function offerCounterstep(who: { name: string; actor: Actor }) {
  const camp = c;
  const drill = camp && counterstepDrill(camp);
  if (!camp || !drill) return false;
  const choice = await say(who, [
    'Você já sabe firmar os pés sob pressão. Hoje vamos usar essa base para cruzar uma guarda fechada.',
  ], [{ id: 'treinar', label: `Treinar a troca de base · 1 ação · ${techniqueCost(drill.technique)}` },
    { id: '', label: 'Continuar a conversa' }]);
  if (choice !== 'treinar') return false;
  if (drill.missing.length) {
    await say(who, [`Antes da série, treine ${drill.missing.join(' e ')}.`]);
  } else if (camp.stamina < drill.technique.staminaCost) {
    await say(who, ['Recupere o fôlego antes de tentar. O passo precisa ser firme até o fim.']);
  } else {
    const score = await runMini(techniqueTrainingGame(drill.technique, camp, COUNTERSTEP_SCORE), true);
    if (score === null || c !== camp) return true;
    const result = completeCounterstepDrill(camp, score);
    if (!result) return true;
    if (result.nightfall) showNightfall();
    save();
    refresh();
    await say(who, result.passed ? [
      `Você aprendeu ${drill.technique.name}. Use de perto quando o rival fechar a guarda. O golpe gasta fôlego e deixa o chakra livre.`,
    ] : ['Seus pés cruzaram antes da hora. Volte ao centro e tente de novo quando tiver fôlego.']);
  }
  return true;
}

async function talkAboutSparring(camp: Campaign, id: string, who: { name: string; actor: Actor }) {
  const review = sparringReview(camp, id);
  if (!review) return;
  const choice = await say(who, review.lines, [
    { id: 'tecnica', label: `Rever a técnica · ${review.last.focus}` },
    { id: 'parceria', label: 'Agradecer pela parceria' },
    { id: 'depois', label: 'Deixar para outro momento' },
  ]);
  if (choice !== 'tecnica' && choice !== 'parceria') return;
  const result = finishSparringReview(camp, id, choice);
  if (!result) return;
  save();
  const progress = result.focus
    ? result.points ? `${result.focus} +${result.points}` : `${result.focus} ${progressPercent(camp, result.focus)}%`
    : '';
  if (progress) toast(progress);
  await say(who, [choice === 'tecnica' ? 'No próximo treino, tente perceber a abertura assim que ela aparecer.'
    : 'Também gosto de treinar com quem conversa depois. Na próxima, a gente alterna quem faz a entrada.']);
}

async function readMemorial(camp: Campaign) {
  const inscription = 'Em memória dos shinobi que protegeram a vila e de quem voltou para buscar um companheiro.';
  const records = memorialRecords(camp);
  const choices = records.map(({ id, title }) => ({ id, label: title }));
  const choice = await say(null, [inscription], [
    ...(legacyStage(camp) === 'leitura' && memorialOpen(camp) ? [{ id: 'estudar', label: 'Ler a inscrição para Maki' }] : []),
    ...choices,
    { id: 'sair', label: 'Voltar ao Campo' },
  ]);
  if (choice === 'estudar' && readLegacyStone(camp)) {
    save();
    await say(null, ['Na base da pedra, há uma segunda linha gravada. “Na retirada, o último passo é do último companheiro.”']);
  } else {
    const record = records.find(({ id }) => id === choice);
    if (record) await say(null, [record.day ? `${record.title} · Dia ${record.day}` : record.title, record.detail]);
  }
}

async function trainMemorialCover(camp: Campaign, who: { name: string; actor: Actor }, repeat: boolean) {
  const staminaCost = 4;
  if (repeat) {
    if (camp.stamina < staminaCost) {
      await say(who, ['A retirada exige fôlego. Descanse um pouco e volte quando estiver pronto.']);
      return;
    }
    if (!await prepareSoloTraining(camp)) return;
  }
  const nearby = teamMembers(camp).filter(id => canCoverWith(camp, id) && npcs.some(npc => npc.id === id));
  const ally = nearby.length ? await say(who, ['Quem vai ler o sinal de retirada com você?'], [
    ...nearby.map(id => {
      const affinity = supportAffinity(camp, id);
      return { id, label: affinity ? `${CHARACTERS[id].name} · Laço de equipe amplia a faixa` : CHARACTERS[id].name };
    }),
    { id: 'sozinho', label: 'Praticar com Maki' },
    { id: 'depois', label: 'Deixar para depois' },
  ]) : '';
  if (ally === 'depois') return;
  const support = nearby.includes(ally) ? ally : '';
  const score = await runMini(new StrikeGame(camp.stats.Percepção, COVER_TITLE,
    'Aperte quando o marcador cruzar a faixa dourada para sinalizar a retirada.', 'track',
    SUPPORT[support]?.tactic, supportAffinity(camp, support), { player: playerActor(), partner: support ? actorFor(support) : who.actor }), true);
  if (score === null || c !== camp) return;
  if (!repeat) {
    if (recordLegacyPractice(camp, score, support)) {
      save();
      await say(who, ['Os dois atravessaram dentro da janela. Fale comigo para registrar o exercício.']);
    } else await say(who, [`Alguns sinais vieram tarde. Acerte pelo menos ${Math.round(COVER_SCORE * 100)} pontos e tente de novo quando quiser.`]);
    return;
  }
  camp.stamina -= staminaCost;
  const stats: Stat[] = ['Percepção', 'Controle de chakra'];
  const result = applyTraining(camp, stats, score, 0.22);
  const progress = stats.map(stat => {
    const points = result.gains.find(gain => gain.stat === stat)?.points;
    return points ? `${stat} +${points}` : `${stat} ${progressPercent(camp, stat)}%`;
  }).join(' · ');
  addLog(camp, `${COVER_TITLE} (${Math.round(score * 100)} pontos). ${progress}.`);
  afterAction(true);
  save();
  await say(who, [progress]);
}

async function talkAtMemorial(camp: Campaign, who: { name: string; actor: Actor }) {
  switch (legacyStage(camp)) {
    case undefined: {
      const choice = await say(who, ['Na ronda, você protegeu os postos. Aqui eu ensino o que fazer quando um companheiro não consegue voltar sozinho. Quer tentar?'], [
        { id: 'aceitar', label: `Aceitar · ${LEGACY_TITLE}` },
        { id: 'depois', label: 'Hoje não' },
      ]);
      if (choice === 'aceitar' && startLegacy(camp)) {
        save();
        await say(who, ['Leia até a última linha da inscrição. Depois volte, vou preparar a retirada.']);
      }
      return;
    }
    case 'leitura':
      await say(who, ['A última linha fica junto à base da pedra. Leia com calma e me diga o que achou.']);
      return;
    case 'cobertura': {
      const choice = await say(who, ['Imagine que seu parceiro torceu o tornozelo na volta. O vigia rival se afastou por um instante. Qual é seu primeiro passo?'], [
        { id: 'cobrir', label: 'Esperar a brecha e cobrir a retirada do parceiro' },
        { id: 'perseguir', label: 'Correr atrás do vigia' },
        { id: 'depois', label: 'Pensar mais um pouco' },
      ]);
      if (choice === 'perseguir') await say(who, ['Se você sair atrás dele, seu parceiro fica sozinho. A brecha é para fazer os dois passarem.']);
      if (choice === 'cobrir') await trainMemorialCover(camp, who, false);
      return;
    }
    case 'relato': {
      const choice = await say(who, ['A retirada acaba quando todo mundo sai da área. Posso anotar que você passou no exercício?'], [
        { id: 'entregar', label: 'Registrar o exercício' },
        { id: 'depois', label: 'Voltar mais tarde' },
      ]);
      if (choice === 'entregar' && finishLegacy(camp)) {
        save();
        refresh();
        await say(who, ['Quando quiser praticar de novo, me procure aqui.', '+50 XP · +2 reputação']);
      }
      return;
    }
    case 'concluida': {
      const choice = await say(who, ['Quer refazer a cobertura? Tente dar o sinal sem perder o controle da respiração.'], [
        { id: 'treinar', label: `${COVER_TITLE} (1 ação · 4 RES)` },
        { id: 'depois', label: 'Agora não' },
      ]);
      if (choice === 'treinar') await trainMemorialCover(camp, who, true);
      return;
    }
  }
}

async function trainWoodsTracking(who: { name: string; actor: Actor } | null = null) {
  if (!c) return;
  if (woodsPatrolClosed(c)) {
    await say(who, ['Os treinos da floresta estão suspensos até a ronda reabrir as trilhas.']);
    return;
  }
  const companion = inuzukaCompanion(c);
  const decision = await say(who, ['Observe onde as duas pegadas seguem no mesmo sentido. Quando as marcas sumirem, indique o caminho.'], [
    { id: 'treinar', label: `Começar ${TRAINING.rastreio.name} (1 ação · 2 RES)` },
    ...(knowsByakuganScan(c) ? [{ id: 'byakugan', label: `Rastrear com Byakugan (1 ação · 2 RES · ${BYAKUGAN_SCAN_COST} CH)` }] : []),
    ...(companion ? [{ id: 'faro', label: `Rastrear com ${companion.name} (1 ação · 2 RES)` }] : []),
    { id: 'sair', label: 'Agora não' },
  ]);
  if (decision === 'treinar') await trainSpot('rastreio', true);
  if (decision === 'byakugan' || decision === 'faro') await trainSpot('rastreio', true, decision);
}

async function trainByakuganSight(camp: Campaign, who: { name: string; actor: Actor }) {
  const lesson = byakuganLesson(camp);
  if (!lesson || camp.map !== 'campo' || camp.period !== 1 || !camp.actions) return;
  if (!lesson.ready) {
    await say(who, [`Treine a Palma do Jūken primeiro. Seu domínio está em ${lesson.mastery}%. Volte com ${lesson.minimum}%.`]);
    return;
  }
  if (camp.chakra < BYAKUGAN_LESSON_COST) {
    await say(who, [`A visão exige ${BYAKUGAN_LESSON_COST} CH para a série inteira. Recupere chakra e volte à tarde.`]);
    return;
  }
  const begin = await say(who, [
    'Você aprendeu a mirar o fluxo numa luta. Atrás de uma pedra, o desafio é seguir o fluxo até o outro lado.',
    `Localize três de quatro passagens. A prova custa uma ação e ${BYAKUGAN_LESSON_COST} CH.`,
  ], [{ id: 'praticar', label: 'Começar a leitura' }, { id: '', label: 'Voltar depois' }]);
  if (begin !== 'praticar') return;
  const score = await runMini(new ObservationGame(false, seededRand(), 1.8, 'fluxo'), true);
  if (score === null || c !== camp) return;
  const result = completeByakuganLesson(camp, score);
  if (!result) return;
  if (result.nightfall) showNightfall();
  save();
  refresh();
  await say(who, [result.passed
    ? 'Você acompanhou o fluxo do começo ao fim. Na floresta, use o Byakugan para ler o terreno quando houver cobertura.'
    : 'Você perdeu o fluxo em parte das passagens. Na próxima tentativa, acompanhe de baixo para cima.']);
}

async function visitHyugaPatrol(camp: Campaign, who: { name: string; actor: Actor }) {
  if (HYUGA_PATROL.suspended(camp)) {
    await say(who, ['A floresta está reservada para a guarda. A gente retoma quando eles liberarem as pontes.']);
    return;
  }
  if (offerHyugaPatrol(camp)) {
    const choice = await say(who, [
      'A patrulha ilumina as duas pontes, mas um sinal some na curva mesmo com as lanternas acesas.',
      'Podemos conferir o fluxo nas duas margens com o Byakugan. Os sinais devem mostrar de onde vem a falha.',
    ], [{ id: 'aceitar', label: 'Conferir os sinais da floresta' }, { id: '', label: 'Conversar outra hora' }]);
    if (choice === 'aceitar' && startHyugaPatrol(camp)) save();
    return;
  }
  if (hyugaPatrolStage(camp) === 'relato') {
    const choice = await say(who, [
      'A patrulha voltou a passar pela curva. A luz das duas pontes chegou ao mesmo ponto.',
      'Me conte o que você viu. Quero que a próxima ronda leve essa informação.',
    ], [{ id: 'relato', label: 'Entregar o relato a Hinata' }, { id: '', label: 'Voltar mais tarde' }]);
    if (choice === 'relato' && finishHyugaPatrol(camp)) {
      save();
      refresh();
      await say(who, [
        'Vou guardar seu desenho com os sinais da ronda. Neji pode mostrar como aquele mesmo controle funciona no Jūken.',
        `+${HYUGA_PATROL_REWARD.xp} XP · +${HYUGA_PATROL_REWARD.ryo} ryō`,
      ]);
    }
    return;
  }
  await say(who, [hyugaPatrolLabel(camp) ?? 'Os postos ficam junto às duas pontes.']);
}

async function trainHyugaPalms(camp: Campaign, who: { name: string; actor: Actor }) {
  const trial = hyugaPalmsTrial(camp);
  if (!trial) return;
  if (trial.missing.length) {
    await say(who, [`Antes de passar para dois pontos seguidos, desenvolva ${trial.missing.join(' e ')}.`]);
    return;
  }
  if (camp.chakra < PALMS_TRAIN_CH || camp.stamina < PALMS_TRAIN_RES) {
    await say(who, [`Recupere ${PALMS_TRAIN_CH} CH e ${PALMS_TRAIN_RES} RES para completar a sequência.`]);
    return;
  }
  const choice = await say(who, [
    'Você viu o que um ponto fora do lugar fez com o fluxo na floresta. Aqui, acerte o primeiro alvo e mude a base antes do segundo.',
    `A prática custa uma ação, ${PALMS_TRAIN_CH} CH e ${PALMS_TRAIN_RES} RES.`,
  ], [{ id: 'sim', label: 'Praticar as Duas Palmas' }, { id: '', label: 'Voltar depois' }]);
  if (choice !== 'sim') return;
  const score = await runMini(new StrikeGame(camp.stats.Taijutsu, 'Jūken · Precisão das Duas Palmas',
    'Acerte no centro da faixa dourada. São seis movimentos.', 'track', 'bloqueio'), true);
  if (score === null || c !== camp) return;
  const result = attemptHyugaPalms(camp, score);
  if (!result) return;
  if (result.nightfall) showNightfall();
  save();
  refresh();
  await say(who, [result.passed ? `Você aprendeu ${trial.technique.name}. ${trial.technique.description}`
    : 'Você perdeu a base antes do segundo ponto. Repita quando recuperar o fôlego e o chakra.']);
}

async function visitNaraCrossing(camp: Campaign, who: { name: string; actor: Actor }) {
  if (offerNaraCrossing(camp)) {
    const choice = await say(who, [
      'O guarda da ponte norte diz que enxerga tudo de uma margem a outra. Do posto dele, só dá para ver a parte iluminada.',
      'Combinei uma travessia com um mensageiro de treino. Leia o marco no caminho da ponte e descubra de que ponto dá para pará-lo sem aparecer para o guarda.',
    ], [
      { id: 'aceitar', label: 'Reconhecer a ponte norte' },
      { id: '', label: 'Voltar mais tarde' },
    ]);
    if (choice === 'aceitar' && c === camp && startNaraCrossing(camp)) save();
    return;
  }
  const stage = naraCrossingStage(camp);
  if (stage !== 'relato' || NARA_CROSSING.suspended(camp)) {
    const note = naraCrossingLabel(camp);
    if (note) await say(who, [note]);
    return;
  }
  const post = naraSuccessfulPost(camp);
  const side = post ? `a ${post.label.toLocaleLowerCase('pt-BR')}` : 'o ponto coberto';
  const choice = await say(who, ['O mensageiro voltou com a faixa dobrada. De onde você conseguiu segurá-lo?'], [
    { id: 'entregar', label: 'Relatar a posição e o ponto cego' },
    { id: '', label: 'Voltar mais tarde' },
  ]);
  if (choice !== 'entregar' || c !== camp) return;
  const reward = finishNaraCrossing(camp);
  if (!reward) return;
  save();
  await say(who, [
    `Vou marcar ${side} no mapa do guarda. Assim, na troca de turno, alguém confere os pilares antes de olhar o meio da ponte.`,
    `+${NARA_REWARD.xp} XP · +${NARA_REWARD.ryo} ryō · Mais confiança e respeito com Shikamaru`
      + (reward.mastery > 0 ? ` · +${reward.mastery.toFixed(1).replace('.', ',')}% de domínio da Sombra de Imitação` : ''),
  ]);
}

async function visitYamanakaSignal(camp: Campaign, who: { name: string; actor: Actor }) {
  if (offerYamanakaSignal(camp)) {
    const choice = await say(who, [
      'A ronda mandou avisar que ia mudar de caminho, mas a baliza da floresta devolveu três chamados. A equipe que leva os curativos ainda espera uma resposta.',
      'O Pulso Mental ajuda a isolar o chamado verdadeiro. A pedra abriga você enquanto presta atenção. Da clareira, dá para comparar as duas escutas, mas a concentração deixa a guarda aberta.',
    ], [
      { id: 'aceitar', label: 'Confirmar o chamado da ronda' },
      { id: '', label: 'Voltar mais tarde' },
    ]);
    if (choice === 'aceitar' && c === camp && startYamanakaSignal(camp)) save();
    return;
  }
  if (yamanakaSignalStage(camp) !== 'relato' || YAMANAKA_SIGNAL.suspended(camp)) {
    const note = yamanakaSignalLabel(camp);
    if (note) await say(who, [note]);
    return;
  }
  const report = yamanakaReport(camp);
  const choice = await say(who, [report === 'mensagem'
    ? 'A equipe recebeu o aviso antes de descer para a margem. Quero anotar como você distinguiu as vozes.'
    : 'O guarda usou sua anotação para orientar a equipe dos curativos. Me conte como encontrou o chamado no meio do ruído.'],
  [{ id: 'relatar', label: 'Contar como confirmei o chamado' }, { id: '', label: 'Voltar mais tarde' }]);
  if (choice !== 'relatar' || c !== camp) return;
  const result = finishYamanakaSignal(camp);
  if (!result) return;
  save();
  await say(who, [
    'Da próxima vez, a ronda vai repetir o aviso antes da ponte. Assim a equipe consegue mudar de caminho sem precisar voltar pela mesma margem.',
    `+${YAMANAKA_SIGNAL_REWARD.xp} XP · +${YAMANAKA_SIGNAL_REWARD.ryo} ryō · ${result.reputation ? `+${result.reputation} reputação` : 'Mais confiança de Ino'}`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio do Pulso Mental` : ''),
  ]);
}

async function visitAburameScout(camp: Campaign, who: { name: string; actor: Actor }) {
  if (offerAburameScout(camp)) {
    const choice = await say(who, [
      'A ronda recolheu as fitas antigas depois da chuva. Antes de marcar outra passagem, quero saber como ficaram as saídas das duas pontes.',
      'Envie uma porção da colônia por trilha. Recolha os batedores na pedra de retorno junto à clareira. Enquanto estiverem fora, eles não entram em duelo.',
    ], [
      { id: 'aceitar', label: 'Reconhecer as pontes com a colônia' },
      { id: '', label: 'Voltar mais tarde' },
    ]);
    if (choice === 'aceitar' && c === camp && startAburameScout(camp)) save();
    return;
  }
  const route = aburameChosenRoute(camp);
  if (aburameScoutStage(camp) !== 'relato' || ABURAME_SCOUT.suspended(camp) || !route) {
    const label = aburameScoutLabel(camp);
    if (label) await say(who, [label]);
    return;
  }
  const choice = await say(who, [`A colônia voltou inteira. Você marcou a saída da ${route.name.toLocaleLowerCase('pt-BR')}.`], [
    { id: 'relatar', label: 'Entregar a rota verificada a Shino' },
    { id: '', label: 'Voltar mais tarde' },
  ]);
  if (choice !== 'relatar' || c !== camp) return;
  const result = finishAburameScout(camp);
  if (!result) return;
  save();
  await say(who, [
    'Vou trocar a fita da ronda e manter a pedra de retorno no mesmo lugar. Assim, a próxima equipe sabe onde recolher os batedores.',
    `+${ABURAME_SCOUT_REWARD.xp} XP · +${ABURAME_SCOUT_REWARD.ryo} ryō · Mais confiança de Shino`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio da Colônia de Drenagem` : ''),
  ]);
}

async function visitInuzukaPatrol(camp: Campaign, who: { name: string; actor: Actor }) {
  if (offerInuzukaPatrol(camp)) {
    const name = inuzukaCompanion(camp)?.name;
    const choice = await say(who, [
      'Uma mensageira do posto perdeu a bolsa de cânfora no temporal. Ela voltou pelo outro caminho para procurar. Agora há rastros nas duas pontes.',
      `Leve ${name} e compare as marcas. O cheiro sozinho engana. Descubram em qual trilha a mensageira passou depois da chuva.`,
    ], [
      { id: 'aceitar', label: 'Procurar a bolsa com meu companheiro' },
      { id: '', label: 'Voltar mais tarde' },
    ]);
    if (choice === 'aceitar' && c === camp && startInuzukaPatrol(camp)) save();
    return;
  }
  const report = inuzukaPatrolReport(camp);
  if (inuzukaPatrolStage(camp) !== 'relato' || INUZUKA_PATROL.suspended(camp) || !report) {
    const label = inuzukaPatrolLabel(camp);
    if (label) await say(who, [label]);
    return;
  }
  const choice = await say(who, [
    report.choice === 'dupla'
      ? 'A cânfora ainda está seca. Bom trabalho com a guia. Agora me conte onde vocês acharam a bolsa.'
      : 'A guarda vai recolher a bolsa pelo caminho que vocês marcaram. Me diga em que trecho ela caiu.',
  ], [
    { id: 'relatar', label: 'Entregar o relato a Kiba' },
    { id: '', label: 'Voltar mais tarde' },
  ]);
  if (choice !== 'relatar' || c !== camp) return;
  const result = finishInuzukaPatrol(camp);
  if (!result) return;
  save();
  await say(who, [
    report.choice === 'dupla'
      ? 'Vou levar a bolsa ao posto. Vocês chegaram no mesmo passo, do jeito que a gente treina a investida.'
      : 'Já mandei a guarda sair. O posto vai receber a bolsa antes da próxima ronda.',
    `+${INUZUKA_PATROL_REWARD.xp} XP · +${INUZUKA_PATROL_REWARD.ryo} ryō`
      + (result.reputation ? ` · +${result.reputation} reputação` : '')
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio da Investida em Dupla` : ''),
  ]);
}

async function visitSarutobiSignal(camp: Campaign, who: { name: string; actor: Actor }) {
  if (offerSarutobiSignal(camp)) {
    const choice = await say(who, [
      'Quando a bandeira some atrás da curva, a patrulha precisa de outro sinal. Deixei dois braseiros de pedra na Floresta de Konoha para você testar a Brasa de Cobertura.',
      'Leia a fita na clareira. Se a fumaça chegar ao riacho, a ronda acende a lanterna do outro lado. Atravesse para conferir a resposta antes de voltar.',
    ], [{ id: 'aceitar', label: 'Sinalizar a ronda com Katon' }, { id: '', label: 'Voltar mais tarde' }]);
    if (choice === 'aceitar' && c === camp && startSarutobiSignal(camp)) save();
    return;
  }
  const report = sarutobiSignalReport(camp);
  if (sarutobiSignalStage(camp) !== 'relato' || camp.period !== 1 || SARUTOBI_SIGNAL.suspended(camp) || !report) {
    const label = sarutobiSignalLabel(camp);
    if (label) await say(who, [label]);
    return;
  }
  const choice = await say(who, [report.method === 'anteparo'
    ? 'A guarda viu a fumaça contornar o anteparo. Conte como você manteve as brasas baixas.'
    : 'A guarda viu a fumaça correr pelo riacho. Conte como escolheu o braseiro.'], [
    { id: 'relatar', label: 'Entregar o relato a Asuma' }, { id: '', label: 'Voltar mais tarde' },
  ]);
  if (choice !== 'relatar' || c !== camp) return;
  const result = finishSarutobiSignal(camp);
  if (!result) return;
  save();
  refresh();
  await say(who, [
    'Bom. A ronda sabe que pode responder desse lado quando a bandeira sumir de vista.',
    'Já pode responder com a Brasa de Cobertura no posto, pelo terraço da Torre do Hokage.',
    `+${SARUTOBI_REWARD.xp} XP · +${SARUTOBI_REWARD.ryo} ryō · Mais confiança de Asuma`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio da Brasa de Cobertura` : ''),
  ]);
}

async function visitKuramaEcho(camp: Campaign, who: { name: string; actor: Actor }) {
  if (offerKuramaEcho(camp)) {
    const choice = await say(who, [
      'Deixei uma sineta na Floresta de Konoha. Minha ilusão empresta o som às outras estacas. Você vai ouvir a mesma batida em três lugares.',
      'Use o Véu dos Sentidos nos dois marcos de escuta. Cada um deixa uma pista nítida por um instante. Anote as duas para saber qual estaca guarda a sineta.',
    ], [{ id: 'aceitar', label: 'Investigar o eco na floresta' }, { id: '', label: 'Voltar mais tarde' }]);
    if (choice === 'aceitar' && c === camp && startKuramaEcho(camp)) save();
    return;
  }
  if (kuramaEchoStage(camp) !== 'relato' || camp.period !== 1 || KURAMA_ECHO.suspended(camp)) {
    const label = kuramaEchoLabel(camp);
    if (label) await say(who, [label]);
    return;
  }
  const choice = await say(who, [
    'Reconheço o peso da sineta. Você separou os sinais antes de seguir o som. Conte o que conseguiu ver em cada marco.',
  ], [{ id: 'relatar', label: 'Devolver a sineta a Kurenai' }, { id: '', label: 'Voltar mais tarde' }]);
  if (choice !== 'relatar' || c !== camp) return;
  const result = finishKuramaEcho(camp);
  if (!result) return;
  save();
  refresh();
  await say(who, [
    'Você pode usar a mesma atenção em duelo. Para repetir o exercício com o Véu, vá à Sala dos Ecos, pela porta violeta perto da recepção da Torre.',
    `+${KURAMA_ECHO_REWARD.xp} XP · +${KURAMA_ECHO_REWARD.ryo} ryō · Mais confiança de Kurenai`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio do Véu dos Sentidos` : ''),
  ]);
}

function showFumaOffer(camp: Campaign) {
  const stage = fumaFieldStage(camp);
  return camp.period === 1 && (offerFumaField(camp) || (stage && stage !== 'concluida'));
}

async function visitFumaField(camp: Campaign, who: { name: string; actor: Actor }) {
  if (offerFumaField(camp)) {
    const choice = await say(who, [
      'Pendurei dois anéis na floresta. Um está alto, o outro perto do chão. Passe a shuriken pelo anel e mude de faixa para recebê-la.',
      `Cada arremesso usa ${FUMA_COST.stamina} RES. Leve pelo menos uma shuriken. Se ela cair, pegue-a na trilha antes de tentar de novo.`,
    ], [{ id: 'aceitar', label: 'Testar a curva na floresta' }, { id: '', label: 'Voltar mais tarde' }]);
    if (choice === 'aceitar' && c === camp && startFumaField(camp)) save();
    return;
  }
  if (fumaFieldStage(camp) !== 'relato' || camp.period !== 1 || FUMA_FIELD.suspended(camp)) {
    const label = fumaFieldLabel(camp);
    if (label) await say(who, [label]);
    return;
  }
  const choice = await say(who, ['Quero ver como você mudou de faixa entre o lançamento e a volta. Um bom arremesso termina com a arma na mão.'], [
    { id: 'relatar', label: 'Relatar os dois arcos a Tenten' }, { id: '', label: 'Voltar mais tarde' },
  ]);
  if (choice !== 'relatar' || c !== camp) return;
  const result = finishFumaField(camp);
  if (!result) return;
  save();
  refresh();
  await say(who, [
    'Agora você pode fazer o circuito de retorno no Posto Fūma. Procure a placa com a shuriken na margem leste da floresta.',
    `+${FUMA_FIELD_REWARD.xp} XP · +${FUMA_FIELD_REWARD.ryo} ryō · Mais respeito de Tenten`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio da Shuriken de Retorno` : ''),
  ]);
}

async function trainClanTechnique(camp: Campaign, coach: string, who: { name: string; actor: Actor }) {
  const lesson = localClanLesson(camp, coach);
  if (!lesson) return;
  if (lesson.missing.length) {
    await say(who, [`Antes da prova, desenvolva ${lesson.missing.join(' e ')}.`]);
    return;
  }
  const cost = lesson.chakra ? `${lesson.chakra} CH` : `${lesson.stamina} RES`;
  if (camp.chakra < lesson.chakra || camp.stamina < lesson.stamina) {
    await say(who, [`Recupere ${cost} para fazer a série inteira.`]);
    return;
  }
  const choice = await say(who, [lesson.opener, `Acerte pelo menos dois terços do exercício. Custo de uma tentativa · 1 ação e ${cost}.`],
    [{ id: 'treinar', label: 'Começar o exercício' }, { id: '', label: 'Voltar depois' }]);
  if (choice !== 'treinar') return;
  let companionName: string | undefined;
  if (lesson.technique.needsCompanion) {
    companionName = await say(who, ['Diga o nome do seu companheiro antes de começar.'], [
      ...COMPANION_NAMES.map(name => ({ id: name, label: name })), { id: '', label: 'Escolher depois' },
    ]);
    if (!companionName) return;
  }
  let exercise: Minigame;
  if (lesson.game === 'rhythm') {
    exercise = new StrikeGame(camp.stats.Força, lesson.title, 'Marque o impacto na faixa dourada. São seis tentativas.', 'track', 'bloqueio');
  } else if (lesson.game === 'aim') {
    exercise = new KunaiGame(camp.stats.Percepção);
  } else if (lesson.game === 'seals') {
    exercise = new JutsuPracticeGame(lesson.technique, playerActor(), seededRand(), 2 / 3);
  } else {
    exercise = new ObservationGame(lesson.game === 'recognition', seededRand(), 1.75);
  }
  exercise.title = lesson.title;
  const score = await runMini(exercise, true);
  if (score === null || c !== camp) return;
  const result = completeClanLesson(camp, coach, score, companionName);
  if (!result) return;
  if (result.nightfall) showNightfall();
  save();
  refresh();
  await say(who, [result.passed ? `Você aprendeu ${lesson.technique.name}. ${lesson.technique.description}`
    : 'Algumas passagens ficaram incompletas. Você pode refazer a prova quando tiver uma ação.']);
}

async function visitAkimichiTrail(camp: Campaign, who: { name: string; actor: Actor }) {
  if (offerAkimichiTrail(camp)) {
    const choice = await say(who, [
      'A patrulha trouxe arroz e curativos pela ponte sul. Um cedro caiu na trilha, e a carroça ficou do outro lado.',
      'Olhe o tronco pelo lado oeste. Com espaço para ganhar impulso, o Tanque Humano consegue empurrá-lo. A ronda deixou um calço na clareira, caso você precise de apoio.',
    ], [{ id: 'aceitar', label: 'Abrir a trilha sul' }, { id: '', label: 'Voltar mais tarde' }]);
    if (choice === 'aceitar' && c === camp && startAkimichiTrail(camp)) {
      save();
      toast('Missão Akimichi · Consulte o Diário para localizar o tronco');
    }
    return;
  }
  if (akimichiTrailStage(camp) !== 'relato' || camp.period !== 1 || AKIMICHI_TRAIL.suspended(camp)) {
    const label = akimichiTrailLabel(camp);
    if (label) await say(who, [label]);
    return;
  }
  const choice = await say(who, [akimichiTrailMethod(camp) === 'calco'
    ? 'Você usou o calço para levantar a ponta? Vou levar um desses na próxima ronda.'
    : 'Você guardou fôlego pra empurrar o cedro até o barranco. Agora a patrulha pode voltar com a carroça.'], [
    { id: 'relatar', label: 'Entregar o relato a Chōji' }, { id: '', label: 'Voltar mais tarde' },
  ]);
  if (choice !== 'relatar' || c !== camp) return;
  const result = finishAkimichiTrail(camp);
  if (!result) return;
  save();
  refresh();
  await say(who, [
    'O arroz está seco? Melhor notícia do dia. Separei um onigiri pra você.',
    `+${AKIMICHI_TRAIL_REWARD.xp} XP · +${AKIMICHI_TRAIL_REWARD.ryo} ryō · 1 onigiri · Mais confiança de Chōji`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio do Tanque Humano` : ''),
  ]);
}

async function trainAkimichiRoll(camp: Campaign, who: { name: string; actor: Actor }) {
  const lesson = akimichiRollLesson(camp);
  if (!lesson) return;
  if (lesson.missing.length) {
    await say(who, [`Para manter o corpo expandido por todo o rolamento, desenvolva ${lesson.missing.join(' · ')}.`]);
    return;
  }
  const { chakra, stamina } = AKIMICHI_DRILL_COST;
  if (camp.chakra < chakra || camp.stamina < stamina) {
    await say(who, [`Recupere ${chakra} CH e ${stamina} RES antes de entrar no circuito.`]);
    return;
  }
  const choice = await say(who, [
    'O primeiro fardo parece fácil. Se você gastar todo o fôlego nos primeiros trechos, o último fica de pé. Escolha onde rolar e onde recuperar o ar.',
    `Derrube três dos quatro fardos para aprender Tanque Humano. Cada tentativa completa custa 1 ação, ${chakra} CH e ${stamina} RES.`,
  ], [{ id: 'iniciar', label: 'Entrar no circuito' }, { id: '', label: 'Voltar depois' }]);
  if (choice !== 'iniciar' || c !== camp) return;
  const score = await runMini(new AkimichiDrill(playerActor(), calm.matches), true);
  if (score === null || c !== camp) return;
  const result = completeAkimichiRollLesson(camp, score);
  if (!result) return;
  if (result.nightfall) showNightfall();
  save();
  refresh();
  await say(who, [result.passed
    ? 'Você guardou fôlego para a chegada. Aprendeu Tanque Humano. Em duelo, comece a média distância e conserve resistência para ganhar impulso.'
    : 'Sobrou fardo em pé. Recupere o fôlego nos desvios e escolha quais retas valem uma expansão. Pode tentar de novo.']);
}

async function inspectWoodsHerb(camp: Campaign, id: string) {
  const herb = pendingHerbs(camp).find(plant => plant.id === id);
  if (!herb || herbMission(camp) !== 'coleta' || woodsPatrolClosed(camp)) return;
  const choice = await say(null, [`No caderno de Kaede. “${herb.clue}”`], [
    { id: 'errada', label: herb.wrong },
    { id: 'correta', label: herb.right },
    { id: 'sair', label: 'Examinar depois' },
  ]);
  if (choice === 'errada') await say(null, ['A amostra precisa corresponder ao caderno. Você deixa a planta como encontrou.']);
  if (choice === 'correta' && gatherWoodsHerb(camp, herb.id)) {
    save();
    toast(herbMission(camp) === 'entrega' ? 'Amostras prontas. Volte ao Hospital.' : `Amostra de ${herb.label} guardada para Kaede.`);
  }
}

async function visitWoodsSupplySpot(camp: Campaign, id: string) {
  const spot = woodsSupplySpots(camp).find(site => site.id === id);
  if (!spot) return;
  if (spot.kind === 'marca') {
    const answer = await say(null, ['Há dois entalhes na madeira. Uma linha riscada sob eles acompanha o rio e termina depois do abrigo.',
      'No verso, alguém escreveu “Levante os dois fechos juntos. A tampa incha na chuva.”'], [
      { id: 'anotar', label: 'Anotar o caminho e os entalhes' }, { id: 'sair', label: 'Voltar à trilha' },
    ]);
    if (answer === 'anotar' && inspectWoodsSupply(camp, id)) save();
    return;
  }
  if (spot.kind === 'caixa') {
    const answer = await say(null, ['A caixa tem o mesmo par de entalhes. Um fecho fica de cada lado da tampa.'], [
      { id: 'abrir', label: 'Levantar os dois fechos juntos' },
      { id: 'forcar', label: 'Puxar pelo fecho do meio' },
      { id: 'sair', label: 'Deixar a caixa fechada' },
    ]);
    if (answer === 'forcar') await say(null, ['A tampa mal se move. O encaixe do meio prende a madeira quando ela está úmida.']);
    if (answer === 'abrir' && inspectWoodsSupply(camp, id)) {
      save();
      await say(null, ['Na caixa há uma ficha encerada com desenhos de duas árvores. Ainda dá para ler o carimbo da ala de curativos de Konoha.']);
    }
    return;
  }
  const answer = await say(null, ['Um pedaço de resina endureceu sobre a casca do cedro. Dá para soltá-lo sem cortar a árvore.'], [
    { id: 'colher', label: 'Recolher a resina endurecida' }, { id: 'sair', label: 'Deixar para depois' },
  ]);
  if (answer === 'colher' && inspectWoodsSupply(camp, id)) {
    save();
    toast(`+1 ${WOODS_RESIN.name}`);
  }
}

async function offerWoodsHerbs(camp: Campaign) {
  const choice = await say(KAEDE, [
    'A chuva levou duas plantas do canteiro. Na floresta ainda há folha-de-orvalho na margem norte e casca de cedro-manso perto da ponte sul.',
    'Entre pelo lado oeste do Campo de Treino. Vou deixar as anotações no seu caderno. Traga só o que a planta pode perder sem secar.',
  ], [{ id: 'aceitar', label: 'Aceitar a coleta de amostras' }, { id: 'sair', label: 'Voltar mais tarde' }]);
  if (choice === 'aceitar' && startHerbMission(camp)) {
    save();
    await say(KAEDE, ['Procure as duas áreas pelo atlas. Repare nas folhas e recolha a casca que já caiu.']);
  }
}

async function talkTo(n: Npc) {
  if (!c) return;
  n.dir = face(c.x - n.x, c.y - n.y, n.dir);
  c.dir = face(n.x - c.x, n.y - c.y, c.dir);
  const who = { name: n.name, actor: n.actor };
  if (n.id === 'kurenai' && c.map === KURAMA_ROOM_MAP) {
    await say(who, ['As ilusões podem repetir o ritmo e mudar o timbre. Abra o caderno e ouça cada sineta com calma.']);
    return;
  }
  if (n.id === 'asuma' && c.map === SARUTOBI_POST_MAP) {
    await say(who, ['Leia o turno no livro e observe a outra ponta pelo mirante. Só responda quando tiver certeza da ordem.']);
    return;
  }
  if (n.id === 'shino' && c.map === ABURAME_GARDEN_MAP) {
    await say(who, ['Antes de enviar uma porção, veja de que lado o vento chega. Na bancada, deixei a leitura de hoje.']);
    return;
  }
  if (n.id === 'kiba' && c.map === INUZUKA_YARD_MAP) {
    await say(who, ['Preparei duas amostras no pátio. Antes de sair farejando, passe na mesa para saber qual cheiro procurar.']);
    return;
  }
  if (n.id === 'choji' && c.map === AKIMICHI_PATIO_MAP) {
    await say(who, ['Os fardos ficam no pavilhão. Passe pela baliza e apoie o peso no cavalete antes de voltar.']);
    return;
  }
  if (n.id === 'ino' && c.map === 'rua' && inoAtFlowerShop(c)) { await talkAtFlowerShop(c); return; }
  if (c.map === 'dojo-hyuga') {
    if (n.id === 'neji') await visitDojoPractice(c, who);
    else if (n.id === 'hinata') await say(who, [
      'O alvo fica no centro do tatami. Olhe as duas marcas antes de se aproximar e solte o ar entre as palmas.',
      'De tarde eu vou ao Campo de Treino. Se tiver algo a me contar sobre a ronda, pode me procurar lá.',
    ]);
    return;
  }
  if (n.id === 'iruka' && c.quest === 'matricula-entrega') {
    await say(who, [`A ficha está em ordem, ${c.profile.name}. Vou colocar seu nome na lista da turma.`, 'Matrícula confirmada! As aulas começam amanhã cedo. Hoje à tarde, aproveite para conhecer o Campo de Treino, a oeste. Guy e os Genin dele treinam lá.']);
    c.quest = 'aula'; c.lessonsDone.push(1);
    bond(c, 'iruka', { confianca: 5 }, 'Matriculou-se na minha turma.');
    addLog(c, 'Iruka confirmou sua matrícula na Academia.');
    startAfternoon(c); placeNpcs();
    toast('Tarde livre. Cada treino gasta uma ação; quando acabarem, anoitece.');
    return;
  }
  if (n.id === 'gen') { await shop(who); return; }
  if (n.id === 'tenten' && c.map === FUMA_POST_MAP) {
    await say(who, ['O anteparo segura o disco se ele passar pela faixa errada. Retire uma ficha na bancada e comece pelo alvo do Cedro.']);
    return;
  }
  if (n.id === 'tenten' && c.map === WOODS_TENTEN.map) {
    const clan = localClanLesson(c, n.id);
    const fuma = showFumaOffer(c);
    if (clan || fuma) {
      const topic = await say(who, ['Trago os alvos quando pratico do outro lado da ponte. Quer tentar daqui?'], [
        ...(clan ? [{ id: 'cla', label: clan.title }] : []),
        ...(fuma ? [{ id: 'fuma', label: FUMA_FIELD.title }] : []),
        { id: 'rastro', label: 'Treinar rastreio' }, { id: '', label: 'Agora não' },
      ]);
      if (topic === 'cla' && c) await trainClanTechnique(c, n.id, who);
      if (topic === 'fuma' && c) await visitFumaField(c, who);
      if (topic !== 'rastro') return;
    }
    await trainWoodsTracking(who);
    return;
  }
  if (c.map === 'campo' && n.id === 'maki' && n.x === MEMORIAL_GUIDE.x && n.y === MEMORIAL_GUIDE.y) {
    await talkAtMemorial(c, who);
    return;
  }
  if (c.map === 'campo' && n.id === 'kakashi' && n.x === MEMORIAL_VISITOR.x && n.y === MEMORIAL_VISITOR.y) {
    const choice = await say(who, ['Costumo vir cedo. É mais fácil lembrar das vozes quando o Campo ainda está quieto.'], [
      ...(senseiId(c) === n.id ? [{ id: 'equipe', label: 'Falar sobre a equipe' }] : []),
      { id: 'sair', label: 'Deixá-lo em silêncio' },
    ]);
    if (choice === 'equipe') await talkToSensei(who);
    return;
  }
  if (n.id === 'iruka' && canAdvanceLocalMission(c, ICHIRAKU_MISSION, 'entrega')) {
    const choice = await say(who, ['Senti o cheiro do caldo da escadaria. Foi o Teuchi que mandou?'], [
      { id: 'refeicao', label: 'Entregar a refeição do Ichiraku' },
      { id: 'academia', label: 'Falar sobre a Academia ou a equipe' },
    ]);
    if (choice === 'refeicao' && advanceLocalMission(c, ICHIRAKU_MISSION, 'entrega')) {
      bond(c, 'iruka', { amizade: 2 }, 'Trouxe uma refeição do Ichiraku num dia longo.');
      save();
      await say(who, ['Diga a ele que acertou no caldo com a cebolinha. Vou guardar a tigela para depois da chamada.']);
      return;
    }
  }
  if (n.id === 'tazuna') { await talkToTazuna(who); return; }
  const chapter = classicChapter(c);
  if (n.id === 'iruka' && chapter && chapter.area !== 'rua') {
    const choice = await say(who, [`Sua equipe deixou uma tarefa pendente. ${chapter.objective}.`],
      [{ id: 'seguir', label: `Seguir para ${maps[chapter.area].name}` }, { id: 'depois', label: 'Ficar em Konoha' }]);
    if (choice === 'seguir') enterChapter(chapter);
    return;
  }
  if (chapter?.area === c.map && ['ondas', 'floresta', 'arena', 'suna', 'vale'].includes(c.map)) {
    await say(who, [`O próximo passo é este: ${chapter.objective.toLocaleLowerCase('pt-BR')}.`]);
    return;
  }
  if (c.map === 'estrada') {
    await say(who, [n.id === senseiId(c)
      ? 'Mantenham Tazuna no meio. Se a rota mudar, todo mundo precisa saber antes de atravessar.'
      : 'Vou ficar de olho na ponte. Me avise se vir alguém voltando pela estrada.']);
    return;
  }
  const stage = geninStage(c);
  if (n.id === 'asuma' || n.id === 'kurenai') {
    const asuma = n.id === 'asuma';
    const field = asuma ? sarutobiSignalStage(c) : kuramaEchoStage(c);
    const offer = asuma ? offerSarutobiSignal(c) : offerKuramaEcho(c);
    if (c.map === 'campo' && (offer || (field && field !== 'concluida'))) {
      const choice = await say(who, [asuma
        ? 'A ronda deixou uma tarefa para o treino de Katon.' : 'Preparei um exercício de percepção na floresta.'], [
        { id: 'campo', label: asuma ? SARUTOBI_SIGNAL.title : KURAMA_ECHO.title },
        { id: '', label: 'Continuar a conversa' },
      ]);
      if (choice === 'campo' && c) {
        await (asuma ? visitSarutobiSignal(c, who) : visitKuramaEcho(c, who));
        return;
      }
    }
    const clan = localClanLesson(c, n.id);
    if (clan) {
      const what = await say(who, ['Reservei estes alvos para a prática de hoje.'], [
        { id: 'cla', label: clan.title }, { id: '', label: 'Continuar a conversa' },
      ]);
      if (what === 'cla' && c) { await trainClanTechnique(c, n.id, who); return; }
    }
  }
  if (n.id === 'guy' && (await offerCounterstep(who) || await offerFieldDrill(who, n.id))) return;
  if (stage && n.id === senseiId(c)) { await talkToSensei(who); return; }
  if (n.id === 'maki') { await patrolDuel(who); return; }
  if (n.id === 'guy' && !c.flags.equipe) { await talkToGuy(who); return; }
  const member = teamMembers(c).indexOf(n.id);
  if (stage === 'suprimentos' && !assignmentPaused(c) && member >= 0 && !c.flags[SUPPLIES[member].id]) {
    const supply = SUPPLIES[member];
    await say(who, [SUPPORT[n.id].supply, `${supply.label} conferida. Eu levo esta.`]);
    if (collectSupply(c, supply.id)) {
      bond(c, n.id, { confianca: 2 }, `Conferimos juntos: ${supply.label}.`);
      placeNpcs();
      toast(`${supply.label} recolhida por ${n.name}.`);
    }
    return;
  }
  if (stage === 'busca' && !assignmentPaused(c) && member >= 0) {
    await say(who, [SUPPORT[n.id].trail, SUPPORT[n.id].plan]);
    return;
  }
  if (n.id === 'iruka' && chapter?.id !== 'invasao' && (c.period === 1 || geninStage(c))) {
    const missed = LESSONS.find((l) => l.teaches && l.day < c!.day && !(l.teaches in c!.jutsus));
    if (missed?.teaches) {
      const ch = await say(who, [`Posso revisar ${JUTSUS[missed.teaches].name} agora. Também podemos fazer a aula inteira.`],
        [{ id: 'sim', label: c.period === 1 ? 'Aprender o básico (1 ação)' : 'Aprender o básico' }, { id: 'nao', label: 'Ver aulas para repor' }]);
      if (ch === 'sim' && (c.period !== 1 || c.actions > 0)) {
        learn(c, missed.teaches, 8);
        addLog(c, `Aula de reforço com Iruka: ${JUTSUS[missed.teaches].name}.`);
        bond(c, 'iruka', { respeito: 2 });
        afterAction();
        return;
      }
    }
    const overdue = LESSONS.filter((lesson) => lesson.day > 1 && lesson.day < c!.day && !c!.lessonsDone.includes(lesson.day));
    if (overdue.length && (c.period !== 1 || c.actions > 0)) {
      const pick = await say(who, ['Podemos repor uma aula que ficou para trás. Escolha o assunto.'], [
        ...overdue.map((lesson) => ({ id: String(lesson.day), label: lesson.title })),
        { id: 'depois', label: 'Agora não' },
      ]);
      const lesson = overdue.find((option) => option.day === Number(pick));
      if (lesson) await runLesson(lesson, true);
      return;
    }
  }
  if (n.id === 'rock-lee' && await offerFieldDrill(who, n.id)) return;
  const lines = talk(c, n.id, n.duty);
  const npcState = c.npcs[n.id];
  const trainingPartner = CHARACTERS[n.id].classmate || GUY_TEAM.some((id) => id === n.id);
  if (npcState && npcState.talkedDay !== c.day && (trainingPartner || n.id === 'iruka')) {
    npcState.talkedDay = c.day;
    bond(c, n.id, { amizade: 3 });
  }
  const topic = conversation(c, n.id);
  const relationship = [
    ...(topic ? [{ id: 'conversar', label: topic.label }] : []),
    ...(!n.duty && sparringReview(c, n.id) ? [{ id: 'rever-duelo', label: 'Rever nosso último treino' }] : []),
  ];
  if (n.id === 'naruto' && c.period === 1 && c.map === 'campo' && npcState.bond.amizade >= 20 && 'bunshin' in c.jutsus) {
    const ch = await say(who, lines, [{ id: 'treinar', label: 'Treinar Bunshin com Naruto (1 ação)' }, ...relationship, { id: 'nao', label: 'Agora não' }]);
    if (ch === 'conversar') await talkAboutRelationship(c, n.id, who);
    if (ch === 'rever-duelo') await talkAboutSparring(c, n.id, who);
    if (ch === 'treinar' && c.actions > 0) {
      c.flags['treino-naruto'] = ((c.flags['treino-naruto'] as number) ?? 0) + 1;
      c.npcs.naruto.jutsus.bunshin = Math.min(100, (c.npcs.naruto.jutsus.bunshin ?? 0) + 9);
      c.npcs.naruto.stats['Controle de chakra'] += 0.4;
      practice(c, 'bunshin', 8);
      bond(c, 'naruto', { amizade: 6, confianca: 4 }, 'Treinou o Bunshin comigo no campo.');
      await say(who, ['Olha, olha! Esse saiu quase de pé! Valeu, de verdade!']);
      afterAction();
    }
    return;
  }
  if (trainingPartner && c.period === 1 && !n.duty) {
    const classic = c.era === 'classico' && n.id === 'sasuke' && !('gokakyu' in c.jutsus);
    const sight = n.id === 'neji' && c.map === 'campo' && c.actions > 0 && byakuganLesson(c);
    const palms = n.id === 'neji' && c.map === 'campo' && c.actions > 0 && hyugaPalmsTrial(c);
    const patrolStage = n.id === 'hinata' && c.map === 'campo' && hyugaPatrolStage(c);
    const patrol = n.id === 'hinata' && c.map === 'campo' && (offerHyugaPatrol(c) || (patrolStage && patrolStage !== 'concluida'));
    const crossingStage = n.id === 'shikamaru' && c.map === 'campo' ? naraCrossingStage(c) : undefined;
    const crossing = n.id === 'shikamaru' && c.map === 'campo'
      && (offerNaraCrossing(c) || (crossingStage && crossingStage !== 'concluida'));
    const signalStage = n.id === 'ino' && c.map === 'campo' ? yamanakaSignalStage(c) : undefined;
    const signal = n.id === 'ino' && c.map === 'campo'
      && (offerYamanakaSignal(c) || (signalStage && signalStage !== 'concluida'));
    const scoutsStage = n.id === 'shino' && c.map === 'campo' ? aburameScoutStage(c) : undefined;
    const scouts = n.id === 'shino' && c.map === 'campo'
      && (offerAburameScout(c) || (scoutsStage && scoutsStage !== 'concluida'));
    const inuzukaStage = n.id === 'kiba' && c.map === 'campo' ? inuzukaPatrolStage(c) : undefined;
    const inuzukaPatrol = n.id === 'kiba' && c.map === 'campo'
      && (offerInuzukaPatrol(c) || (inuzukaStage && inuzukaStage !== 'concluida'));
    const fuma = n.id === 'tenten' && c.map === 'campo' && showFumaOffer(c);
    const clan = localClanLesson(c, n.id);
    const akimichi = n.id === 'choji' && c.map === 'campo' && c.actions > 0 && akimichiRollLesson(c);
    const trailStage = n.id === 'choji' && c.map === 'campo' && c.period === 1 ? akimichiTrailStage(c) : undefined;
    const trail = n.id === 'choji' && (offerAkimichiTrail(c) || (trailStage && trailStage !== 'concluida'));
    const familyRecord = n.id === 'sasuke' && uchihaRecordStage(c) === 'concluida' && !c.flags['uchiha-registro-sasuke'];
    const ch = await say(who, lines, [
      { id: 'luta', label: 'Desafiar para um treino de luta (1 ação)' },
      ...(classic ? [{ id: 'katon', label: 'Treinar Katon (1 ação)' }] : []),
      ...(sight ? [{ id: 'visao', label: 'Treinar a visão do Byakugan' }] : []),
      ...(palms ? [{ id: 'palmas', label: 'Treinar as Duas Palmas' }] : []),
      ...(patrol ? [{ id: 'ronda-hyuga', label: HYUGA_PATROL.title }] : []),
      ...(crossing ? [{ id: 'ronda-nara', label: NARA_CROSSING.title }] : []),
      ...(signal ? [{ id: 'ronda-yamanaka', label: YAMANAKA_SIGNAL.title }] : []),
      ...(scouts ? [{ id: 'ronda-aburame', label: ABURAME_SCOUT.title }] : []),
      ...(n.id === 'shino' && c.map === 'campo' && aburameGardenOpen(c) ? [{ id: 'horto', label: 'Perguntar pelo Horto Aburame' }] : []),
      ...(inuzukaPatrol ? [{ id: 'ronda-inuzuka', label: INUZUKA_PATROL.title }] : []),
      ...(n.id === 'kiba' && c.map === 'campo' && inuzukaYardOpen(c) ? [{ id: 'canil', label: 'Perguntar pelo Canil Inuzuka' }] : []),
      ...(fuma ? [{ id: 'fuma', label: FUMA_FIELD.title }] : []),
      ...(clan ? [{ id: 'cla', label: clan.title }] : []),
      ...(akimichi ? [{ id: 'akimichi-circuito', label: AKIMICHI_DRILL_TITLE }] : []),
      ...(n.id === 'choji' && c.map === 'campo' && akimichiPavilionOpen(c) ? [{ id: 'pavilhao', label: 'Perguntar pelo Pavilhão Akimichi' }] : []),
      ...(trail ? [{ id: 'akimichi-trilha', label: AKIMICHI_TRAIL.title }] : []),
      ...(familyRecord ? [{ id: 'registro-uchiha', label: 'Conversar sobre o registro da família' }] : []),
      ...relationship,
      { id: 'nao', label: 'Até mais' },
    ]);
    if (ch === 'conversar') await talkAboutRelationship(c, n.id, who);
    if (ch === 'rever-duelo') await talkAboutSparring(c, n.id, who);
    if (ch === 'luta') await spar(n);
    if (ch === 'visao' && c) await trainByakuganSight(c, who);
    if (ch === 'palmas' && c) await trainHyugaPalms(c, who);
    if (ch === 'ronda-hyuga' && c) await visitHyugaPatrol(c, who);
    if (ch === 'ronda-nara' && c) await visitNaraCrossing(c, who);
    if (ch === 'ronda-yamanaka' && c) await visitYamanakaSignal(c, who);
    if (ch === 'ronda-aburame' && c) await visitAburameScout(c, who);
    if (ch === 'horto') await say(who, ['Na Floresta de Konoha, procure a placa azul com o besouro antes da primeira bifurcação.']);
    if (ch === 'ronda-inuzuka' && c) await visitInuzukaPatrol(c, who);
    if (ch === 'canil') await say(who, ['Siga até o extremo leste da Rua da Academia, depois da floricultura. A placa com a pata indica a entrada do canil.']);
    if (ch === 'fuma' && c) await visitFumaField(c, who);
    if (ch === 'cla' && c) await trainClanTechnique(c, n.id, who);
    if (ch === 'akimichi-circuito' && c) await trainAkimichiRoll(c, who);
    if (ch === 'pavilhao') await say(who, ['Pegue a travessa ao sul do Ichiraku, na Rua da Academia. À tarde, eu acompanho o treino de carga no pátio.']);
    if (ch === 'akimichi-trilha' && c) await visitAkimichiTrail(c, who);
    if (ch === 'registro-uchiha' && c && familyRecord) {
      c.flags['uchiha-registro-sasuke'] = true;
      bond(c, 'sasuke', { respeito: 3, confianca: 2 }, 'Trouxe um registro preservado do nosso clã.');
      save();
      await say(who, ['Lembro desses postos. Nas folhas da ronda, a letra sempre mudava quando o turno virava.',
        'Guarde a cópia. Um dia, alguém vai precisar saber a ordem em que tudo aconteceu.']);
    }
    if (ch === 'katon') {
      const ready = Object.entries(JUTSUS.gokakyu.requirements)
        .every(([stat, minimum]) => c!.stats[stat as Stat] >= minimum);
      if (!ready) { await say(who, ['Primeiro desenvolva Ninjutsu e Chakra até 6. A chama precisa de controle e reserva.']); return; }
      await say(who, ['Repare no ritmo dos selos. Pratique mirando os alvos de pedra, longe das árvores.']);
      const score = await runMini(new SealsGame(6, seededRand(), 2.7));
      afterAction();
      if (score < 0.5) { await say(who, ['A chama apagou antes de sair. Podemos praticar outra vez.']); return; }
      learn(c, 'gokakyu', Math.round(20 + score * 20));
      addLog(c, 'Treinou com Sasuke e aprendeu Katon: Gōkakyū.');
      await say(who, ['A chama sustentou a forma. Use o Katon a média ou longa distância.']);
    }
    return;
  }
  if (!relationship.length) { await say(who, lines); return; }
  const choice = await say(who, lines, [...relationship, { id: 'nao', label: 'Até mais' }]);
  if (choice === 'conversar') await talkAboutRelationship(c, n.id, who);
  if (choice === 'rever-duelo') await talkAboutSparring(c, n.id, who);
}

async function shop(who: { name: string; actor: Actor }) {
  if (!c) return;
  for (;;) {
    const shipment = bridgeShipment(c);
    const ch = await say(who, [`${talk(c, 'gen')[0]} Você tem ${c.ryo} ryō.`], [
      ...Object.values(ITEMS).map((i) => ({ id: i.id, label: `${i.name} · ${i.price} ryō (tem ${c!.inventory[i.id] ?? 0})` })),
      ...(geninStage(c) ? Object.entries(GEAR).filter(([id]) => !c!.inventory[id])
        .map(([id, gear]) => ({ id, label: `${gear.name} · ${gear.price} ryō` })) : []),
      ...(canAdvanceLocalMission(c, ICHIRAKU_MISSION, 'ingredientes')
        ? [{ id: 'ichiraku', label: 'Buscar a encomenda do Ichiraku' }] : []),
      ...(canAdvanceLocalMission(c, shipment, 'mercearia') ? [{ id: 'remessa-ponte', label: 'Conferir a encomenda da ponte' }] : []),
      ...(canAdvanceLocalMission(c, RELIEF_RESUPPLY, 'guia')
        ? [{ id: 'caixa-posto', label: 'Mostrar a guia de reposição do posto' }] : []),
      { id: 'sair', label: 'Só olhando, obrigado' },
    ]);
    if (ch === 'ichiraku' && advanceLocalMission(c, ICHIRAKU_MISSION, 'ingredientes')) {
      save();
      await say(who, ['Aqui está a cebolinha que o Teuchi separou. Leve o maço assim, com as raízes úmidas.']);
      return;
    }
    if (ch === 'remessa-ponte' && advanceLocalMission(c, shipment, 'mercearia')) {
      save();
      await say(who, ['Separei arroz, sal e óleo para os trabalhadores. Aqui está o recibo com o total. Entregue a Tazuna para ele indicar a carroça.']);
      return;
    }
    if (ch === 'caixa-posto' && canAdvanceLocalMission(c, RELIEF_RESUPPLY, 'guia')) {
      const box = await say(who, ['Separei duas caixas da Torre nesta bancada. Qual delas está na sua guia?'], [
        { id: 'branca', label: 'Caixa com lacre branco' },
        { id: 'vermelha', label: 'Caixa com lacre vermelho' },
        { id: 'sair', label: 'Conferir a guia primeiro' },
      ]);
      if (box === 'vermelha') {
        await say(who, ['Essa leva as ferramentas da obra. O lacre branco marca os curativos que a equipe do posto pediu.']);
        return;
      }
      if (box === 'branca' && advanceLocalMission(c, RELIEF_RESUPPLY, 'guia')) {
        save();
        await say(who, ['É essa. Pode levar ao posto. Peça à equipe para assinar a guia quando receber a caixa.']);
      }
      return;
    }
    const gear = GEAR[ch as GearId];
    if (gear && Object.hasOwn(GEAR, ch) && geninStage(c)) {
      if (c.inventory[ch]) continue;
      if (c.ryo < gear.price) { await say(who, ['Faltou dinheiro para esse equipamento.']); continue; }
      c.ryo -= gear.price;
      c.inventory[ch] = 1;
      save();
      continue;
    }
    const item = ITEMS[ch];
    if (!item) return;
    if (c.ryo < item.price) { await say(who, ['Faltou dinheiro, jovem. Volte quando receber a mesada.']); return; }
    c.ryo -= item.price;
    c.inventory[item.id] = (c.inventory[item.id] ?? 0) + 1;
    save();
  }
}

function enterChapter(chapter: Chapter) {
  const entry = chapter.area === 'sala' ? { x: 240, y: 230 }
    : chapter.area === 'rua' ? { x: 470, y: 238 }
    : chapter.area === 'estrada' ? ROAD_ENTRY
    : chapter.area === 'vale' ? VALLEY_ENTRY
    : chapter.area === 'floresta' ? FOREST_ENTRY
    : chapter.area === 'arena' ? ARENA_ENTRY
    : chapter.area === 'suna' ? SUNA_ENTRY
    : chapter.area === 'ondas' ? VILLAGE_ENTRY : CLASSIC_ENTRY;
  const dir = chapter.area === 'arena' ? 'up' : chapter.area === 'ondas' ? 'left' : 'right';
  enterMap(chapter.area, entry.x, entry.y, dir, false);
  save();
}

async function chapterDuel(camp: Campaign, id: string, title: string, support?: { ally: string; extraFatigue: number }) {
  const ally = support?.ally ?? (camp.map === 'arena' ? '' : await chooseSupport(camp, 'Quem vai dar cobertura enquanto você segura a passagem?', 'Assumir a frente sem apoio', 'ronda', id));
  const won = await runBattle(id, title, { kind: 'missao', tactic: SUPPORT[ally]?.tactic, affinity: supportAffinity(camp, ally), extraFatigue: support?.extraFatigue });
  if (!won) {
    restoreAll(camp);
    save();
    await say(null, ['Seu time cobriu a retirada e fez os primeiros socorros. Você pode tentar de novo ou voltar a Konoha para se preparar.']);
  }
  return won === true;
}

async function playWrittenExam(camp: Campaign): Promise<boolean> {
  const examiner = { name: 'Banca Chūnin' };
  if (writtenPassed(camp)) return true;
  const start = await say(examiner, [
    `São ${WRITTEN_QUESTIONS} situações de campo. Com ${WRITTEN_PASS} acertos, a equipe avança para a floresta.`,
    'O resultado sai no fim. Se precisar sair, você pode voltar e começar a mesma prova novamente.',
  ], [{ id: 'comecar', label: 'Começar a prova' }, { id: 'depois', label: 'Fazer mais tarde' }]);
  if (start !== 'comecar') return false;
  const responses: string[] = [];
  const questions = writtenExam(camp);
  for (const [index, question] of questions.entries()) {
    const response = await say({ name: `Banca Chūnin · Questão ${index + 1}/${questions.length}` }, [question.prompt], [
      ...question.options, { id: 'sair', label: 'Sair da prova' },
    ]);
    if (response === 'sair') return false;
    responses.push(response);
  }
  const grade = gradeWrittenExam(camp, responses);
  if (!grade) return false;
  const passed = writtenPassed(camp);
  if (passed) restoreAll(camp);
  save();
  refresh();
  await say(examiner, [
    `${grade.score}/${questions.length} acertos. ${passed ? 'Sua equipe está aprovada para a Floresta da Morte.' : `A classificação exige ${WRITTEN_PASS} acertos.`}`,
    ...grade.review,
    passed ? 'Reponham o fôlego antes de atravessar o portão. Levem o pergaminho do Céu até a torre e consigam também o da Terra.'
      : 'Você pode refazer a prova quando quiser. A banca usa outra combinação de situações a cada tentativa entregue.',
  ]);
  return passed;
}

async function scoutForestRoute(camp: Campaign, route: ForestRoute) {
  const north = route === 'norte';
  const start = await say(null, north ? [
    'A passarela é firme, mas uma patrulha avista as tábuas entre as árvores. Identifique os pontos fora da linha de visão.',
    'A trilha ao sul contorna a patrulha e cruza o riacho pelas pedras.',
  ] : [
    'As pedras do vau ficam fora do alcance da patrulha, mas a corrente varia. Pratique dosar o chakra antes de pôr a equipe na água.',
    'Ao norte, a passarela é firme e tem menos lugares para se esconder.',
  ], [{ id: 'preparar', label: `Preparar a passagem · ${FOREST_ROUTES[route].label}` },
    { id: 'depois', label: 'Continuar explorando' }]);
  if (start !== 'preparar') return;
  const ally = await chooseSupport(camp, north ? 'Quem ajuda a observar a patrulha?' : 'Quem ajuda a testar os apoios no vau?', 'Preparar a passagem sozinho');
  const tactic = SUPPORT[ally]?.tactic;
  const affinity = supportAffinity(camp, ally);
  const helps = tactic === (north ? 'rastreio' : 'bloqueio');
  if (ally) {
    await say({ name: CHARACTERS[ally].name, actor: actorFor(ally) }, [
      helps
        ? north ? 'Eu acompanho a patrulha. Você terá mais tempo para ver a passagem livre.'
          : 'Vou firmar o apoio com a corda. Assim você tem mais margem para controlar o chakra.'
        : 'Fico de vigia na margem e aviso se alguém se aproximar.',
    ]);
  }
  const game = north
    ? new ObservationGame(false, seededRand(), helps ? 1.6 + affinity * 0.3 : 1.2)
    : new ChakraGame(camp.stats['Controle de chakra'] + (helps ? 3 + affinity * 2 : 0));
  game.title = north ? 'Vigia da passarela' : 'Equilíbrio no vau';
  const score = await runMini(game, true);
  if (score === null) return;
  if (!completeForestRoute(camp, route, score)) {
    await say(null, ['A equipe esperou na margem. Você pode tentar de novo aqui ou seguir até a outra passagem.']);
    return;
  }
  if (ally) bond(camp, ally, { confianca: 2 }, `Preparou comigo a passagem na Floresta da Morte.`);
  save();
  refresh();
  await say(null, [north ? 'Vocês identificaram os pontos cegos. Do outro lado da passarela há um embrulho próximo às raízes.'
    : 'A equipe encontrou um ritmo firme nas pedras. Na outra margem, a água empurrou um embrulho para a relva.']);
}

function preliminaryRival(camp: Campaign) {
  const team = teamMembers(camp);
  return ['neji', 'kiba', 'shino'].find(id => !team.includes(id))!;
}

async function playChapter(camp: Campaign, chapter: Chapter) {
  const alternate = camp.settings.fidelity !== 'fiel';
  const ask = (name: string, lines: string[], choices: { id: string; label: string }[]) =>
    say({ name, actor: STORY_SPEAKERS[name] }, lines, [...choices, { id: 'depois', label: 'Preparar primeiro' }]);
  const fight = async (name: string, lines: string[], id: string) =>
    (await ask(name, lines, [{ id: 'lutar', label: 'Entrar em combate' }])) === 'lutar'
    && await chapterDuel(camp, id, chapter.title);
  let result = 'feito';
  let debrief: { speaker: Parameters<typeof say>[0]; lines: string[] } | undefined;
  switch (chapter.id) {
    case 'barco':
      if (await ask('Tazuna', ['Vamos nos abaixar até o barco passar pela faixa de neblina. Do outro lado estão as casas da vila e a ponte que ainda precisamos terminar.'],
        [{ id: 'ir', label: 'Atravessar com a equipe' }]) !== 'ir') return;
      restoreAll(camp);
      break;
    case 'haku': {
      const options = [{ id: 'lutar', label: 'Proteger a passagem' }];
      if (alternate || camp.flags['ondas-postura'] === 'investigar') options.push({ id: 'ouvir', label: 'Mostrar a pista e conversar' });
      const choice = await ask('Haku', ['Eu vi a carroça sair da estrada. Se vocês esperam que eu entregue quem estava nela, vão ter de me dar um motivo.'], options);
      if (choice === 'ouvir') {
        result = 'poupado';
        debrief = { speaker: { name: 'Haku', actor: STORY_SPEAKERS.Haku }, lines: ['A carroça trouxe homens pagos para parar a obra. Tirem os trabalhadores da parte alta antes que eles cheguem.'] };
      } else if (choice === 'lutar' && await chapterDuel(camp, 'haku', chapter.title)) {
        result = 'combate';
        restoreAll(camp);
        debrief = { speaker: null, lines: ['Sua equipe faz uma pausa na margem e cuida dos ferimentos antes de seguir para a ponte.'] };
      }
      else return;
      break;
    }
    case 'zabuza':
      if (!await fight('Zabuza', [camp.flags['classico-haku'] === 'poupado'
        ? 'Haku me contou que vocês tiraram os trabalhadores da parte alta. Tazuna tem amigos atentos.'
        : 'Tazuna fica para trás. Se quiserem levar os trabalhadores até a margem, vão precisar passar por mim.',
        'A neblina cobre o tablado. Sua equipe abre espaço para a retirada enquanto você patrulha a frente.'], 'zabuza')) return;
      debrief = { speaker: { name: 'Tazuna', actor: TAZUNA }, lines: [
        'Quando vocês chegaram, eu só pensava em terminar a ponte. Hoje, quando vi o tablado vazio, pensei em quem voltaria para casa.',
        'Os trabalhadores querem terminar a obra juntos. Prometi mandar uma carta à Academia quando a primeira carroça passar.',
      ] };
      break;
    case 'inscricao': {
      const names = teamMembers(camp).map(id => CHARACTERS[id].name).join(' e ');
      if (await ask('Iruka', [`Tazuna escreveu. A primeira carroça cruzou a ponte levando arroz. Ele pediu que eu contasse isso a ${names || 'sua equipe'} e a você.`,
        'Na ponte, vocês tiveram que decidir quando parar e quem proteger. A inscrição de vocês para o Exame Chūnin está pronta.',
        'A prova escrita avalia decisões de liderança. Depois vocês entram na floresta com um pergaminho do Céu e precisam conseguir o da Terra para entregar os dois na torre.'],
        [{ id: 'ir', label: 'Inscrever a equipe' }]) !== 'ir') return;
      break;
    }
    case 'escrita':
      if (!await playWrittenExam(camp)) return;
      break;
    case 'ceu':
      if (await ask('Sua equipe', [forestRoute(camp) === 'norte'
        ? 'O embrulho preso nas raízes tem o selo do Céu. O cordão é da nossa bolsa, que caiu quando a patrulha passou.'
        : 'O que a corrente levou até a margem é a nossa bolsa. O selo do Céu está intacto. A equipe do Som acampou mais adiante.'],
        [{ id: 'ir', label: 'Guardar o pergaminho do Céu' }]) !== 'ir') return;
      break;
    case 'terra': {
      const options = [{ id: 'lutar', label: 'Disputar o pergaminho em duelo' }];
      if (camp.flags['chunin-floresta-reserva']) options.unshift({ id: 'trocar', label: 'Oferecer o pergaminho do Céu avulso' });
      const choice = await ask('Batedor do Som', ['Temos duas cópias do pergaminho da Terra. Nossa equipe precisa de um do Céu para chegar à torre. O que vocês têm para oferecer?'], options);
      if (choice === 'trocar') {
        result = 'troca';
        await say({ name: 'Batedor do Som', actor: STORY_SPEAKERS['Batedor do Som'] }, ['Vamos pôr os pergaminhos nas duas raízes. Confiram o selo da Terra. Depois recolhemos os dois ao mesmo tempo.']);
      } else if (choice !== 'lutar' || !await chapterDuel(camp, 'floresta', chapter.title)) return;
      break;
    }
    case 'torre': {
      const choice = await ask('Sasuke', ['A marca ainda está queimando. Orochimaru deixou um rastro em direção à mata, mas ainda temos os dois pergaminhos e a torre está logo ali.'],
        [{ id: 'ajudar', label: 'Levar Sasuke à torre com a equipe' }, { id: 'perseguir', label: 'Seguir a pista enquanto outro colega o acompanha' }]);
      if (choice === 'depois') return;
      result = choice;
      if (choice === 'ajudar') bond(camp, 'sasuke', { confianca: 8 }, 'Ajudou a chegar à torre após a marca de Orochimaru.');
      break;
    }
    case 'preliminar': {
      const rival = preliminaryRival(camp);
      if (!await fight('Banca Chūnin', [`Sua equipe entregou os dois pergaminhos. A eliminatória põe você contra ${CHARACTERS[rival].name}.`,
        'É um duelo individual. Observe a distância e pare quando houver rendição.'], rival)) return;
      restoreAll(camp);
      debrief = { speaker: null, lines: ['O posto médico da arena repõe seu fôlego antes da final. Você pode enfrentar a próxima prova agora ou voltar à vila para se preparar.'] };
      break;
    }
    case 'final': {
      const choice = await ask('Banca Chūnin', ['A final avalia o combate e sua capacidade de tomar decisões sob pressão. O que você faria se o público precisasse sair no meio do duelo?'],
        [{ id: 'lideranca', label: 'Parar o duelo e organizar a evacuação' }, { id: 'genin', label: 'Concluir o duelo para evitar confusão' }]);
      if (choice === 'depois' || !await chapterDuel(camp, 'gaara', chapter.title)) return;
      result = choice;
      break;
    }
    case 'invasao': {
      const route = invasionRoute(camp);
      if (!camp.flags['invasao-passagem-pronta']) {
        const choice = await ask('Guarda da Folha', route
          ? ['Os dois grupos ainda aguardam. Podemos mudar o caminho até a passagem estar pronta.']
          : ['O Som rompeu a linha da guarda durante a final. Há dois grupos esperando socorro, um no mercado e outro na Academia.',
            'Leve um grupo por vez até o posto de socorro ao sul da praça. A equipe médica repõe seu fôlego antes de vocês saírem.'],
        [{ id: 'evacuar', label: 'Verificar os becos laterais' }, { id: 'defender', label: 'Liberar o corredor central em combate' }]);
        if ((choice !== 'evacuar' && choice !== 'defender') || !chooseInvasionRoute(camp, choice)) return;
        if (!route) restoreAll(camp);
        save();
        refresh();
        await say({ name: 'Guarda da Folha', actor: STORY_SPEAKERS['Guarda da Folha'] }, [choice === 'evacuar'
          ? 'A travessa fica ao sul do muro leste. Procure o vigia perto da cerca. Prepare a passagem antes de chamar os moradores.'
          : 'O invasor parou na saída leste da praça. Afaste-o dali. Assim os moradores podem seguir pelo centro.']);
        return;
      }
      if (!route || !invasionReady(camp, route)) return;
      if (await ask('Guarda da Folha', [route === 'evacuar'
        ? 'Os dois grupos chegaram pelas travessas. Já mandei fechar a cerca atrás deles.'
        : 'O corredor está de novo nas mãos da Folha. Os dois grupos foram contados no posto.',
        'Um mensageiro viu Gaara seguir para a fronteira. Se quiserem acompanhá-lo, posso indicar o caminho quando estiverem prontos.'],
      [{ id: 'relatar', label: 'Entregar o relatório da evacuação' }]) !== 'relatar') return;
      result = route;
      break;
    }
    case 'gaara': {
      const options = [{ id: 'lutar', label: 'Impedir o avanço de Gaara' }];
      if (alternate) options.push({ id: 'recuar', label: 'Abrir espaço e negociar a retirada' });
      const choice = await ask('Gaara', ['Na arena todo mundo queria que eu continuasse lutando. Aqui minha equipe ficou para trás. Por que você veio até a passagem de serviço?'], options);
      if (choice === 'recuar') {
        result = 'acordo';
        debrief = { speaker: { name: 'Gaara', actor: SUNA_ACTORS['classico-gaara'] }, lines: [
          'Deixem a saída livre. Eu vou buscar minha equipe e mandar uma mensageira até vocês. Ela sabe onde a médica da Folha está parando.',
        ] };
      }
      else if (choice !== 'lutar' || !await chapterDuel(camp, 'gaara', chapter.title)) return;
      else debrief = { speaker: { name: 'Guarda da Areia', actor: SUNA_ACTORS['suna-guarda'] }, lines: [
        'A equipe dele já chegou ao portão. A passagem está livre. Vão ao posto de socorro. A enfermeira mandou avisar que tem um recado de Konoha para vocês.',
      ] };
      break;
    }
    case 'tsunade': {
      const accord = sunaLead(camp).id === 'suna-carta';
      const choice = await ask('Tsunade', [accord
        ? 'A carta da Areia diz que os dois postos vão manter a passagem aberta para os feridos de Konoha. Foi isso que vocês acertaram no portão?'
        : 'Este registro tem feridos da Folha e da Areia na mesma página. O posto só tem material para mais uma noite. O que está acontecendo em Konoha?'],
        [{ id: 'aliados', label: accord ? 'Contar como a equipe abriu a passagem' : 'Contar como a equipe levou os moradores ao abrigo' },
          { id: 'relatorio', label: 'Entregar o relatório da invasão' }]);
      if (choice === 'depois') return;
      result = choice;
      debrief = { speaker: { name: 'Tsunade', actor: SUNA_ACTORS['classico-tsunade'] }, lines: [
        accord ? 'Vou pedir que a guarda da Folha mantenha o corredor aberto do outro lado. Quero que os curandeiros possam atravessar nos dois sentidos.'
          : 'Este registro vai comigo. Quando eu chegar, o hospital da Folha vai enviar material e receber os pacientes que o posto encaminhar.',
        'Vou voltar a Konoha. Antes, levem este aviso. Dois homens com mantos escuros perguntaram pelo garoto do lámen.',
      ] };
      break;
    }
    case 'akatsuki': {
      const route = akatsukiRoute(camp);
      if (!route) return;
      const guard = { name: 'Guarda da Folha', actor: actorFor('maki') };
      const choice = await say(guard, [route === 'becos'
        ? 'Naruto já está com a ronda. Podemos tirar o pessoal do Ichiraku dali antes que os dois voltem. Diga por onde você os viu passar.'
        : 'Naruto está seguro. A ronda viu Kisame abandonar a praça. Preciso que você descreva o confronto para quem vai assumir o próximo turno.'],
      [{ id: 'relatar', label: 'Entregar o relatório' }, { id: 'depois', label: 'Entregar mais tarde' }]);
      if (choice !== 'relatar') return;
      result = route;
      debrief = { speaker: guard, lines: [route === 'becos'
        ? 'Anotado. Vamos reforçar a ronda do Ichiraku e manter a abertura da cerca livre.'
        : 'Anotado. Vou destacar outra equipe para a praça. Se ele voltar, quem estiver de guarda já vai conhecer a finta das cópias.'] };
      break;
    }
    case 'som': {
      const route = rescueRoute(camp);
      if (!route) return;
      const sensei = senseiId(camp);
      const who = { name: CHARACTERS[sensei].name, actor: actorFor(sensei) };
      const choice = await say(who, [
        route === 'norte' ? 'Vi o rastro que vocês seguiram pela passarela. Daqui para a frente só ficaram as pegadas do Sasuke.'
          : 'As pegadas que vocês seguiram no vau voltam para o rio. As do Sasuke continuam sozinhas para a cachoeira.',
        'Ainda dá para alcançar a margem. Eu aviso a retaguarda. Você decide quando seguir.',
      ], [{ id: 'seguir', label: 'Confirmar a trilha para o Vale do Fim' }, { id: 'depois', label: 'Descansar primeiro' }]);
      if (choice !== 'seguir') return;
      result = route;
      break;
    }
    case 'vale': {
      const ending = await confrontSasuke(camp, chapter.title);
      if (!ending) return;
      result = ending;
      break;
    }
  }
  if (!resolveChapter(camp, chapter.id, result)) return;
  placeNpcs();
  save();
  if (debrief) await say(debrief.speaker, debrief.lines);
  if (chapter.id === 'final') await say({ name: 'Banca Chūnin' }, [
    result === 'lideranca' ? 'Você venceu e deu uma ordem segura para a retirada do público. A banca aprovou sua promoção a Chūnin.'
      : 'Você venceu o duelo. Sua instrução deixaria o público exposto, então a banca decidiu manter sua patente Genin.',
    'Há um alarme nos portões da Academia. Sua equipe está aguardando na rua.',
  ]);
  const next = classicChapter(camp);
  if (!next) {
    enterMap('rua', 470, 238, 'down', false);
    save();
    await say(null, ['A equipe chegou de volta à Academia. Iruka espera na praça para ouvir o que aconteceu no Vale.']);
  } else if (next.area !== chapter.area) {
    const choice = await say(null, [`Próximo capítulo: ${next.title}.`],
      [{ id: 'seguir', label: 'Continuar com a equipe' }, { id: 'depois', label: 'Voltar a Konoha e continuar depois' }]);
    if (choice === 'seguir') enterChapter(next);
    else enterMap('rua', 470, 238, 'down', false);
  } else refresh();
  save();
}

async function visitValley(camp: Campaign, id: string) {
  const later = { id: 'depois', label: 'Voltar depois' };
  const witness = valleyWitness(camp);
  const who = { name: CHARACTERS[witness].name, actor: actorFor(witness) };
  if (id === VALE_LOOKOUT.id) {
    const approach = camp.flags['classico-som'] === 'norte'
      ? 'Do alto da passarela já dava para ouvir a água. Agora dá para ver o Sasuke do outro lado.'
      : camp.flags['classico-som'] === 'sul'
        ? 'As últimas pegadas vieram das pedras do vau e terminam na laje à frente. Ele está do outro lado.'
        : 'É o Sasuke, na laje do outro lado. A água cobre a margem lá embaixo. A travessia é pela pedra mais alta.';
    const choice = await say(who, [approach,
      'Vamos marcar este ponto para a volta. Se precisar recuperar o fôlego, há um abrigo perto da margem, antes da travessia.'],
    [{ id: 'olhar', label: 'Marcar o ponto de encontro' }, later]);
    if (choice !== 'olhar' || !visitValleyLookout(camp)) return;
  } else {
    const choice = await say(null, ['As pedras protegem este trecho da névoa. A equipe tem água e curativos para recuperar o fôlego antes de cruzar.'],
      [{ id: 'descansar', label: 'Recuperar vida, chakra e resistência' }, later]);
    if (choice !== 'descansar' || !restAtValley(camp)) return;
  }
  save();
  refresh();
}

async function confrontSasuke(camp: Campaign, title: string) {
  const who = { name: 'Sasuke', actor: actorFor('sasuke') };
  const later = { id: 'depois', label: 'Dar um tempo' };
  if (!camp.flags['vale-duelo']) {
    const options = [{ id: 'lutar', label: 'Enfrentar Sasuke' }, { id: 'partiu', label: 'Deixar Sasuke partir' }];
    if (canReconcile(camp)) options.unshift({ id: 'conversar', label: 'Pedir que escute você' });
    const choice = await say(who, [
      'Daqui já dá para ver onde a trilha sai da Folha. O grupo do Som disse que lá eu ia aprender a controlar a marca.',
      'Eu queria saber se consigo escolher isso por mim mesmo. O que você veio dizer?',
    ], [...options, later]);
    if (choice === 'conversar') {
      const response = await say(who, [
        camp.flags['classico-marca'] === 'ajudar'
          ? 'Na torre, você ficou por perto quando a marca queimou. Eu achei que ia precisar esconder aquilo de todo mundo.'
          : 'Faz tempo que você fala comigo sem decidir o que eu deveria sentir. Eu consigo ouvir o que tem pra dizer.',
        'Se eu voltar, quero falar na Academia antes que a guarda conte essa história por mim.',
      ], [{ id: 'voltar', label: 'Voltar juntos e ouvir Sasuke na Academia' }, later]);
      if (response === 'voltar') return 'conversou';
      return;
    }
    if (choice === 'partiu') {
      const response = await say(who, ['Vou seguir pela trilha. Diga na Academia que foi uma decisão minha.'],
        [{ id: 'confirmar', label: 'Voltar à Academia com a equipe' }, later]);
      if (response === 'confirmar') return 'partiu';
      return;
    }
    if (choice !== 'lutar' || !await chapterDuel(camp, 'sasuke', title) || !recordValleyDuel(camp)) return;
    save();
    refresh();
  }

  const faithful = camp.settings.fidelity === 'fiel';
  const answer = await say(who, [faithful
    ? 'Eu ouvi você. Mesmo depois da luta, preciso descobrir o que vou fazer longe daqui. Deixe que eu atravesse.'
    : 'Já chega. Eu vou voltar com vocês. Na Academia eu conto por que segui o grupo do Som e o que a marca está fazendo comigo.'],
  [{ id: 'confirmar', label: 'Voltar à Academia com a equipe' }, later]);
  if (answer === 'confirmar') return faithful ? 'partiu' : 'resgate';
}

async function reportValley(camp: Campaign) {
  const result = valleyEnding(camp);
  if (!result) return;
  const iruka = { name: 'Iruka', actor: actorFor('iruka') };
  const opening = result === 'conversou' ? 'Sasuke voltou ao seu lado. Quero ouvir o que vocês acertaram na margem.'
    : result === 'resgate' ? 'Sasuke chegou machucado, mas veio com vocês. Conte o que ele disse depois do duelo.'
      : camp.flags['vale-duelo'] ? 'A equipe voltou junta. Preciso saber o que Sasuke decidiu depois do duelo.'
        : 'A guarda disse que Sasuke seguiu para fora da Folha. Conte onde vocês falaram com ele pela última vez.';
  const answer = await say(iruka, [opening],
    [{ id: 'relatar', label: 'Entregar o relato do Vale' }, { id: 'depois', label: 'Entregar mais tarde' }]);
  if (answer !== 'relatar' || !turnInValleyReport(camp)) return;
  save();
  placeNpcs();
  refresh();
  const response = result === 'conversou' ? 'Vou abrir a sala. Sasuke pode contar com as próprias palavras o que aconteceu com a marca.'
    : result === 'resgate' ? 'O hospital vai ajudar com os ferimentos. Depois eu quero que Sasuke participe da conversa sobre a marca.'
      : 'Vou registrar a direção que ele tomou. A guarda assume a busca daqui em diante.';
  await say(iruka, [response, 'O relato ficou no Diário. A missão da equipe está concluída.']);
  if (result !== 'partiu') await say({ name: 'Sasuke', actor: actorFor('sasuke') }, [
    result === 'conversou' ? 'Lá na margem, eu achei que falar seria mais difícil do que ir embora. Obrigado por ter esperado.'
      : 'Quando a luta acabou, ainda dava para eu virar as costas. Voltar foi a primeira decisão que eu tomei sem ouvir a voz deles.',
    'A marca ainda está aqui. Amanhã eu volto a treinar, mas hoje vou contar tudo ao Iruka.',
  ]);
}

async function visitSuna(camp: Campaign, id: string) {
  const later = { id: 'depois', label: 'Voltar depois' };
  const contact = nextTsunadeContact(camp);
  if (contact?.id === id) {
    const who = missionSpeaker(contact.actor);
    if (contact.actor === 'jiraiya') {
      const choice = await say(who, [
        'Orochimaru sabe que Konoha precisa da Tsunade. Se chegou antes de nós, já deve ter feito uma proposta.',
        'Shizune saiu da casa de chá para buscar os registros. Vou atrás dela com você. Antes disso posso mostrar como reconhecer o chakra concentrado de um Rasengan.',
      ], [{ id: 'treinar', label: 'Treinar com Jiraiya' }, { id: 'seguir', label: 'Procurar Shizune agora' }, later]);
      if (choice === 'depois') return;
      if (choice === 'treinar') {
        await runBattle('jiraiya', 'Demonstração de Rasengan');
        restoreAll(camp);
        refresh();
      }
    } else if (contact.actor === 'shizune') {
      const choice = await say(who, [
        'A lista que vocês trouxeram bate com o que vi no posto. Kabuto ficou perto da passagem para impedir que eu levasse o registro de volta.',
        'Se a mão dele brilhar, proteja-se. Ele sabe cortar por onde seu chakra passa. Vou repor seus curativos e tirar os feridos da rua.',
      ], [{ id: 'ajudar', label: 'Ajudar Shizune a proteger os feridos' }, later]);
      if (choice !== 'ajudar') return;
      restoreAll(camp);
    } else {
      await say(missionSpeaker('orochimaru'), ['A resposta da Tsunade já demorou demais. Kabuto, cuide de quem tentar chegar até ela.']);
      await say(missionSpeaker('jiraiya'), ['Deixe o Orochimaru comigo. Enquanto Shizune leva os feridos, mantenha Kabuto longe da casa de chá.']);
      const choice = await say(who, ['Meu trabalho aqui seria mais simples se vocês tivessem seguido viagem. Posso mostrar onde sua guarda deixa o chakra exposto.'],
        [{ id: 'lutar', label: 'Conter Kabuto e proteger a passagem' }, later]);
      if (choice !== 'lutar' || !await chapterDuel(camp, 'kabuto', 'A escolha de Tsunade')) return;
      restoreAll(camp);
    }
    if (!recordTsunadeContact(camp, id)) return;
    addLog(camp, contact.actor === 'jiraiya' ? 'Busca por Tsunade · Jiraiya indicou onde encontrar Shizune.'
      : contact.actor === 'shizune' ? 'Busca por Tsunade · Shizune cuidou da equipe e avisou sobre Kabuto.'
        : 'Busca por Tsunade · A equipe conteve Kabuto, e Shizune retirou os feridos da passagem.');
    save();
    refresh();
    if (contact.actor === 'kabuto') await say(missionSpeaker('shizune'), ['O posto está seguro. A Tsunade-senpai quer ouvir o que vocês fizeram pela vila. Ela espera na casa de chá.']);
    return;
  }
  if (id === 'suna-guarda') {
    const who = { name: 'Guarda do posto oeste', actor: SUNA_ACTORS[id] };
    const report = camp.flags['classico-invasao'];
    const opening = report === 'evacuar'
      ? 'Seu relatório fala de moradores retirados pelos becos. Aqui também estamos usando as passagens laterais para levar os feridos.'
      : report === 'defender'
        ? 'O relatório diz que vocês reabriram a praça. Aqui eu preciso da mesma coisa no caminho que leva ao posto de socorro.'
        : 'A poeira trouxe gente machucada dos dois lados. Estamos reservando a rua principal para as macas.';
    if (await say(who, [opening], [
      { id: 'passagem', label: 'Combinar por onde minha equipe pode passar' }, later,
    ]) !== 'passagem' || !recordSunaGuard(camp, id)) return;
    save();
    refresh();
    await say(who, ['Podem cruzar. Contornem as casas e deixem a rua livre para as macas. A vigia da duna sabe onde Gaara parou.']);
    return;
  }
  if (id === 'suna-vigia') {
    const who = { name: 'Vigia da duna sul', actor: SUNA_ACTORS[id] };
    const choice = await say(who, ['Lá embaixo, duas trilhas saem do portão. Uma ficou coberta por areia nova. A outra tem pegadas voltando da encosta.'], [
      { id: 'areia', label: 'Examinar a areia que cobriu o caminho' },
      { id: 'pegadas', label: 'Ver para onde voltam as pegadas' }, later,
    ]);
    if (choice === 'depois' || !recordSunaGuard(camp, id)) return;
    save();
    refresh();
    await say(who, [choice === 'areia'
      ? 'A areia veio da passagem de serviço. Ele continua lá. Quando ela se fecha ao redor dele, segurem a linha. Ataquem quando ele baixar a guarda.'
      : 'São da equipe dele. Voltaram pela passagem de serviço para buscá-lo. Gaara espera ali. Se houver luta, protejam-se da investida e esperem a areia baixar.']);
    return;
  }
  const letter = id === 'suna-carta';
  const who = { name: letter ? 'Mensageira da Areia' : 'Enfermeira da fronteira', actor: SUNA_ACTORS[id] };
  const meet = await say(who, [letter
    ? 'Gaara pediu que eu entregasse isto. A carta dá passagem aos curandeiros da Folha. Tsunade está na casa de chá. Mostrem a ela o selo azul.'
    : 'A retirada trouxe feridos dos dois lados. Posso cuidar da sua equipe. Depois levem este registro à casa de chá. Tsunade passou por aqui e pediu para ver os nomes.'],
    [{ id: 'pista', label: letter ? 'Receber a carta selada' : 'Aceitar tratamento e levar o registro' }, later]);
  if (meet !== 'pista' || !recordSunaLead(camp, id)) return;
  save();
  refresh();
}

async function faceForestAmbush(camp: Campaign) {
  const sasuke = { name: 'Sasuke', actor: actorFor('sasuke') };
  await say(sasuke, ['A trilha para a torre está logo adiante. Espere. Tem alguém no meio das raízes.']);
  const choice = await say(missionSpeaker('orochimaru'), [
    'Esses pergaminhos servem para medir o que os examinadores conseguem ver. Eu vim descobrir o que você faz quando ninguém está olhando, Sasuke.',
  ], [
    { id: 'conter', label: 'Conter Orochimaru enquanto a equipe abre espaço' },
    { id: 'proteger', label: 'Cobrir Sasuke e recuar até a clareira' },
    { id: 'depois', label: 'Recuar para se preparar' },
  ]);
  if (choice === 'depois') return;
  if (choice === 'conter' && !await chapterDuel(camp, 'orochimaru', 'Emboscada na Floresta da Morte')) return;
  await say(missionSpeaker('orochimaru'), [
    choice === 'conter' ? 'Você ganhou tempo. Isso basta para atravessar a clareira.' : 'Boa retirada. Você percebeu o que precisava proteger.',
    'Antes que vão embora, Sasuke, tenho algo para deixar com você.',
  ]);
  busy = true;
  forestSealUntil = clock + 0.6;
  await new Promise(resolve => setTimeout(resolve, 660));
  busy = false;
  if (!recordForestAmbush(camp)) return;
  save();
  refresh();
  await say(sasuke, ['Ele me acertou no pescoço quando as serpentes cruzaram a trilha. Eu consigo ficar de pé. Encontre-me na entrada da torre.']);
}

async function investigateRescue(camp: Campaign, id: string) {
  const later = { id: 'depois', label: 'Voltar depois' };
  const sensei = senseiId(camp);
  const guide = rescueGuide(camp);
  const teammate = guide ? { name: CHARACTERS[guide].name, actor: actorFor(guide) } : null;
  if (id === RESCUE_BRIEFING.id) {
    const choice = await say({ name: CHARACTERS[sensei].name, actor: actorFor(sensei) }, [
      'O Quarteto saiu com Sasuke. A trilha se divide no riacho: a passarela ao norte e as pedras do vau ao sul. Procurem sinais na outra margem.',
      'Quem for com você pode ler as pistas e dar cobertura. Eu fico na retaguarda e encontro vocês na saída da floresta.',
    ], [{ id: 'formar', label: 'Organizar a busca' }, later]);
    if (choice !== 'formar') return;
    const ally = await chooseSupport(camp, 'Quem vai acompanhar você pela trilha e dar cobertura se houver combate?', 'Ir na frente sem apoio', 'ronda', 'sasuke');
    if (!formRescueTeam(camp, ally)) return;
    escortTrail = [];
    placeNpcs();
    save();
    refresh();
    return;
  }

  const fork = id === RESCUE_PATHS.norte.fork.id ? 'norte' : id === RESCUE_PATHS.sul.fork.id ? 'sul' : undefined;
  if (fork) {
    const choice = await say(teammate, [fork === 'norte'
      ? 'Tem barro fresco nos primeiros degraus da passarela. Alguém pesou na madeira e continuou para leste. Vamos conferir a margem do outro lado?'
      : 'Uma das pedras do vau saiu do lugar. Ainda tem água escorrendo para a trilha de terra do outro lado. Podemos seguir por ali.'],
    [{ id: 'cruzar', label: fork === 'norte' ? 'Cruzar pela passarela' : 'Cruzar pelas pedras do vau' }, later]);
    if (choice !== 'cruzar' || !chooseRescueRoute(camp, fork)) return;
    save();
    refresh();
    return;
  }

  const route = rescueRoute(camp);
  if (!route) return;
  if (id === RESCUE_PATHS[route].trail.id) {
    const choice = await say(teammate, [route === 'norte'
      ? 'Duas marcas pesadas seguiram pela trilha larga. Na bifurcação, uma delas parou junto a um fio preso às raízes. A sentinela deve estar adiante.'
      : 'As pegadas saem da água e viram na direção da clareira. Tem alguém da Folha abaixado na margem. Podemos falar com ela antes de avançar.'],
    [{ id: 'anotar', label: 'Confirmar a trilha do Som' }, later]);
    if (choice !== 'anotar' || !confirmRescueTrail(camp, route)) return;
    save();
    refresh();
    return;
  }

  if (id === RESCUE_PATHS[route].aid.id) {
    const north = route === 'norte';
    const who = north ? teammate : { name: 'Maki', actor: actorFor('maki') };
    const choice = await say(who, [north
      ? 'O fio tem um selo do Som. Dá para selar um eco ilusório aqui. Quando a sentinela ouvir, vai gastar fôlego verificando a outra entrada.'
      : 'Fiquei presa do lado de fora enquanto ele vigiava a trilha. Me ajude a alcançar as raízes e eu tiro a atenção dele da clareira.'],
    [{ id: 'preparar', label: north ? 'Deixar um selo ilusório' : 'Ajudar Maki a alcançar a cobertura' }, later]);
    if (choice !== 'preparar' || !prepareRescueApproach(camp, id)) return;
    save();
    refresh();
    await say(who, ['Funcionou. A sentinela gastou parte da resistência longe da clareira. É uma boa hora para chegar perto.']);
    return;
  }

  const member = nextSoundMember(camp);
  if (!member || id !== `resgate-${member.id}`) return;
  const who = member.id === 'sakon' ? { name: 'Sakon', actor: illustratedActor('sakon') } : missionSpeaker(member.id);
  const scene = SOUND_DIALOGUE[member.id];
  await say(who, [scene.opening]);
  if (member.id === 'sakon') await say(missionSpeaker('ukon'), ['Enquanto olha para ele, ninguém está guardando seu outro lado.']);
  const choice = await say(teammate, [member.warning], [{ id: 'lutar', label: `Enfrentar ${member.name}` }, later]);
  const prepared = member.id === 'jirobo' && camp.flags['resgate-preparo'];
  if (choice !== 'lutar' || !await chapterDuel(camp, member.id, `Quarteto do Som · ${rescueWins(camp) + 1}/${SOUND_FOUR.length}`,
    { ally: guide, extraFatigue: prepared ? 8 : 0 }) || !defeatSoundMember(camp, member.id)) return;
  restoreAll(camp);
  save();
  refresh();
  await say(member.id === 'sakon' ? teammate : who, [scene.after]);
  const next = nextSoundMember(camp);
  await say(teammate, [next ? `A equipe usou os suprimentos para recuperar o fôlego. ${next.name} ainda está adiante. Podemos seguir quando você estiver pronto.`
    : 'A retaguarda espera na saída leste. A partir dali, as pegadas de Sasuke seguem sozinhas para o Vale.']);
}

async function investigateAkatsuki(camp: Campaign, id: string) {
  const later = { id: 'depois', label: 'Voltar depois' };
  const naruto = { name: 'Naruto', actor: actorFor('naruto') };
  if (id === 'akatsuki-ichiraku' || id === 'akatsuki-maki') {
    const atRamen = id === 'akatsuki-ichiraku';
    const who = atRamen ? { name: 'Atendente do Ichiraku', actor: ICHIRAKU_WITNESS } : { name: 'Maki', actor: actorFor('maki') };
    const choice = await say(who, [atRamen
      ? 'Deixaram o lámen esfriar no balcão. Os dois queriam saber quando o Naruto vinha comer. Quando eu desconversei, perguntaram onde ficava a Academia.'
      : 'O sujeito com a espada fica entre a praça e o muro. A cerca ao sul tem uma abertura. Quando a ronda cobrir a esquina, a lanterna vai baixar. É o nosso sinal para atravessar.'],
    [{ id: 'anotar', label: atRamen ? 'Anotar o que perguntaram' : 'Combinar o sinal da lanterna' }, later]);
    if (choice !== 'anotar' || !recordAkatsukiClue(camp, id)) return;
  } else if (id === ITACHI_ENCOUNTER.id) {
    const itachi = missionSpeaker('itachi');
    const choice = await say(itachi, [
      'O atendente protegeu o garoto. Você devia fazer o mesmo e voltar pelo caminho que veio.',
      'Kisame, espere na praça. Vamos ver quem escolhe nos seguir.',
    ], [{ id: 'enfrentar', label: 'Ganhar tempo enfrentando Itachi' }, { id: 'sinal', label: 'Dar o sinal para o time levar Naruto' }, later]);
    if (choice === 'depois') return;
    if (choice === 'enfrentar' && !await chapterDuel(camp, 'itachi', 'O olhar de Itachi')) return;
    if (!recordItachiEncounter(camp)) return;
    restoreAll(camp);
    save();
    refresh();
    await say(missionSpeaker('jiraiya'), ['Vi os dois recuarem. O Itachi ganhou distância, mas Kisame continua na praça. Volte ao seu time e escolha como vai tirar Naruto daqui.']);
    return;
  } else if (id === AKATSUKI_BRIEFING.id) {
    const sensei = senseiId(camp);
    const choice = await say({ name: CHARACTERS[sensei].name, actor: actorFor(sensei) }, [
      'Naruto está esperando atrás das bancas. Podemos buscá-lo e passar pela cerca quando a ronda der o sinal. O posto ao sul já tem gente esperando.',
      'Se preferir passar pela praça, precisamos conter Kisame primeiro. Depois, você e Naruto cruzam pelo caminho que o time abriu.',
    ], [
      { id: 'becos', label: 'Levar Naruto pelos becos' },
      { id: 'cobertura', label: 'Abrir a praça em combate' }, later,
    ]);
    if ((choice !== 'becos' && choice !== 'cobertura') || !chooseAkatsukiRoute(camp, choice)) return;
  } else if (id === 'akatsuki-kisame') {
    const choice = await say({ name: 'Kisame', actor: KISAME_ACTOR }, [
      'Mandaram você ficar de guarda enquanto os outros somem da praça? Vamos ver quanto tempo consegue me segurar.',
    ], [{ id: 'lutar', label: 'Conter Kisame para liberar a praça' }, later]);
    if (choice !== 'lutar' || !await chapterDuel(camp, 'akatsuki', 'Cobertura na praça') || !openAkatsukiPassage(camp, 'cobertura')) return;
    save();
    refresh();
    await say({ name: 'Kisame', actor: KISAME_ACTOR }, ['Itachi já se afastou. Se eu ficar aqui, a ronda vai fechar as saídas. A gente se vê.']);
    return;
  } else if (id === NARUTO_PICKUP.id) {
    const choice = await say(naruto, [akatsukiRoute(camp) === 'becos'
      ? 'Eles estavam perguntando de mim? Tá. Eu vou junto. Na cerca a gente espera o sinal da ronda, certo?'
      : 'Então era você segurando aquele cara? Vamos antes que ele volte. Eu acompanho você até a guarda.'],
    [{ id: 'escoltar', label: 'Sair com Naruto' }, later]);
    if (choice !== 'escoltar' || !startNarutoEscort(camp)) return;
    escortTrail = [];
  } else if (id === AKATSUKI_PASSAGE.id) {
    const choice = await say(naruto, ['Olha. A lanterna acabou de subir. Qual era o sinal mesmo?'], [
      { id: 'agora', label: 'Atravessar enquanto a lanterna está no alto' },
      { id: 'esperar', label: 'Esperar a ronda baixar a lanterna' }, later,
    ]);
    if (choice === 'agora') {
      await say(naruto, ['A ronda ainda está olhando para a rua. Vamos ficar aqui até o sinal da Maki.']);
      return;
    }
    if (choice !== 'esperar' || !openAkatsukiPassage(camp, 'becos')) return;
    save();
    refresh();
    await say(naruto, ['Baixou. É agora. O posto de guarda fica adiante, do outro lado do beco.']);
    return;
  } else {
    if (!finishNarutoEscort(camp, id)) return;
    escortTrail = [];
    save();
    refresh();
    await say(naruto, ['Chegamos. Eu espero aqui com a guarda. Se perguntarem o que aconteceu, você conta como foi.']);
    return;
  }
  save();
  refresh();
}


async function investigateWaves(camp: Campaign, id: string) {
  let note: string;
  let stage: 'haku' | 'zabuza';
  let speaker: Parameters<typeof say>[0] = null;
  if (id === 'ondas-caixote' || id === 'ondas-amarra') {
    stage = 'haku';
    note = id === 'ondas-caixote' ? 'No caixote, um recibo liga a carga da carroça aos homens que querem interromper a obra.'
      : 'Uma amarra cortada e marcas recentes mostram por onde alguém desembarcou sem usar o cais principal.';
  } else {
    stage = 'zabuza';
    const who = { name: id === 'ondas-guincho' ? 'Encarregada do guincho' : 'Trabalhador da ponte', actor: WAVES_ACTORS[id] };
    speaker = who;
    if (id === 'ondas-guincho') {
      const choice = await say(who, ['O guincho está preso. A gente pode abandonar as ferramentas, mas quem está lá no tablado precisa ouvir o aviso.'],
        [{ id: 'corda', label: 'Usar a corda do guincho como sinal para a retirada' }, { id: 'depois', label: 'Verificar a ponte primeiro' }]);
      if (choice !== 'corda') return;
      note = 'O grupo do guincho puxou a corda três vezes e saiu pelo acesso de serviço.';
    } else {
      const choice = await say(who, ['A neblina cobre a passagem. Por alguns instantes ainda dá para enxergar onde o caminho está livre. Você consegue guiar a gente?'],
        [{ id: 'guiar', label: 'Identificar a passagem segura' }, { id: 'depois', label: 'Voltar depois' }]);
      if (choice !== 'guiar') return;
      const scout = teamMembers(camp).find(ally => SUPPORT[ally]?.tactic === 'rastreio' && supportAffinity(camp, ally) > 0);
      if (scout) await say({ name: CHARACTERS[scout].name, actor: actorFor(scout) }, ['Vou marcar a abertura assim que enxergar. Isso vai dar um pouco mais de tempo para você ver a passagem.']);
      const game = new ObservationGame(false, seededRand(), scout ? 1.8 : 1.2);
      game.title = 'Evacuação do tablado';
      const score = await runMini(game, true);
      if (score === null) return;
      if (score < 0.5) { await say(who, ['A neblina fechou a passagem. Vamos esperar uma abertura e tentar de novo.']); return; }
      note = 'A equipe encontrou o corredor livre na neblina e levou o grupo do tablado para terra firme.';
    }
  }
  if (recordWaveStop(camp, stage, id, note)) {
    save();
    refresh();
    await say(speaker, [note]);
  }
}

async function evacuateInvasion(camp: Campaign, id: string) {
  const route = invasionRoute(camp);
  if (!route) return;
  if (id === 'invasao-preparar') {
    if (route === 'evacuar') {
      const who = { name: 'Vigia da travessa', actor: { role: 'player', spriteId: 'vigia-travessa' } as const };
      const signal = await say(who, ['A cerca cedeu perto do muro. A abertura com uma fita verde dá no beco que seguimos até o posto.',
        'A lanterna quebrada fica do lado exposto da rua. Marque a passagem que os moradores devem usar.'], [
        { id: 'fita', label: 'Marcar a abertura com fita verde' },
        { id: 'lanterna', label: 'Marcar a saída da lanterna quebrada' },
        { id: 'depois', label: 'Voltar mais tarde' },
      ]);
      if (signal !== 'fita') {
        if (signal === 'lanterna') await say(who, ['Ali a rua fica exposta. Ninguém saiu ainda. Procure a abertura marcada com fita e tente de novo.']);
        return;
      }
    } else {
      const choice = await say({ name: 'Invasor do Som', actor: storyOpponentActor('invasao') }, ['Ninguém passa pela praça enquanto eu estiver aqui.'], [
        { id: 'lutar', label: 'Enfrentar o invasor' }, { id: 'depois', label: 'Recuar e rever a rota com a guarda' },
      ]);
      if (choice !== 'lutar' || !await chapterDuel(camp, 'invasao', 'Defesa do corredor central')) return;
    }
    if (!secureInvasionRoute(camp, route)) return;
    save();
    refresh();
    await say(null, ['Passagem pronta. Vá até o mercado ou a Academia e leve um grupo por vez ao posto de socorro.']);
    return;
  }

  const pickup = GROUP_IDS.find(group => INVASION_GROUPS[group].point.id === id);
  if (pickup) {
    const { point, checkpoint } = INVASION_GROUPS[pickup];
    const choice = await say({ name: point.label, actor: EVACUATION_ACTORS[pickup][0] }, [
      pickup === 'mercado' ? 'Fechamos as bancas e estamos juntos. Por onde vamos sair?'
        : 'Reunimos quem estava na escadaria. Estamos prontos para acompanhar você.',
      `Primeira parada · ${checkpoint[route].label}. Dali, sigam para o posto de socorro.`,
    ], [{ id: 'escoltar', label: 'Começar a escolta' }, { id: 'depois', label: 'Voltar para buscar o grupo depois' }]);
    if (choice !== 'escoltar' || !startEvacuation(camp, pickup)) return;
    escortTrail = [];
    save();
    refresh();
    return;
  }

  const group = escortGroup(camp);
  if (!group) return;
  if (id === 'invasao-baliza' && reachEvacuationCheckpoint(camp, group)) {
    save();
    refresh();
    await say({ name: INVASION_GROUPS[group].point.label }, ['Todo mundo passou pela baliza. Vamos juntos até o posto de socorro.']);
  }
  if (id === 'invasao-abrigo' && rescueEvacuationGroup(camp, group)) {
    escortTrail = [];
    save();
    refresh();
    await say({ name: 'Posto de socorro' }, [
      evacuationCount(camp) === GROUP_IDS.length
        ? 'Os dois grupos estão aqui. Entregue o relatório à guarda da praça.'
        : 'Este grupo está em segurança. O outro ainda espera pela escolta.',
    ]);
  }
}

const IORI_SPEAKER = { name: 'Iori', actor: { role: 'player', spriteId: IORI_ID } satisfies Actor };
const REN = { name: 'Ren', actor: {
  role: 'player', look: { skin: 'Oliva', hair: 'Chocolate', cut: 'Preso', coat: 'Musgo', outfit: 'Capa curta',
    trim: 'Amarelo', scarf: 'Sem cachecol' },
} satisfies Actor };
const SAYO = { name: 'Sayo', actor: {
  role: 'player', look: { skin: 'Morena', hair: 'Prateado', cut: 'Coque', coat: 'Ameixa', outfit: 'Túnica cruzada',
    trim: 'Azul-claro', scarf: 'Sem cachecol' },
} satisfies Actor };
const TOWER_RECEPTIONIST = { name: 'Aki', actor: { role: 'player', spriteId: 'aki' } satisfies Actor };
const TOWER_CLERK = { name: 'Daizen', actor: { role: 'player', spriteId: 'daizen' } satisfies Actor };
const TOWER_SENTRY = { name: 'Itsuki', actor: { role: 'player', spriteId: 'itsuki' } satisfies Actor };

function hokageSpeaker(camp: Campaign) {
  const administration = towerAdministration(camp);
  if (administration === 'hiruzen') return { name: 'Hiruzen Sarutobi', actor: { role: 'iruka', spriteId: 'hiruzen' } satisfies Actor };
  if (administration === 'tsunade') return { name: 'Tsunade', actor: illustratedActor('tsunade') };
}

function towerEntranceClosure(camp: Campaign) {
  if (towerAdministration(camp) === 'emergencia' || narutoSafety(camp) === 'escolta') {
    return 'O acesso à Torre está suspenso. A guarda está na rua dando cobertura à retirada.';
  }
}

async function enterTower(camp: Campaign) {
  const closure = towerEntranceClosure(camp);
  if (closure) {
    await say(TOWER_SENTRY, [closure]);
    return;
  }
  enterMap('torre', TOWER_ENTRY.x, TOWER_ENTRY.y, TOWER_ENTRY.dir);
}

async function readTowerArchive(camp: Campaign) {
  const reports = towerFieldArchive(camp);
  if (uchihaRecordPlacement(camp) === 'arquivo') reports.push({
    id: 'registro-uchiha', title: 'Nota de transferência · Cópia sem nomes',
    detail: 'A cópia registra a ordem da transferência e o posto Floresta. Os dados da família ficaram no envelope reservado.',
  });
  if (uzumakiArchiveStage(camp) === 'concluida') reports.push({
    id: 'registro-uzumaki', title: 'Caderno de manutenção da margem',
    detail: 'O caderno registra dois selos cedidos pelos Uzumaki à antiga patrulha. Um protegia o papel da chuva. O outro escondia as reservas durante as cheias.',
  });
  if (yamanakaSignalStage(camp) === 'concluida' && yamanakaReport(camp) === 'livro') reports.push({
    id: 'registro-yamanaka', title: 'Aviso da ronda da margem baixa',
    detail: 'O guarda encaminhou a anotação do abrigo à Torre. A equipe dos curativos recebeu a indicação da nova passagem.',
  });
  if (hozukiCisternStage(camp) === 'concluida') reports.push({
    id: 'registro-hozuki', title: 'Registro de Kiri · Três ondas',
    detail: 'Aki cotejou o cilindro com a primeira lista da ronda. O fecho é original. Dentro havia a planta do canal usado para guardar os mapas durante as cheias.',
  });
  if (chinoikeExpeditionStage(camp) === 'concluida') reports.push({
    id: 'registro-chinoike', title: 'Folha de rota · Expedição ao riacho',
    detail: 'Aki recolocou a folha original no livro de rotas. A anotação descreve os dois lacres para que outra equipe possa reconhecer o registro de treino.',
  });
  const selected = await say(TOWER_RECEPTIONIST, [reports.length
    ? 'Estas são as cópias entregues até hoje. Qual registro você quer consultar?'
    : 'Ainda não recebi nenhum relato da sua equipe. Quando concluírem uma missão, volte para consultar o registro.'],
  reports.length ? [...reports.map(report => ({ id: report.id, label: report.title })), { id: 'sair', label: 'Fechar o arquivo' }] : []);
  const report = reports.find(item => item.id === selected);
  if (report) await say(TOWER_RECEPTIONIST, [
    report.title + (report.day ? ' · Dia ' + report.day : ''),
    report.detail,
    ...(report.id === 'evacuacao' && !localMissionState(camp, RELIEF_RESUPPLY)
      ? ['O posto pediu a reposição dos curativos usados na retirada. Daizen tem a ordem no balcão.'] : []),
  ]);
}

async function visitUzumakiArchive(camp: Campaign) {
  const who = TOWER_RECEPTIONIST;
  if (offerUzumakiArchive(camp)) {
    const choice = await say(who, [
      'Esta ficha veio de um cofre usado pela antiga patrulha do rio. Ela tem a mesma espiral do registro que usamos para praticar a dissipação.',
      'O índice diz que os Uzumaki deixaram ali instruções para guardar mapas durante as cheias. Comece pelo marco da margem sul. Quero saber se o papel resistiu.',
    ], [
      { id: 'aceitar', label: 'Procurar o caderno da patrulha' },
      { id: '', label: 'Voltar mais tarde' },
    ]);
    if (choice === 'aceitar' && c === camp && startUzumakiArchive(camp)) save();
    return;
  }
  if (uzumakiArchiveStage(camp) !== 'relato' || UZUMAKI_ARCHIVE.suspended(camp)) {
    const instruction = uzumakiArchiveLabel(camp);
    if (instruction) await say(who, [instruction]);
    return;
  }
  const choice = await say(who, [
    'A capa está úmida. O papel ficou seco. Na última página há instruções para quem precisasse repetir o selo pelos desenhos. Sua família escrevia para a pessoa que assumiria a ronda depois.',
  ], [{ id: 'entregar', label: 'Entregar o caderno ao arquivo' }, { id: '', label: 'Voltar mais tarde' }]);
  if (choice !== 'entregar' || c !== camp) return;
  const reward = finishUzumakiArchive(camp);
  if (!reward) return;
  save();
  refresh();
  await say(who, [
    'Vou incluir o caderno nos relatórios da Torre. Deixe comigo o registro do que você fez para recuperar a fechadura.',
    `+${reward.xp} XP · +${UZUMAKI_REWARD.ryo} ryō · ${reward.gains ? `Fūinjutsu +${reward.gains}` : 'Progresso em Fūinjutsu'}`
      + (reward.mastery > 0 ? ` · +${reward.mastery.toFixed(1).replace('.', ',')}% de domínio do Selo de Dissipação` : ''),
  ]);
}

async function inspectUchihaClue(camp: Campaign, id: string) {
  const clue = uchihaClueSpots(camp, camp.map).find(item => item.id === id);
  if (!clue) return;
  const choice = await say(null, [...clue.inscriptions], [
    { id: 'copiar', label: 'Anotar no Diário' }, { id: '', label: 'Examinar depois' },
  ]);
  if (choice === 'copiar' && recordUchihaClue(camp, id)) {
    save();
    toast(uchihaRecordNotes(camp).length === UCHIHA_CLUES.length ? 'Registros completos. Volte à Torre.' : 'Pista anotada no Diário.');
  }
}

async function visitUchihaRecord(camp: Campaign) {
  if (woodsPatrolClosed(camp)) {
    await say(TOWER_RECEPTIONIST, ['A guarda pediu que o arquivo espere. Seus registros continuam guardados.']);
    return;
  }
  if (offerUchihaRecord(camp)) {
    const choice = await say(TOWER_RECEPTIONIST, [
      'Separando as fichas de ronda, achei uma guia com o nome da sua família. Ela menciona um posto, mas o destino sumiu da cópia.',
      'O Memorial guarda as guias originais; o abrigo da floresta tem o livro de chegada. Junte os dois registros e a gente confere a data.',
    ], [{ id: 'aceitar', label: 'Investigar o registro' }, { id: '', label: 'Voltar mais tarde' }]);
    if (choice === 'aceitar' && beginUchihaRecord(camp)) save();
    return;
  }
  if (uchihaRecordStage(camp) === 'pistas') {
    const notes = uchihaRecordNotes(camp);
    if (notes.length < UCHIHA_CLUES.length) {
      await say(TOWER_RECEPTIONIST, [uchihaRecordLabel(camp) ?? 'Reúna os dois registros.']);
      return;
    }
    const order = await say(TOWER_RECEPTIONIST, [
      ...notes.map(note => note.journal),
      'A autorização de saída veio em que momento?',
    ], [
      { id: 'antes', label: 'Na vigília anterior à nota da perda' },
      { id: 'depois', label: 'No turno em que notaram a perda' },
      { id: '', label: 'Rever depois' },
    ]);
    if (!order) return;
    if (order !== 'antes') {
      await say(TOWER_RECEPTIONIST, ['Confira a troca de tinta e a vigília assinada. A nota da perda foi escrita no turno seguinte.']);
      return;
    }
    const destination = await say(TOWER_RECEPTIONIST, ['Certo. E qual lugar corresponde ao posto três?'], [
      { id: 'distrito', label: 'A sala de registros do distrito' },
      { id: 'abrigo', label: 'O abrigo da patrulha na floresta' },
      { id: '', label: 'Rever depois' },
    ]);
    if (!destination) return;
    if (!compareUchihaRecord(camp, order, destination)) {
      await say(TOWER_RECEPTIONIST, ['A escala do abrigo explica a marca das três folhas. Compare o nome do posto no seu Diário.']);
      return;
    }
    save();
  }
  if (uchihaRecordStage(camp) === 'registro') {
    const result = await say(TOWER_RECEPTIONIST, [
      'Os dois documentos conferem. Naquela noite sua família estava fora do distrito, servindo no posto da floresta.',
      'Posso deixar tudo no envelope da sua família ou guardar uma cópia sem nomes no arquivo de rondas.',
    ], [
      { id: 'reservado', label: 'Manter todo o registro reservado' },
      { id: 'arquivo', label: 'Guardar uma cópia sem nomes no arquivo' },
      { id: '', label: 'Decidir depois' },
    ]);
    if (finishUchihaRecord(camp, result)) {
      save();
      refresh();
      await say(TOWER_RECEPTIONIST, [
        result === 'arquivo' ? 'A cópia sem nomes já pode ser consultada no arquivo.' : 'O envelope ficará sob o nome da sua família.',
        'Nos anexos da ronda há uma sequência de selos. Você pode praticá-la no Pátio do Leque, na travessa a oeste do Ichiraku, ou no posto de jutsus do Campo de Treino.',
        `+${UCHIHA_RECORD_REWARD.xp} XP · +${UCHIHA_RECORD_REWARD.ryo} ryō`,
      ]);
    }
  }
}

async function visitReliefOrder(camp: Campaign) {
  const mission = RELIEF_RESUPPLY;
  if (canAdvanceLocalMission(camp, mission, undefined)) {
    const briefing = camp.flags['classico-invasao'] === 'defender'
      ? 'Quem segurou o corredor central gastou boa parte dos curativos do posto.'
      : 'Os moradores chegaram pelos becos. A equipe do posto usou o que tinha para atender os dois grupos.';
    const decision = await say(TOWER_CLERK, [briefing, 'Leve esta guia ao Sr. Gen. O lacre branco marca a caixa de curativos. Entregue a caixa no posto e me traga o recibo.'], [
      { id: 'aceitar', label: 'Aceitar a reposição do posto' },
      { id: 'sair', label: 'Deixar para outra hora' },
    ]);
    if (decision === 'aceitar' && advanceLocalMission(camp, mission, undefined)) save();
    return true;
  }
  if (canAdvanceLocalMission(camp, mission, 'recibo')) {
    const decision = await say(TOWER_CLERK, ['O posto já confirmou o novo estoque. Com o recibo eu fecho a ordem e libero o pagamento.'], [
      { id: 'entregar', label: 'Entregar recibo do posto' },
      { id: 'sair', label: 'Voltar mais tarde' },
    ]);
    if (decision === 'entregar' && advanceLocalMission(camp, mission, 'recibo')) {
      save();
      await say(TOWER_CLERK, ['Tudo certo. A Torre pagou ' + mission.reward.ryo + ' ryō pela entrega. O posto fica com as reservas para os próximos atendimentos.']);
    }
    return true;
  }
  const state = localMissionState(camp, mission);
  if (state === 'guia' || state === 'posto') {
    const step = mission.steps.find(step => step.id === state);
    if (!step) return false;
    const status = localMissionsSuspended(camp, mission)
      ? 'A guarda precisa manter a passagem livre até a escolta chegar ao abrigo. A ordem de reposição continua registrada.'
      : step.label;
    await say(TOWER_CLERK, [status]);
    return true;
  }
  return false;
}

async function visitWoodsMentor(camp: Campaign) {
  if (!woodsMentorPresent(camp)) return;
  const who = IORI_SPEAKER;
  const step = woodsMentorship(camp);
  if (step === 'concluida') {
    await say(who, ['Se a trilha voltar a fechar, a gente recua pela outra ponte. Lembre disso nos duelos. Escolha para onde sair antes de fazer os selos.']);
    return;
  }
  if (step === 'substituicao') {
    const { name, chakraCost } = WOODS_SUBSTITUTION;
    if (camp.chakra < chakraCost || camp.actions < 1) {
      await say(who, [`A prática exige ${chakraCost} CH e uma ação da tarde. O exercício de rastros já está registrado. Volte quando puder.`]);
      return;
    }
    const choice = await say(who, [
      'Você já leu o caminho de saída. Eu vou lançar um saco de treino na sua direção. Espere ele chegar perto e troque de lugar com o tronco.',
    ], [
      { id: 'treinar', label: `Praticar ${name} (1 ação · ${chakraCost} CH)` },
      { id: 'sair', label: 'Voltar depois' },
    ]);
    if (choice !== 'treinar') return;
    const trial = new WoodsSubstitutionTrial(playerActor(), who.actor, maps.bosque.ground, calm.matches, sound => audio.sfx(sound));
    const score = await runMini(trial, true);
    if (score === null || c !== camp) return;
    const previousMastery = camp.jutsus[WOODS_SUBSTITUTION.id] ?? 0;
    const result = attemptWoodsSubstitution(camp, score);
    if (!result) return;
    if (result.nightfall) showNightfall();
    save();
    refresh();
    if (!result.passed) {
      await say(who, ['Acerte pelo menos três trocas. Observe a trajetória do saco e espere a faixa dourada. A leitura dos rastros já está registrada.']);
      return;
    }
    const mastery = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(result.mastery);
    const progress = result.learned ? `Aprendeu ${name}`
      : result.mastery > previousMastery ? `Aprimorou ${name}` : `${name} já está no domínio máximo`;
    await say(who, [
      'Troca limpa. Em duelo, prepare a substituição antes do golpe para aparecer atrás do adversário.',
      `${progress} · Domínio ${mastery}% · +${WOODS_MENTORSHIP_XP} XP`,
    ]);
    return;
  }

  const choice = await say(who, [step === 'observacao'
    ? 'Procure duas marcas de sandália seguindo para o fundo da trilha. Entre as raízes, um rastro pode até apontar de volta para onde você veio.'
    : 'Eu conheço cada curva dessa margem e ainda assim precisei que alguém viesse atrás de mim. Quer aprender o que a patrulha faz quando o caminho de volta se fecha?'], [
    { id: 'observar', label: 'Começar a leitura de rastros' },
    { id: 'sair', label: 'Agora não' },
  ]);
  if (choice !== 'observar') return;
  if (!step && !startWoodsMentorship(camp)) return;
  save();
  const exercise = new WoodsTrackingTrial(seededRand(), sound => audio.sfx(sound));
  const score = await runMini(exercise, true);
  if (score === null || c !== camp) return;
  const passed = passWoodsObservation(camp, score);
  if (passed) save();
  await say(who, [passed ? 'Você achou a saída. Quando quiser, fale comigo para praticar a substituição. Sua leitura já está registrada.'
    : 'Você precisa identificar três dos quatro rastros. Repare no bico e no calcanhar de cada marca. Pode tentar de novo.']);
}

async function visitWoodsSearch(camp: Campaign) {
  const stage = woodsSearch(camp);
  if (stage === 'relato' && !woodsPatrolClosed(camp)) {
    const decision = await say(TOWER_RECEPTIONIST, [
      'A patrulha do Campo confirmou que Iori chegou. Antes de fechar a ordem, preciso do que aconteceu entre as duas pontes.',
    ], [
      { id: 'entregar', label: 'Entregar o relatório do resgate' },
      { id: 'sair', label: 'Voltar mais tarde' },
    ]);
    if (decision === 'entregar' && finishWoodsSearch(camp)) {
      save();
      refresh();
      await say(TOWER_RECEPTIONIST, [
        'Vou manter o caminho alternativo no arquivo. Iori deixou este pergaminho de rastreio para você. Na clareira, ele dá mais tempo para estudar as pegadas.',
        `+${WOODS_SEARCH_REWARD.xp} XP · +${WOODS_SEARCH_REWARD.ryo} ryō · +${WOODS_SEARCH_REWARD.reputation} reputação`,
      ]);
    }
    return;
  }
  if (stage) {
    const instruction = woodsSearchLabel(camp);
    if (instruction) await say(TOWER_RECEPTIONIST, [instruction]);
    return;
  }
  const choice = await say(TOWER_RECEPTIONIST, [
    'Iori saiu cedo para conferir as duas pontes da Floresta de Konoha. A última anotação dele está borrada pela chuva, e já passou da hora da troca de turno.',
    'Ele leva os mapas do caminho por onde a patrulha orienta viajantes. Entre pelo oeste do Campo de Treino. Confira o barro da trilha norte e os arredores do abrigo.',
    `A Torre paga ${WOODS_SEARCH_REWARD.ryo} ryō pelo resgate, mesmo se você conseguir passar sem lutar.`,
  ], [
    { id: 'aceitar', label: 'Aceitar a busca por Iori' },
    { id: 'sair', label: 'Deixar a ordem com Aki' },
  ]);
  if (choice === 'aceitar' && startWoodsSearch(camp)) {
    save();
    await say(TOWER_RECEPTIONIST, ['Anote o que encontrar. Se os sinais apontarem para lados diferentes, volte ao mapa antes de seguir.']);
  }
}

async function investigateWoodsSearch(camp: Campaign, id: string) {
  if (!woodsSearchSpots(camp).some(spot => spot.id === id)) return;
  const clue = SEARCH_CLUES.find(item => item.id === id);
  if (clue) {
    const choice = await say(null, [clue.text, clue.question], [
      { id: 'correta', label: clue.solution },
      { id: 'errada', label: clue.alternative },
      { id: 'sair', label: 'Observar de novo depois' },
    ]);
    if (choice === 'errada') await say(null, ['Esse palpite não explica o que ficou no chão. Observe as marcas antes de registrar a pista.']);
    if (choice === 'correta' && recordSearchClue(camp, clue.id)) {
      save();
      await say(null, [woodsSearch(camp) === 'abordagem'
        ? 'As marcas vêm do norte e os mapas ficaram no abrigo. Quem saiu com pressa contornou o riacho em direção à ponte sul.'
        : 'Pista confirmada. Ainda falta conferir o outro ponto da ronda.']);
    }
    return;
  }
  if (id === SEARCH_THREAT.id) {
    const who = missionSpeaker(SABI_ID);
    const spotted = woodsSearchSpots(camp).some(spot => spot.id === SEARCH_BYPASS.id);
    const choice = await say(who, [
      'O seu companheiro largou uma bolsa com caminhos que valem dinheiro. Vou esperar ele voltar. Se está perdido, a passagem fica lá atrás.',
    ], [
      { id: 'combate', label: 'Enfrentar Sabi e abrir a trilha' },
      { id: 'desvio', label: 'Usar os rastros para despistar Sabi' },
      ...(knowsByakuganScan(camp) && !spotted ? [{ id: 'byakugan', label: `Ativar Byakugan (${BYAKUGAN_SCAN_COST} CH)` }] : []),
      { id: 'sair', label: 'Recuar e se preparar' },
    ]);
    if (choice === 'byakugan') {
      if (scoutWoodsThreat(camp)) {
        save();
        await say(null, ['O chakra de Sabi se destaca acima das pedras. A faixa baixa segue a leste, fora da vista dele. Siga até lá.']);
      } else if (camp.chakra < BYAKUGAN_SCAN_COST) await say(null, ['Seu chakra está baixo demais para sustentar a visão.']);
      return;
    }
    if (choice === 'combate') {
      const won = await runBattle(SABI_ID, 'Confronto na trilha sul', { kind: 'missao' });
      if (c !== camp) return;
      if (passWoodsThreat(camp, { kind: 'enfrentou', won: won === true })) {
        save();
        await say(who, ['Já deu. Fica com a trilha. Ouvi alguém arrastando o pé na subida, do outro lado da curva.']);
      } else {
        save();
        await say(null, ['Você recua para longe da ponte. Quando estiver pronto, tente despistar Sabi ou encare-o novamente.']);
      }
    }
    if (choice === 'desvio') {
      const game = new ObservationGame(false, seededRand(), 1.85, 'rastro');
      game.title = 'Usar a trilha falsa';
      const score = await runMini(game, true);
      if (score === null || c !== camp) return;
      const success = passWoodsThreat(camp, { kind: 'despistou', score });
      if (success) save();
      await say(null, [success
        ? 'Sabi segue suas marcas até a ponte vazia. Você tem passagem livre para procurar Iori na subida.'
        : `Sabi fica onde está. Acerte pelo menos ${Math.round(DIVERSION_PASS * 100)} pontos para fazê-lo seguir a trilha falsa.`]);
    }
    return;
  }
  if (id === SEARCH_BYPASS.id) {
    const choice = await say(null, ['As pedras cobrem toda a faixa até a curva. O fluxo de Sabi continua parado perto da ponte.'], [
      { id: 'contornar', label: 'Contornar a vigia pela faixa baixa' }, { id: '', label: 'Voltar à trilha' },
    ]);
    if (choice === 'contornar' && passWoodsThreat(camp, { kind: 'contornou' })) {
      save();
      await say(null, ['A curva ficou para trás. Na subida, você vê Iori apoiado num tronco.']);
    }
    return;
  }
  if (id === SEARCH_IORI.id) {
    const choice = await say(IORI_SPEAKER, [
      'Meu pé virou quando tentei voltar pela margem. Eu ainda consigo andar. Se você for primeiro, eu acompanho pelo lado firme da trilha.',
    ], [
      { id: 'escoltar', label: 'Escoltar Iori até o Campo de Treino' },
      { id: 'sair', label: 'Conferir o caminho antes de sair' },
    ]);
    if (choice === 'escoltar' && startWoodsEscort(camp)) {
      escortTrail = [{ x: SEARCH_IORI.x, y: SEARCH_IORI.y, dir: 'down' }];
      save();
      await say(IORI_SPEAKER, ['Vamos pela saída oeste. Quando chegarmos ao Campo, volte à Torre e diga à Aki que a ronda pode retomar amanhã.']);
    }
  }
}

async function visitHozukiCisternArchive(camp: Campaign) {
  const who = TOWER_RECEPTIONIST;
  if (offerHozukiCistern(camp)) {
    const choice = await say(who, [
      'Na lista de Kiri há uma remessa que nunca entrou no arquivo da Torre. A antiga ronda guardou o cilindro na cisterna, atrás das pedras perto da clareira. Marquei a passagem no seu mapa.',
      'Você pode alcançar o trinco pela fresta com a Hidratação Parcial ou seguir a placa de manutenção e baixar a água para entrar pela galeria. Traga o lacre intacto.',
    ], [{ id: 'aceitar', label: 'Recuperar o cilindro de Kiri' }, { id: '', label: 'Voltar mais tarde' }]);
    if (choice === 'aceitar' && c === camp && startHozukiCistern(camp)) save();
    return;
  }
  if (hozukiCisternStage(camp) !== 'relato' || HOZUKI_CISTERN.suspended(camp)) {
    const label = hozukiCisternLabel(camp);
    if (label) await say(who, [label]);
    return;
  }
  const choice = await say(who, [
    'Você manteve o lacre inteiro. Quero saber se o cilindro ficou ali desde a cheia ou se alguém o fechou depois que a água baixou. O que a marca no fecho indica?',
  ], [
    { id: 'posterior', label: 'O fecho foi refeito depois da cheia' },
    { id: 'original', label: 'O fecho já estava selado durante a cheia' },
    { id: '', label: 'Rever a anotação no Diário' },
  ]);
  if (!choice || c !== camp) return;
  const result = finishHozukiCistern(camp, choice);
  if (!result) {
    await say(who, ['Compare a marca da água com a cera intacta. Posso guardar o cilindro fechado enquanto você confere a anotação.']);
    return;
  }
  save();
  refresh();
  await say(who, [
    'A marca ficou sobre o desenho. A cheia veio depois do lacre. Vou registrar a planta do canal ao lado da lista de Kiri.',
    'Se quiser praticar a Hidratação Parcial, volte à bancada de vazão da cisterna. A planta mostra como compensar os pulsos da corrente.',
    `+${HOZUKI_CISTERN_REWARD.xp} XP · +${HOZUKI_CISTERN_REWARD.ryo} ryō · +1 reputação`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio da Hidratação Parcial` : ''),
  ]);
}

async function visitChinoikeExpedition(camp: Campaign) {
  const who = TOWER_RECEPTIONIST;
  if (offerChinoikeExpedition(camp)) {
    const choice = await say(who, [
      'A folha que falta no livro de rotas ficou sob um lacre na floresta. A expedição montou duas chapas parecidas. Só uma protege o registro original.',
      'Leia o livro na ala direita antes de sair. O Olhar Escarlate só alcança a camada interna quando o reforço perde força.',
    ], [{ id: 'aceitar', label: 'Investigar o lacre da expedição' }, { id: '', label: 'Voltar mais tarde' }]);
    if (choice === 'aceitar' && c === camp && startChinoikeExpedition(camp)) save();
    return;
  }
  if (chinoikeExpeditionStage(camp) !== 'relato' || CHINOIKE_EXPEDITION.suspended(camp)) {
    const label = chinoikeExpeditionLabel(camp);
    if (label) await say(who, [label]);
    return;
  }
  const choice = await say(who, ['A tinta combina com o restante do livro. A dobra ainda guarda o traço que usavam para indicar uma curva de volta.'], [
    { id: 'relatar', label: 'Entregar a folha a Aki' }, { id: '', label: 'Voltar mais tarde' },
  ]);
  if (choice !== 'relatar' || c !== camp) return;
  const result = finishChinoikeExpedition(camp);
  if (!result) return;
  save();
  refresh();
  await say(who, [
    'Vou devolver a folha ao livro e guardar uma cópia de consulta. Levei uma chapa de treino ao anexo, pela porta leste da Sala dos Selos. Lá você pode praticar o Olhar Escarlate outra vez.',
    `+${CHINOIKE_EXPEDITION_REWARD.xp} XP · +${CHINOIKE_EXPEDITION_REWARD.ryo} ryō · +1 reputação`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio do Olhar Escarlate` : ''),
  ]);
}

async function visitTower(camp: Campaign, id: string) {
  const administration = towerAdministration(camp);
  if (administration === 'emergencia') {
    await say(TOWER_SENTRY, ['A rua entrou em alerta. Saia pela porta sul e procure a guarda perto da Academia.']);
    return;
  }
  if (id === TOWER_RECEPTION.id) {
    const news = administration === 'hiruzen' ? 'O Terceiro está no gabinete, no fundo da sala.'
      : administration === 'interino' ? 'A guarda está cuidando dos relatórios da vila. O gabinete está vazio.'
        : 'A Quinta está no gabinete. A equipe dela está registrando os pedidos de reparo e atendimento.';
    const clan = localClanLesson(camp, 'aki');
    const family = uchihaRecordStage(camp);
    const seal = uzumakiArchiveStage(camp);
    const cylinder = hozukiCisternStage(camp);
    const expedition = chinoikeExpeditionStage(camp);
    const topic = await say(TOWER_RECEPTIONIST, ['Bem-vindo à Torre. Eu organizo as visitas e os registros da vila.'], [
      { id: 'gabinete', label: 'Perguntar pelo Hokage' },
      { id: 'ordens', label: 'Consultar o balcão de missões' },
      { id: 'arquivo', label: 'Consultar o arquivo de relatórios' },
      { id: 'sala-selos', label: 'Perguntar pela Sala dos Selos' },
      ...(kuramaRoomOpen(camp) ? [{ id: 'sala-ecos', label: 'Perguntar pela Sala dos Ecos' }] : []),
      ...(yukiRoomOpen(camp) ? [{ id: 'camara-medicoes', label: 'Perguntar pela Câmara de Medições' }] : []),
      ...(chinoikeRoomOpen(camp) ? [{ id: 'anexo-chapas', label: 'Perguntar pelo Anexo das Chapas' }] : []),
      ...(sarutobiPostOpen(camp) ? [{ id: 'posto-sarutobi', label: 'Perguntar pelo Posto Sarutobi' }] : []),
      ...(uchihaCourtyardRecord(camp) ? [{ id: 'patio-uchiha', label: 'Perguntar pelo Pátio do Leque' }] : []),
      ...(clan ? [{ id: 'cla', label: clan.title }] : []),
      ...(offerUchihaRecord(camp) || (family && family !== 'concluida') ? [{ id: 'registro-uchiha', label: UCHIHA_RECORD.title }] : []),
      ...(offerUzumakiArchive(camp) || (seal && seal !== 'concluida') ? [{ id: 'registro-uzumaki', label: UZUMAKI_ARCHIVE.title }] : []),
      ...(offerHozukiCistern(camp) || (cylinder && cylinder !== 'concluida')
        ? [{ id: 'registro-hozuki', label: HOZUKI_CISTERN.title }] : []),
      ...(offerChinoikeExpedition(camp) || (expedition && expedition !== 'concluida')
        ? [{ id: 'lacre-chinoike', label: CHINOIKE_EXPEDITION.title }] : []),
      ...(offerWoodsSearch(camp) || (woodsSearch(camp) && woodsSearch(camp) !== 'concluida')
        ? [{ id: 'busca', label: WOODS_SEARCH_TITLE }] : []),
      { id: 'sair', label: 'Voltar ao salão' },
    ]);
    if (topic === 'gabinete') await say(TOWER_RECEPTIONIST, [news]);
    if (topic === 'arquivo') await readTowerArchive(camp);
    if (topic === 'sala-selos') await say(TOWER_RECEPTIONIST, [
      'A porta com a espiral fica à esquerda da entrada. No catálogo você encontra os moldes de prática que podem sair da estante.',
      ...(sealRoomRestoration(camp) ? ['Separei uma cópia do caderno que você trouxe da margem. Pode usá-la no restauro.'] : []),
    ]);
    if (topic === 'patio-uchiha') await say(TOWER_RECEPTIONIST, ['Procure a placa com o leque, a oeste do Ichiraku. O registro da vigília fica na mesa do pátio.']);
    if (topic === 'camara-medicoes') await say(TOWER_RECEPTIONIST, ['Na Sala dos Selos, procure a porta azul-esverdeada do lado oeste. O livro de medições fica à esquerda da entrada da câmara.']);
    if (topic === 'anexo-chapas') await say(TOWER_RECEPTIONIST, ['Entre na Sala dos Selos e procure a porta de bronze do lado leste. Abra a ficha no livro de cópias.']);
    if (topic === 'sala-ecos') await say(TOWER_RECEPTIONIST, ['A porta violeta fica à esquerda da recepção, depois da porta da Sala dos Selos. Kurenai orienta a escuta à tarde.']);
    if (topic === 'posto-sarutobi') await say(TOWER_RECEPTIONIST, ['A porta à direita da entrada leva ao terraço da ronda. O livro de turnos fica ao lado do mirante.']);
    if (topic === 'cla') await trainClanTechnique(camp, 'aki', TOWER_RECEPTIONIST);
    if (topic === 'registro-uchiha') await visitUchihaRecord(camp);
    if (topic === 'registro-uzumaki') await visitUzumakiArchive(camp);
    if (topic === 'registro-hozuki') await visitHozukiCisternArchive(camp);
    if (topic === 'lacre-chinoike') await visitChinoikeExpedition(camp);
    if (topic === 'busca') await visitWoodsSearch(camp);
    if (topic === 'ordens') {
      const desk = towerMissionDesk(camp);
      const guide = desk.kind === 'oferta'
        ? 'Daizen tem a ordem de ' + desk.mission.name + ' separada para sua equipe.'
        : desk.kind === 'ativa'
          ? 'A ordem de ' + desk.assignment.mission.name + ' está no arquivo de Daizen. Ele pode consultar o que vocês já fizeram.'
          : 'Daizen é quem confere o registro da equipe. Encontre-o no balcão à direita da entrada.';
      await say(TOWER_RECEPTIONIST, [guide]);
    }
    return;
  }
  if (id === TOWER_GUARD.id) {
    const passage = await say(TOWER_SENTRY, ['Sou Itsuki. Eu cuido da passagem para o gabinete.'], [
      { id: 'gabinete', label: 'Perguntar sobre o acesso ao gabinete' },
      { id: 'rua', label: 'Perguntar pela saída' },
      { id: 'sair', label: 'Encerrar a conversa' },
    ]);
    if (passage === 'gabinete') await say(TOWER_SENTRY, [administration === 'interino'
      ? 'Aki tem as cópias dos relatórios na recepção. A guarda segue em serviço enquanto o gabinete está fechado.'
      : 'Pode seguir pelo tapete vermelho. Para falar com o Hokage, pare em frente à mesa.']);
    if (passage === 'rua') await say(TOWER_SENTRY, ['A porta ao sul do salão dá no caminho de pedra da Rua da Academia.']);
    return;
  }
  if (id === HOKAGE_AUDIENCE.id) {
    const who = hokageSpeaker(camp);
    if (!who) {
      await say(null, ['O gabinete está vazio. Há relatórios de reparos e uma lista de turnos da guarda sobre a mesa.']);
      return;
    }
    const phase = worldPhase(camp);
    if (administration === 'tsunade') {
      await say(who, [phase === 'retorno'
        ? 'A vila está voltando ao trabalho. Se ouvir algo estranho na praça, confirme com a guarda antes de tirar conclusões.'
        : 'Sua equipe já esteve em campo. Quando voltar de uma missão, diga primeiro quem precisa de cuidados. O resto do relatório pode esperar.']);
      return;
    }
    const advice = phase === 'academia'
      ? 'Aprender a fazer um Bunshin leva tempo. Fale com Iruka se tiver dificuldade e continue praticando no Campo de Treino.'
      : phase === 'graduacao'
        ? 'Agora você responde por mais gente além de si mesmo. No teste dos sinos, preste atenção em quem ficou para trás.'
        : phase === 'exame'
          ? 'Uma promoção muda a responsabilidade que você carrega. No exame, mostre que sabe quando avançar e quando trazer sua equipe de volta.'
          : 'Leia a ordem até o fim antes de sair. Quem pediu a missão pode conhecer o lugar melhor do que você. Ouça antes de decidir por onde entrar.';
    const choice = await say(who, ['Entre, ' + camp.profile.name + '. O que trouxe você à Torre?'], [
      { id: 'orientacao', label: 'Pedir orientação' },
      { id: 'missao', label: 'Perguntar sobre missões' },
      { id: 'sair', label: 'Voltar ao salão' },
    ]);
    if (choice === 'orientacao') await say(who, [advice]);
    if (choice === 'missao') await say(who, ['O balcão registra o trabalho da sua equipe. Se precisar de tempo para treinar, pode pedir que guardem a ordem para você.']);
    return;
  }

  const board = towerMissionDesk(camp);
  const who = TOWER_CLERK;
  if (board.kind === 'sem-ordem' && await visitReliefOrder(camp)) return;
  if (board.kind === 'oferta') {
    await offerMission(camp, board.offer, who);
    return;
  }
  if (board.kind === 'ativa') {
    const { offer, mission, objectives, ready } = board.assignment;
    const progress = objectives.filter(({ done }) => done).length;
    const instruction = board.paused ? 'A ordem está pausada. Posso tirá-la do arquivo se vocês quiserem voltar ao trabalho.'
      : board.reportReady ? 'Os objetivos foram conferidos. Posso registrar a entrega e pagar a recompensa aqui.'
        : ready && !mission.report ? 'As pistas estão reunidas. Leve-as ao sensei para deduzir o destino da encomenda.'
          : 'A equipe conferiu ' + progress + ' de ' + objectives.length + ' objetivos.';
    const choice = await say(who, [mission.name + '. ' + instruction], [
      ...(board.reportReady ? [{ id: 'relatar', label: 'Entregar relatório' }] : []),
      { id: 'alterar', label: board.paused ? 'Retomar missão' : 'Pausar missão' },
      { id: 'sair', label: 'Voltar ao salão' },
    ]);
    if (choice === 'relatar' && fileTowerAssignmentReport(camp, offer)) {
      placeNpcs();
      save();
      refresh();
      await say(who, ['Entrega registrada. A equipe recebeu ' + mission.reward + ' ryō. Aki já pode consultar a cópia na recepção.']);
      return;
    }
    if (choice === 'alterar' && pauseAssignment(camp, !board.paused)) {
      save();
      refresh();
      await say(who, [board.paused ? 'A ordem voltou a valer. Confiram os próximos passos no Diário.' : 'Feito. Guardei a ordem no nome da sua equipe com o progresso registrado.']);
    }
    return;
  }

  const message = {
    academia: 'As ordens são registradas por equipe. A Academia cuida da sua formação até o exame.',
    equipe: 'Sua primeira ordem será liberada depois do teste com o sensei no Campo de Treino.',
    escolta: 'Tazuna está na Rua da Academia. Procure por ele a leste da escadaria quando quiser ouvir a proposta de escolta.',
    'sem-ordem': 'Sua equipe não tem uma nova ordem de rank D. Confira no Diário o objetivo em andamento.',
  };
  if (board.kind !== 'emergencia') await say(who, [message[board.kind]]);
}


async function visitHyugaResidence(camp: Campaign, id: string) {
  if (camp.map !== 'dojo-hyuga') return;
  const access = hyugaResidenceAccess(camp);
  if (access === 'fechado') {
    await say(null, ['A guarda suspendeu as visitas. Volte à Rua da Academia pela saída sul.']);
    return;
  }
  if (id === HYUGA_FAMILY_NOTES.id) {
    if (!readHyugaFamilyNotes(camp)) return;
    save();
    await say(null, [
      'Antes da primeira aula, abrimos o papel das janelas para ver quais tábuas ainda guardam umidade. Com o tempo, cada uma fica com um som diferente.',
      'Uma anotação mais recente diz: se alguém ouvir um passo e se apressar a responder, repita a sequência devagar. O ouvido também precisa de descanso.',
    ]);
    return;
  }
  if (id === HYUGA_FLOOR_MARKS.id) {
    const status = hyugaFloorPractice(camp);
    if (status === 'trancado') return;
    const unavailable = {
      noite: 'A casa está em silêncio. Volte pela manhã ou à tarde para praticar.',
      feito: 'Você já terminou a sequência de hoje. Amanhã troco as marcas de lugar.',
      cansado: `Recupere ${HYUGA_FLOOR_COST.chakra} CH e ${HYUGA_FLOOR_COST.stamina} RES para fazer a sequência.`,
    };
    if (status !== 'livre') {
      await say(SAYO, [unavailable[status]]);
      return;
    }
    const choice = await say(SAYO, [
      'Cada par de pegadas indica onde apoiar o pé. Observe a faixa em que os dois pés apontam para o mesmo lado. Quando as marcas sumirem, indique a faixa certa.',
      `Acerte 3 de 4 para treinar Percepção e Controle de chakra. Cada tentativa completa custa ${HYUGA_FLOOR_COST.chakra} CH e ${HYUGA_FLOOR_COST.stamina} RES.`,
    ], [{ id: 'iniciar', label: 'Começar Passos no assoalho' }, { id: '', label: 'Voltar depois' }]);
    if (choice !== 'iniciar' || c !== camp) return;
    const trial = new ObservationGame(false, seededRand(), 1.6, 'rastro');
    trial.title = HYUGA_FLOOR_TITLE;
    const score = await runMini(trial, true);
    if (score === null || c !== camp) return;
    const result = completeHyugaFloorPractice(camp, score);
    if (!result) return;
    save();
    refresh();
    await say(SAYO, [result.passed ? 'Você manteve o mesmo apoio do começo ao fim. O treino de percepção e controle contou por hoje.'
      : 'Às vezes o último pé engana. Observe para onde as pontas estão viradas e tente outra vez.']);
    return;
  }
  const greeting = access === 'morador'
    ? 'A sala da família está aberta. Pode praticar no assoalho ou consultar o caderno junto às janelas.'
    : access === 'convidado'
      ? 'Tenho seu nome na lista de convidados. Pode entrar para praticar os passos. As anotações da família ficam reservadas.'
      : `A varanda recebe visitantes. Para entrar na sala de treino, desenvolva ${HYUGA_INVITATION_TRUST} de confiança com Hinata ou Neji. Converse e treine com eles quando estiverem na vila.`;
  await say(SAYO, [greeting]);
}

async function visitDojoPractice(camp: Campaign, who: { name: string; actor: Actor }) {
  if (camp.period !== 0 || !hyugaDojoOpen(camp) || !npcs.some(npc => npc.id === 'neji')) {
    await say(null, ['Neji supervisiona os exercícios pela manhã. Consulte o quadro de treinos.']);
    return;
  }
  const techniques = hyugaDojoPracticeOptions(camp);
  if (!techniques.length) {
    await say(who, [camp.profile.clan === 'Hyūga'
      ? 'Antes da sequência de precisão, aprenda a Palma do Jūken na Pedra de meditação do Campo de Treino.'
      : 'Pode observar as marcas do alvo. A prática guiada de Jūken é reservada a quem aprendeu a técnica do clã.']);
    return;
  }
  if (dojoPracticeUsed(camp)) {
    await say(who, ['Você já completou a sequência de hoje. Deixe o braço descansar e volte amanhã de manhã.']);
    return;
  }
  const kaiten = kaitenLesson(camp);
  const choice = await say(who, [
    'No alvo, observe duas marcas e repita de memória. Para praticar o giro, use a faixa dourada.',
    `Escolha a técnica que quer praticar. Cada tentativa completa custa ${HYUGA_DOJO_COST.chakra} CH e ${HYUGA_DOJO_COST.stamina} RES.`,
  ], [
    ...techniques.map(id => ({ id, label: `Praticar ${JUTSUS[id].name}` })),
    ...(kaiten ? [{ id: 'aprender-kaiten', label: 'Aprender o Kaiten com Neji' }] : []),
    { id: '', label: 'Voltar depois' },
  ]);
  if (!choice || c !== camp) return;
  if (choice === 'aprender-kaiten' && kaiten) {
    if (kaiten.missing.length) {
      await say(who, [`Para manter o giro firme, desenvolva ${kaiten.missing.join(' · ')}.`]);
      return;
    }
    if (camp.chakra < KAITEN_TRAIN_COST.chakra || camp.stamina < KAITEN_TRAIN_COST.stamina) {
      await say(who, [`Recupere ${KAITEN_TRAIN_COST.chakra} CH e ${KAITEN_TRAIN_COST.stamina} RES antes da prova.`]);
      return;
    }
    const consent = await say(who, [
      'Vou lançar sacos de treino de lados alternados. Deixe cada um chegar à faixa dourada e só então gire.',
      `Uma tentativa completa custa ${KAITEN_TRAIN_COST.chakra} CH e ${KAITEN_TRAIN_COST.stamina} RES. Acerte três dos quatro desvios.`,
    ], [{ id: 'iniciar', label: 'Começar o treino defensivo' }, { id: '', label: 'Voltar depois' }]);
    if (consent !== 'iniciar' || c !== camp) return;
    const score = await runMini(new KaitenDojoTrial(playerActor(), calm.matches), true);
    if (score === null || c !== camp) return;
    const result = learnKaitenAtDojo(camp, score);
    if (!result) return;
    save();
    refresh();
    await say(who, [result.passed
      ? 'Você manteve o chakra ao redor do corpo durante o giro. Aprendeu Oito Trigramas: Kaiten. No duelo, use quando esperar um golpe direto.'
      : 'O saco passou pela sua guarda. Use a faixa para acertar o instante do giro. Você pode tentar de novo.']);
    return;
  }
  if (camp.chakra < HYUGA_DOJO_COST.chakra || camp.stamina < HYUGA_DOJO_COST.stamina) {
    await say(who, [`Recupere ${HYUGA_DOJO_COST.chakra} CH e ${HYUGA_DOJO_COST.stamina} RES antes de treinar.`]);
    return;
  }
  const trial = choice === HYUGA_KAITEN ? new KaitenDojoTrial(playerActor(), calm.matches) : new JukenDojoTrial(seededRand(), calm.matches);
  const score = await runMini(trial, true);
  if (score === null || c !== camp) return;
  const outcome = completeDojoPractice(camp, choice, score);
  if (!outcome) return;
  save();
  refresh();
  if (choice === HYUGA_KAITEN) {
    await say(who, [outcome.passed
      ? 'Manteve o giro nos desvios. A prática conta para Taijutsu e Percepção.'
        + (outcome.mastery > 0 ? ` Domínio do Kaiten +${outcome.mastery.toFixed(1).replace('.', ',')}%.` : '')
      : 'O saco atravessou o giro. Ajuste o momento de cada desvio e tente de novo.']);
    return;
  }
  await say(who, [outcome.passed
    ? 'Manteve a ordem e a base. A prática conta para Taijutsu e Percepção.'
      + (outcome.mastery > 0 ? ` Você ganhou ${outcome.mastery.toFixed(1).replace('.', ',')}% de domínio da técnica.` : '')
    : 'Você trocou a ordem de algumas marcas. Observe as duas antes de começar. Pode tentar de novo quando estiver pronto.']);
}

function hospitalEntranceClosure(camp: Campaign) {
  const { state } = hospital(camp);
  if (state === 'reservado') return 'A ala de atendimento foi reservada para a emergência na rua. Procure a guarda para saber por onde seguir.';
  if (state !== 'aberto') return 'O atendimento do hospital terminou por hoje. A recepção abre pela manhã.';
}

async function enterHospital(camp: Campaign) {
  const closure = hospitalEntranceClosure(camp);
  if (closure) {
    await say(null, [closure]);
    return;
  }
  enterMap('hospital', HOSPITAL_ENTRY.x, HOSPITAL_ENTRY.y, HOSPITAL_ENTRY.dir);
}

const KAEDE = { name: 'Kaede', actor: { role: 'player', spriteId: 'kaede' } satisfies Actor };

async function practiceMedicalCourse(camp: Campaign) {
  const stage = medicalCourse(camp);
  if (stage === 'calibracao') {
    const choice = await say(KAEDE, [
      'Vamos conferir se o chakra aguenta um ritmo estável. Alcance ' + Math.round(MEDICAL_CALIBRATION_SCORE * 100) + ' pontos na faixa móvel.',
    ], [{ id: 'comecar', label: 'Começar a calibração médica' }, { id: 'sair', label: 'Voltar depois' }]);
    if (choice !== 'comecar') return;
    const exercise = new ChakraGame(camp.stats['Controle de chakra']);
    exercise.title = 'Calibração médica';
    const score = await runMini(exercise, true);
    if (score === null) return;
    const passed = recordMedicalCalibration(camp, score);
    if (passed) save();
    await say(KAEDE, [passed
      ? 'A calibração está aprovada. Quando quiser, volte a esta mesa para fazer a avaliação da Palma de Cura.'
      : 'O fluxo perdeu estabilidade. Você pode repetir a calibração quando estiver pronto.']);
    return;
  }
  if (stage === 'avaliacao') {
    const enough = camp.chakra >= MEDICAL_EXAM_COST;
    const choice = await say(KAEDE, [
      enough ? 'Faça os selos no ritmo da prova. A avaliação exige ' + Math.round(MEDICAL_EXAM_SCORE * 100)
        + ' pontos e usa ' + MEDICAL_EXAM_COST + ' CH se você chegar ao fim.'
        : 'A avaliação usa ' + MEDICAL_EXAM_COST + ' CH. Recupere chakra e volte para tentar.',
    ], [
      ...(enough ? [{ id: 'comecar', label: 'Começar avaliação da Palma de Cura' }] : []),
      { id: 'sair', label: 'Voltar depois' },
    ]);
    if (choice !== 'comecar') return;
    const score = await runMini(new JutsuPracticeGame(JUTSUS[MEDICAL_PALM], playerActor(), seededRand(), MEDICAL_EXAM_SCORE), true);
    if (score === null) return;
    const result = recordMedicalExam(camp, score);
    if (!result) return;
    save();
    refresh();
    await say(KAEDE, result.passed
      ? ['Você aprendeu a Palma de Cura. Use a técnica para recuperar seus PV uma vez por combate. Ela custa 9 CH e ocupa um turno.']
      : ['Quase. Sua calibração continua válida. Você pode refazer a avaliação quando tiver chakra.']);
    return;
  }
  const instruction = medicalCourseLabel(camp);
  await say(KAEDE, [stage === 'formado' ? 'A Palma de Cura já está na sua ficha. Pratique no posto de jutsus ou use em combate.'
    : instruction ?? 'Aqui fazemos exercícios de controle de chakra sob supervisão.']);
}

async function visitWoodsSupplyDesk(camp: Campaign) {
  if (woodsSupply(camp) === 'relato') {
    const answer = await say(KAEDE, [
      'Eu me lembro dessa ficha. A patrulha usava os dois cedros para repor as compressas depois das rondas. Vou voltar a aceitar a resina que já soltou da casca.',
    ], [{ id: 'entregar', label: 'Deixar a ficha com Kaede' }, { id: 'sair', label: 'Guardar para depois' }]);
    if (answer === 'entregar' && deliverWoodsSupply(camp)) {
      save();
      refresh();
      await say(KAEDE, [`Traga ${WOODS_RESIN.perCompress} porções de resina endurecida e eu preparo uma compressa para você. Há um cedro na margem norte e outro abaixo do abrigo.`,
        `+${WOODS_SUPPLY_XP} XP · +1 compressa de Kaede`]);
    }
    return;
  }
  const stock = camp.inventory[WOODS_RESIN.id] ?? 0;
  const amount = WOODS_RESIN.perCompress;
  const answer = await say(KAEDE, [
    `Você trouxe ${stock} porções de resina. Com ${amount}, posso preparar uma compressa de campo.`,
    'Pode voltar aos cedros no dia seguinte para recolher o que endureceu.',
  ], [
    ...(stock >= amount ? [{ id: 'trocar', label: `Trocar ${amount} resinas por 1 compressa` }] : []),
    { id: 'sair', label: 'Voltar ao corredor' },
  ]);
  if (answer === 'trocar' && exchangeWoodsResin(camp)) {
    save();
    toast('Compressa de Kaede guardada.');
  }
}

async function visitSenjuDelivery(camp: Campaign) {
  if (offerSenjuDelivery(camp)) {
    const choice = await say(KAEDE, [
      'A ronda do abrigo precisa de remédios. Deixei a caixa na primeira curva da trilha norte. A tira de tecido fica por baixo, para não balançar os frascos.',
      'A ponte norte é mais rápida. Na sul, as tábuas estão secas e a ronda vai poder dispensar uma compressa da reserva. Se as pernas pesarem, pare na cabeceira e faça o Segundo Fôlego.',
    ], [{ id: 'aceitar', label: 'Levar os remédios ao abrigo' }, { id: '', label: 'Voltar mais tarde' }]);
    if (choice === 'aceitar' && c === camp && startSenjuDelivery(camp)) save();
    return;
  }
  if (senjuDeliveryStage(camp) !== 'relato' || SENJU_DELIVERY.suspended(camp)) {
    const label = senjuDeliveryLabel(camp);
    if (label) await say(KAEDE, [label]);
    return;
  }
  const choice = await say(KAEDE, ['Vejo a marca da ronda no recibo. Deixe-o comigo para eu fechar a saída dos remédios.'], [
    { id: 'relatar', label: 'Entregar o recibo a Kaede' }, { id: '', label: 'Voltar mais tarde' },
  ]);
  if (choice !== 'relatar' || c !== camp) return;
  const result = finishSenjuDelivery(camp);
  if (!result) return;
  save();
  refresh();
  await say(KAEDE, [
    result.reputation ? 'Os remédios chegaram antes da troca de plantão. Vou registrar a entrega rápida.'
      : 'Os frascos chegaram firmes e a ronda guardou uma compressa para você. Está na sua bolsa.',
    'Com esse recibo, você também pode cuidar dos pedidos da reserva da ronda no anexo, pela porta verde do corredor leste.',
    `+${SENJU_DELIVERY_REWARD.xp} XP · +${SENJU_DELIVERY_REWARD.ryo} ryō · ${result.reputation ? '+1 reputação' : '+1 compressa de Kaede'}`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio do Segundo Fôlego` : ''),
  ]);
}

async function visitKaguyaRescue(camp: Campaign) {
  if (offerKaguyaRescue(camp)) {
    const choice = await say(KAEDE, [
      'A chuva soltou a armação da maca velha da ronda. Ela ficou presa no suporte perto da ponte sul. Precisamos da maca de volta antes da próxima patrulha.',
      'Você pode usar a espora como apoio curto ou buscar a corda e a cunha da ronda. Se o braço estiver doendo ou faltar fôlego, use as ferramentas.',
    ], [{ id: 'aceitar', label: 'Buscar a maca da ronda' }, { id: '', label: 'Voltar mais tarde' }]);
    if (choice === 'aceitar' && c === camp && startKaguyaRescue(camp)) save();
    return;
  }
  const method = kaguyaRescueMethod(camp);
  if (kaguyaRescueStage(camp) !== 'relato' || KAGUYA_RESCUE.suspended(camp) || !method) {
    const label = kaguyaRescueLabel(camp);
    if (label) await say(KAEDE, [label]);
    return;
  }
  const choice = await say(KAEDE, [method === 'espora'
    ? 'Vou conferir o antebraço. Usar a espora como apoio exigiu força sem perder o controle da ponta.'
    : 'A armação chegou inteira. Apoiar com a cunha antes de tensionar a corda poupou o braço e a madeira.'], [
    { id: 'relatar', label: 'Entregar a maca a Kaede' }, { id: '', label: 'Voltar mais tarde' },
  ]);
  if (choice !== 'relatar' || c !== camp) return;
  const result = finishKaguyaRescue(camp);
  if (!result) return;
  save();
  refresh();
  await say(KAEDE, [
    'A próxima ronda já pode levar a maca. Guarde esta compressa para quando precisar.',
    'Se quiser praticar a espora como escora, use a maca de treino na Sala de Resgate, à esquerda da recepção.',
    `+${KAGUYA_BRACE_REWARD.xp} XP · +${KAGUYA_BRACE_REWARD.ryo} ryō · +1 compressa de Kaede`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio da Espora Óssea` : ''),
  ]);
}

async function visitHospital(camp: Campaign, id: string) {
  if (hospital(camp).state !== 'aberto') {
    await say(null, ['A ala está sem atendimento agora. A porta ao sul leva de volta à Rua da Academia.']);
    return;
  }
  const step = firstCare(camp);
  if (id === HOSPITAL_PATIENT.id) {
    if (step !== 'observacao') {
      await say(null, [step ? 'A equipe está deixando o morador descansar.' : 'Os leitos de observação ficam nesta ala.']);
      return;
    }
    const who = { name: 'Morador', actor: illustratedActor('morador-academia') };
    const answer = await say(who, [
      'Depois de correr até o abrigo, até o jutsu mais simples saía aos trancos. A Kaede disse pra eu descansar.',
      'Se for praticar na mesa, me diga depois como é manter o chakra firme quando a faixa se mexe.',
    ], [{ id: 'ouvir', label: 'Registrar o relato para Kaede' }, { id: 'sair', label: 'Deixar o morador descansar' }]);
    if (answer === 'ouvir' && hearHospitalPatient(camp)) save();
    return;
  }
  if (id === HOSPITAL_TABLE.id) {
    if (step === 'observacao') {
      await say(KAEDE, ['Antes do exercício, escute o morador da ala de observação.']);
      return;
    }
    if (step !== 'pratica') { await practiceMedicalCourse(camp); return; }
    const choice = await say(KAEDE, ['Mantenha seu chakra dentro da faixa móvel. O exercício é só controle, sem aplicar técnica no paciente.'], [
      { id: 'comecar', label: 'Começar o exercício' },
      { id: 'sair', label: 'Voltar depois' },
    ]);
    if (choice !== 'comecar') return;
    const exercise = new ChakraGame(camp.stats['Controle de chakra']);
    exercise.title = 'Prática de Primeiros Cuidados';
    const score = await runMini(exercise, true);
    if (score === null) return;
    const passed = recordHospitalPractice(camp, score);
    if (passed) save();
    await say(KAEDE, [passed
      ? 'O fluxo se manteve estável. Volte à recepção para eu registrar o exercício.'
      : 'O chakra escapou da faixa vezes demais. Pode repetir o exercício quando estiver pronto.']);
    return;
  }

  const treatment = hospitalCare(camp);
  const effects = treatment
    ? [treatment.hp ? '+' + treatment.hp + ' PV' : '', treatment.chakra ? '+' + treatment.chakra + ' CH' : ''].filter(Boolean).join(' · ')
    : '';
  const course = medicalCourse(camp);
  const supply = woodsSupply(camp);
  const clan = localClanLesson(camp, 'kaede');
  const senjuStage = senjuDeliveryStage(camp);
  const kaguyaStage = kaguyaRescueStage(camp);
  const annex = senjuAnnexTrial(camp);
  const options = [
    ...(effects ? [{ id: 'atender', label: 'Receber atendimento gratuito (' + effects + ')' }] : []),
    ...(annex?.step === 'entregar' ? [{ id: 'entrega-anexo', label: 'Entregar o volume do anexo' }] : []),
    ...(senjuAnnexOpen(camp) ? [{ id: 'anexo', label: 'Perguntar pelo Anexo Senju' }] : []),
    ...(kaguyaRoomOpen(camp) ? [{ id: 'sala-resgate', label: 'Perguntar pela Sala de Resgate' }] : []),
    ...(canStartFirstCare(camp) ? [{ id: 'aceitar', label: 'Ajudar em Primeiros Cuidados' }] : []),
    ...(step === 'retorno' ? [{ id: 'entregar', label: 'Entregar o relato do exercício' }] : []),
    ...(course !== 'indisponivel' && course !== 'formado' ? [{ id: 'formacao', label: 'Conversar sobre a formação médica' }] : []),
    ...(step === 'observacao' || step === 'pratica' ? [{ id: 'orientar', label: 'Relembrar a próxima tarefa' }] : []),
    ...(canStartHerbMission(camp) ? [{ id: 'canteiro', label: 'Ajudar em ' + HERB_MISSION }] : []),
    ...(herbMission(camp) === 'entrega' ? [{ id: 'amostras', label: 'Entregar as amostras da floresta' }] : []),
    ...(supply === 'relato' ? [{ id: 'reserva', label: 'Mostrar a ficha da reserva' }] : []),
    ...(supply === 'concluida' ? [{ id: 'reserva', label: 'Preparar compressas com resina' }] : []),
    ...(clan ? [{ id: 'cla', label: clan.title }] : []),
    ...(offerSenjuDelivery(camp) || (senjuStage && senjuStage !== 'concluida')
      ? [{ id: 'senju', label: SENJU_DELIVERY.title }] : []),
    ...(offerKaguyaRescue(camp) || (kaguyaStage && kaguyaStage !== 'concluida')
      ? [{ id: 'kaguya', label: KAGUYA_RESCUE.title }] : []),
    { id: 'sair', label: 'Voltar ao corredor' },
  ];
  const line = villageCareUsed(camp) ? 'Seu atendimento gratuito de hoje já foi registrado na vila.'
    : effects ? 'Eu sou Kaede, do plantão. Posso cuidar do seu ferimento e conferir seu chakra.'
      : 'Eu sou Kaede, do plantão. Se precisar de atendimento, estou na recepção.';
  const answer = await say(KAEDE, [line], options);
  if (answer === 'entrega-anexo') { await deliverSenjuAnnex(camp); return; }
  if (answer === 'sala-resgate') {
    await say(KAEDE, ['A porta com a placa de maca fica à esquerda da recepção. A sala tem uma bancada de escoramento e um suporte de entrega.']);
    return;
  }
  if (answer === 'anexo') {
    await say(KAEDE, ['A porta verde no corredor leste leva ao anexo. Leia o livro de reposição para saber o que o plantão pediu.']);
    return;
  }
  if (answer === 'kaguya') { await visitKaguyaRescue(camp); return; }
  if (answer === 'senju') { await visitSenjuDelivery(camp); return; }
  if (answer === 'cla') { await trainClanTechnique(camp, 'kaede', KAEDE); return; }
  if (answer === 'canteiro') { await offerWoodsHerbs(camp); return; }
  if (answer === 'reserva') { await visitWoodsSupplyDesk(camp); return; }
  if (answer === 'amostras' && finishHerbMission(camp)) {
    save();
    refresh();
    await say(KAEDE, ['As duas amostras estão intactas. Vou replantar ao lado da janela para que a próxima chuva não carregue tudo.',
      '+55 XP · +40 ryō · 2 compressas de Kaede']);
    return;
  }
  if (answer === 'atender' && receiveHospitalCare(camp)) {
    save();
    refresh();
    await say(KAEDE, ['Pronto. Se precisar de outro atendimento, volte amanhã.']);
  }
  if (answer === 'aceitar' && startFirstCare(camp)) {
    save();
    await say(KAEDE, ['Vamos começar escutando. Fale com o morador na ala oeste. Depois eu te espero na mesa de controle, do outro lado do corredor.']);
  }
  if (answer === 'orientar' && step) await say(KAEDE, [firstCareLabel(step)]);
  if (answer === 'formacao') {
    if (course === 'inscricao') {
      const decision = await say(KAEDE, ['Podemos ensinar a Palma de Cura. Primeiro você faz a calibração, depois os selos da técnica. As duas provas são na mesa de controle.'], [
        { id: 'inscrever', label: 'Iniciar formação médica' },
        { id: 'sair', label: 'Decidir mais tarde' },
      ]);
      if (decision === 'inscrever' && enrollMedicalCourse(camp)) {
        save();
        await say(KAEDE, ['Inscrição registrada. Comece pela calibração na mesa da ala leste.']);
      }
    } else {
      const instruction = medicalCourseLabel(camp);
      if (instruction) await say(KAEDE, [instruction]);
    }
  }
  if (answer === 'entregar') {
    const reward = finishFirstCare(camp);
    if (!reward) return;
    save();
    refresh();
    await say(KAEDE, [
      'Registrei o que você observou e como controlou o chakra. Pode voltar a treinar com essa mesma atenção.',
      '+' + reward.xp + ' XP · ' + (reward.controlPoints ? 'Controle de chakra +' + reward.controlPoints : 'Progresso em Controle de chakra'),
    ]);
  }
}

async function visitReliefPost(camp: Campaign) {
  const post = reliefPost(camp);
  if (!post || post.state === 'reservado') return;
  if (post.state === 'fechado') {
    await say(null, ['O posto de socorro fechou por hoje. A equipe abre os estoques pela manhã.']);
    return;
  }
  const who = post.shizune ? { name: 'Shizune', actor: illustratedActor('shizune') }
    : { name: 'Equipe de socorro', actor: illustratedActor('moradora-academia') };
  if (canAdvanceLocalMission(camp, RELIEF_RESUPPLY, 'posto')) {
    const decision = await say(who, ['É a caixa do Sr. Gen? Estávamos esperando essa reposição.'], [
      { id: 'entregar', label: 'Entregar caixa de curativos' },
      { id: 'atendimento', label: 'Pedir atendimento' },
      { id: 'sair', label: 'Voltar depois' },
    ]);
    if (decision === 'entregar' && deliverReliefSupplies(camp)) {
      save();
      refresh();
      await say(who, ['Já coloquei os curativos na reserva. Agora o atendimento recupera mais PV. Aqui está o recibo para Daizen.']);
      return;
    }
    if (decision !== 'atendimento') return;
  }
  if (post.state === 'atendido') {
    await say(who, ['Você já recebeu cuidados hoje. O atendimento gratuito vale para toda a vila. Volte amanhã se precisar.']);
    return;
  }
  const treatment = reliefTreatment(camp);
  if (!treatment || treatment.hp + treatment.chakra === 0) {
    await say(who, [post.shizune ? 'Você está em condições de seguir. Se precisar de novos cuidados, procure o posto.'
      : 'Você veio inteiro. Por enquanto o posto faz curativos e cuida de quem se machucou.']);
    return;
  }
  const effects = [treatment.hp ? `+${treatment.hp} PV` : '', treatment.chakra ? `+${treatment.chakra} CH` : ''].filter(Boolean).join(' · ');
  const decision = await say(who, [post.shizune
    ? 'Voltei com Tsunade. Estou atendendo até mais tarde para quem chega quando a rua já escureceu.'
    : 'Mantivemos este posto aberto depois da evacuação. Sente um pouco e eu faço um curativo.'], [
    { id: 'aceitar', label: `Receber atendimento gratuito (${effects})` },
    { id: 'depois', label: 'Voltar depois' },
  ]);
  if (decision !== 'aceitar' || !receiveReliefTreatment(camp)) return;
  save();
  refresh();
  await say(who, ['Pronto. Se precisar de outro atendimento, pode voltar amanhã.']);
}

async function visitCisternFlow(camp: Campaign, id: string) {
  const trial = cisternFlowTrial(camp);
  if (id === CISTERN_FLOW_RACK.id) {
    if (trial) {
      const cost = CISTERN_FLOW_COSTS[trial.mode];
      const ready = trial.aligned && cisternFlowOpen(camp) && camp.chakra >= cost.chakra && camp.stamina >= cost.stamina;
      const text = ready ? 'A vazão está estável. Registre a medição na ficha da bancada.'
        : trial.aligned ? 'A ficha está pronta. Para registrá-la, volte à tarde com uma ação e o recurso do exercício.'
          : 'A ficha está aberta. Siga para os canais de teste na extremidade leste da câmara.';
      const action = await say(null, [text], [
        ...(ready ? [{ id: 'registrar', label: 'Registrar o exercício (1 ação)' }] : []),
        { id: 'parar', label: 'Interromper o exercício' }, { id: '', label: 'Voltar à cisterna' },
      ]);
      if (c !== camp) return;
      if (action === 'parar' && stopCisternFlow(camp)) { save(); refresh(); }
      if (action !== 'registrar') return;
      const result = finishCisternFlow(camp);
      if (!result) return;
      if (trial.mode === 'fluidez') {
        cisternHydrationAt = clock;
        audio.sfx('chakra');
      }
      if (result.nightfall) showNightfall();
      save(); refresh();
      toast(trial.mode === 'fluidez' ? 'Vazão estável · Controle de chakra e Hidratação Parcial' : 'Vazão estável · Treino de Percepção');
      return;
    }
    if (!cisternFlowOpen(camp)) {
      await say(null, ['A ficha de manutenção permite o exercício à tarde, depois das primeiras missões Genin, com a patrulha aberta e uma ação disponível.']);
      return;
    }
    if (cisternFlowDone(camp)) { await say(null, ['Você já registrou a vazão hoje. Volte em outra tarde.']); return; }
    const choice = await say(null, [
      'A água de teste circula nos tubos laterais, mesmo quando a galeria está alagada. Confira a vazão nos canais e depois volte à bancada.',
      'A ação e o recurso são descontados ao registrar o exercício.',
    ], [
      { id: 'leitura', label: `Medir a vazão (${CISTERN_FLOW_COSTS.leitura.stamina} RES)` },
      ...(cisternFlowAdvanced(camp) ? [{ id: 'fluidez', label: `Praticar Hidratação Parcial (${CISTERN_FLOW_COSTS.fluidez.chakra} CH)` }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (c !== camp || (choice !== 'leitura' && choice !== 'fluidez')) return;
    if (!startCisternFlow(camp, choice)) {
      const { chakra, stamina } = CISTERN_FLOW_COSTS[choice];
      await say(null, [`Recupere ${chakra ? `${chakra} CH` : `${stamina} RES`} antes de iniciar.`]);
      return;
    }
    save(); refresh();
    toast('Ficha aberta · Vá aos canais de teste');
    return;
  }

  if (!trial || trial.aligned || !cisternFlowOpen(camp)) {
    await say(null, [trial?.aligned ? 'A corrente já está estável. Volte à bancada para registrar.'
      : trial ? 'A manutenção está pausada. Volte à tarde, quando a patrulha liberar a câmara.'
        : 'Abra uma ficha na bancada antes de mexer nos canais.']);
    return;
  }
  const choice = await say(null, [trial.mode === 'fluidez'
    ? 'Leia a largura da corrente. Quando vier um pulso de subida, use uma faixa acima. No recuo, use uma abaixo.'
    : 'Leia a altura no visor. Escolha o canal estreito para vazão baixa, médio para vazão média e largo para vazão alta.',
  ], [{ id: 'medir', label: 'Ler os canais' }, { id: '', label: 'Voltar depois' }]);
  if (choice !== 'medir' || c !== camp) return;
  const exercise = new CisternFlowTrial(trial.readings, calm.matches);
  const score = await runMini(exercise, true);
  if (score === null || c !== camp) return;
  if (score !== 1 || !alignCisternFlow(camp, exercise.answers)) {
    await say(null, ['O canal não acompanhou a corrente. Recomece a leitura quando estiver pronto.']);
    return;
  }
  save(); refresh();
  toast('Corrente estabilizada · Registre na bancada');
}

async function visitCistern(camp: Campaign, id: string) {
  if (id === CISTERN_FLOW_RACK.id || id === CISTERN_FLOW_WEIR.id) { await visitCisternFlow(camp, id); return; }
  if (hozukiCisternSpots(camp, camp.map).some(spot => spot.id === id)) {
    const slit = id === HOZUKI_SLIT.id;
    const ready = !slit || camp.chakra >= HOZUKI_CISTERN_COST;
    const choice = await say(null, [
      slit ? 'Atrás da fresta há um trinco de bronze. Com a Hidratação Parcial, você consegue alcançar o trinco e puxar o cilindro sem soltar o lacre.'
        : 'A água baixou. Agora dá para alcançar o mesmo cilindro pelo lado seco do nicho.',
      ...(ready ? [] : [`A técnica exige ${HOZUKI_CISTERN_COST} CH. A placa de manutenção mostra como baixar a água.`]),
    ], [
      ...(ready ? [{ id: 'recuperar', label: slit ? `Usar Hidratação Parcial (${HOZUKI_CISTERN_COST} CH)` : 'Retirar o cilindro pelo nicho' }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice !== 'recuperar' || c !== camp || !recoverHozukiCylinder(camp, id)) return;
    if (slit) { cisternHydrationAt = clock; audio.sfx('chakra'); }
    save();
    refresh();
    await say(null, [HOZUKI_CYLINDER_NOTE, 'A anotação ficou no Diário. Leve o cilindro a Aki, na Torre do Hokage.']);
    return;
  }
  switch (id) {
    case CISTERN_TABLET.id:
      await say(null, ['A placa tem marcas de enchente. O desenho mostra por onde a água saía antes de entrar na galeria.',
        'A inscrição ainda dá para ler. “Abra a comporta de alívio a oeste. Só depois gire o volante a leste.”']);
      return;
    case CISTERN_DRAIN.id: {
      if (cisternDrainOpen(camp)) {
        await say(null, ['A comporta de alívio está aberta. A água já tem para onde escoar.']);
        return;
      }
      const choice = await say(null, ['Uma haste de bronze controla a comporta. Pelo vão, você vê um canal estreito que desce sob a rocha.'], [
        { id: 'abrir', label: 'Abrir a comporta de alívio' }, { id: 'sair', label: 'Deixar como está' },
      ]);
      if (choice === 'abrir' && openCisternDrain(camp)) {
        save();
        toast('A água começou a correr pelo canal de alívio.');
      }
      return;
    }
    case CISTERN_WHEEL.id: {
      if (cisternDrained(camp) || !cisternDrainOpen(camp)) {
        await say(null, [cisternDrained(camp) ? 'O volante está travado na posição de galeria aberta.'
          : 'O volante mal cede. A pressão só alivia com a comporta oeste aberta.']);
        return;
      }
      const choice = await say(null, ['Agora o volante gira. As engrenagens sacodem sob o peso da água.'], [
        { id: 'girar', label: 'Girar o volante devagar' }, { id: 'sair', label: 'Voltar depois' },
      ]);
      if (choice === 'girar' && lowerCisternWater(camp)) {
        maps.cisterna = cisternMaps.dry;
        audio.sfx('impact');
        save();
        toast('O nível baixou e revelou os degraus de pedra.');
      }
      return;
    }
    case CISTERN_RECORD.id: {
      const note = '“Na cheia, fechem a ponte mais baixa. Guardem as lanternas na galeria seca e orientem os viajantes pela margem alta.”';
      if (cisternRecordRead(camp)) { await say(null, [note]); return; }
      const choice = await say(null, ['O papel está preso sob uma pedra lisa. A patrulha anotava aqui quais caminhos ficavam perigosos depois da chuva.',
        note], [{ id: 'registrar', label: 'Copiar o registro da patrulha' }, { id: 'sair', label: 'Deixar o registro na prateleira' }]);
      if (choice === 'registrar' && readCisternRecord(camp)) {
        save();
        toast(`Registro copiado · +${CISTERN_RECORD_XP} XP`);
      }
      return;
    }
    case CISTERN_REST.id: {
      const amount = cisternRestAmount(camp);
      if (!amount) {
        await say(null, [cisternRestUsed(camp) ? 'Você já descansou neste banco hoje.' : 'Você ainda está com o fôlego cheio.']);
        return;
      }
      const choice = await say(null, ['O banco fica acima da linha da última cheia. Aqui dá para sentar e recuperar o fôlego.'], [
        { id: 'descansar', label: `Descansar (+${amount} RES)` }, { id: 'sair', label: 'Continuar explorando' },
      ]);
      if (choice === 'descansar' && restInCistern(camp)) { save(); toast(`+${amount} RES`); }
    }
  }
}

async function inspectHyugaPatrolSpot(camp: Campaign, id: string) {
  if (camp.map !== 'bosque' || !hyugaPatrolSpots(camp).some(spot => spot.id === id)) return;
  const lookout = HYUGA_LOOKOUTS.find(spot => spot.id === id);
  if (lookout) {
    const choice = await say(null, [lookout.briefing], [
      { id: 'ler', label: `Ativar Byakugan (${BYAKUGAN_SCAN_COST} CH)` },
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice !== 'ler' || c !== camp) return;
    if (camp.chakra < BYAKUGAN_SCAN_COST) {
      await say(null, ['Recupere chakra antes de tentar ler o sinal.']);
      return;
    }
    const exercise = new ObservationGame(false, seededRand(), 2, lookout.exercise);
    exercise.title = lookout.label;
    const score = await runMini(exercise, true);
    if (score === null || c !== camp) return;
    const result = attemptHyugaScan(camp, id, score);
    if (!result) return;
    save();
    refresh();
    const haveBothNotes = hyugaPatrolNotes(camp).length === HYUGA_LOOKOUTS.length;
    await say(null, result.passed
      ? [lookout.evidence, ...(haveBothNotes ? ['Os dois sinais apontam para a mesma curva. O selo atrás da pedra apareceu no mapa.'] : [])]
      : ['Você perdeu o sinal na neblina. Acerte três das quatro passagens na próxima tentativa.']);
    return;
  }

  if (id !== HYUGA_WARD.id) return;
  const choice = await say(null, [
    'Dois nós vibram atrás da pedra. Um sustenta a luz. O outro cruza a passagem da patrulha.',
  ], [
    { id: 'luz', label: 'Soltar o nó que alimenta a lanterna' },
    { id: 'desvio', label: 'Interromper o desvio do nó baixo' },
    { id: '', label: 'Rever as anotações depois' },
  ]);
  if (!choice || c !== camp) return;
  if (releaseHyugaWard(camp, choice)) {
    save();
    refresh();
    await say(null, ['O fio que cruzava a trilha se apaga. A luz da lanterna alcança a curva. Volte a Hinata.']);
  } else {
    await say(null, ['A luz enfraquece e você solta o nó antes que ela apague. Revise as anotações no Diário e tente de novo.']);
  }
}

async function inspectUzumakiArchiveSpot(camp: Campaign, id: string) {
  if (!uzumakiArchiveSpots(camp, camp.map).some(spot => spot.id === id)) return;
  if (id === UZUMAKI_MARK.id) {
    const choice = await say(null, [UZUMAKI_NOTE], [
      { id: 'ler', label: 'Copiar a inscrição no Diário' },
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'ler' && c === camp && readUzumakiMark(camp)) {
      save();
      toast('Inscrição anotada. Procure o fecho na margem leste.');
    }
    return;
  }
  if (id === UZUMAKI_CHEST.id) {
    const choice = await say(null, ['O cofre apareceu inteiro. O fecho agora é só metal.'], [
      { id: 'abrir', label: 'Abrir o cofre e recolher o caderno' },
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'abrir' && c === camp && recoverUzumakiLedger(camp)) {
      save();
      await say(null, ['O papel está seco. Ainda dá para ler como a patrulha preparava os mapas antes das cheias. Leve o caderno a Aki.']);
    }
    return;
  }

  const layer = await say(null, [
    'Uma espiral inteira foi gravada na madeira. Duas espirais interrompidas tremem sobre a fechadura.',
    `Onde vai aplicar o Selo de Dissipação? Cada tentativa completa custa ${UZUMAKI_FIELD_COST} CH.`,
  ], [
    { id: 'inteira', label: 'Na espiral inteira gravada na madeira' },
    { id: 'interrompida', label: 'Nas espirais interrompidas sobre a fechadura' },
    { id: '', label: 'Rever a inscrição no Diário' },
  ]);
  if ((layer !== 'inteira' && layer !== 'interrompida') || c !== camp) return;
  if (camp.chakra < UZUMAKI_FIELD_COST) {
    await say(null, ['Recupere chakra antes de tentar abrir o fecho.']);
    return;
  }
  const exercise = new SealsGame(4, seededRand(), 3.6);
  exercise.title = 'Selo de Dissipação · Fecho da margem';
  exercise.help = 'Repita os quatro selos destacados. Rapidez e precisão contam para os 75 pontos da prova.';
  const score = await runMini(exercise, true);
  if (score === null || c !== camp) return;
  const result = attemptUzumakiVeil(camp, layer, score);
  if (!result) return;
  save();
  refresh();
  await say(null, [result.passed ? 'As duas espirais tremem e desaparecem. Agora você consegue tocar na fechadura.'
    : score < UZUMAKI_FIELD_PASS ? 'A sequência se desfez. O fecho continua coberto. Tente de novo quando tiver chakra.'
      : 'A espiral inteira reage, mas as duas formas sobre o fecho continuam ali. Confira a função de cada uma no Diário.']);
}

async function inspectNaraCrossingSpot(camp: Campaign, id: string) {
  if (!naraCrossingSpots(camp, camp.map).some(spot => spot.id === id)) return;
  if (id === NARA_LOOKOUT.id) {
    const choice = await say(null, [NARA_LOOKOUT_NOTE], [
      { id: 'anotar', label: 'Anotar os dois pontos cobertos' },
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'anotar' && c === camp && readNaraLookout(camp)) {
      save();
      toast('Observação anotada. Escolha uma cabeceira da ponte.');
    }
    return;
  }
  const post = NARA_POSTS.find(spot => spot.id === id);
  if (!post) return;
  if (camp.period !== 1) {
    await say(null, ['O mensageiro faz a travessia à tarde. Volte quando as sombras dos pilares estiverem sobre a ponte.']);
    return;
  }
  const choice = await say(null, [
    `${post.label}. As marcas claras junto às tábuas mostram até onde sua sombra alcança.`,
    `Observar é gratuito. Estender a sombra custa ${NARA_FIELD_COST} CH.`,
  ], [
    { id: 'observar', label: 'Observar a travessia' },
    { id: '', label: 'Escolher outra posição' },
  ]);
  if (choice !== 'observar' || c !== camp) return;
  const trial = new NaraCrossingTrial(post, playerActor(), calm.matches, camp.chakra >= NARA_FIELD_COST);
  const score = await runMini(trial, true);
  if (score === null || c !== camp) return;
  const result = castNaraCrossing(camp, id, trial.castStep);
  if (!result) return;
  save();
  refresh();
  await say(null, [result.passed
    ? 'A sombra segurou o mensageiro sob o pilar. Ele guarda a faixa ao ver você sair da cobertura. Relate o ponto cego a Shikamaru.'
    : result.reached ? 'A sombra chegou até ele, mas o guarda viu o movimento no trecho descoberto. Você solta o mensageiro e pode observar outra travessia.'
      : 'A sombra perdeu o contato antes de chegar ao mensageiro. Espere que ele entre no alcance ou teste a outra margem.']);
}

async function inspectYamanakaSignal(camp: Campaign, id: string) {
  if (!yamanakaSignalSpots(camp, camp.map).some(spot => spot.id === id)) return;
  const listen = YAMANAKA_LISTEN_POSTS.find(post => post.id === id);
  if (listen) {
    const choice = await say(null, [
      listen.exposed
        ? `A clareira recebe as duas escutas com clareza. Você pode compará-las lado a lado. Se perder o chamado, recolher a guarda custa até ${YAMANAKA_EXPOSURE_COST} RES.`
        : 'A pedra cobre sua posição. Memorize a primeira escuta, depois compare o que chegou de novo.',
      YAMANAKA_SIGNAL_NOTE,
    ], [
      { id: 'pulso', label: `Usar Pulso Mental (${YAMANAKA_LISTEN_COST} CH)` },
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice !== 'pulso' || c !== camp) return;
    if (camp.chakra < YAMANAKA_LISTEN_COST) {
      await say(null, ['Recupere chakra antes de tentar separar os chamados.']);
      return;
    }
    const score = await runMini(new YamanakaListenTrial(seededRand(), listen.exposed), true);
    if (score === null || c !== camp) return;
    const result = attemptYamanakaListen(camp, id, score);
    if (!result) return;
    save();
    refresh();
    await say(null, result.passed
      ? [YAMANAKA_SIGNAL_FINDING, 'Use a baliza para responder à ronda ou leve o aviso ao livro do abrigo.']
      : ['O chamado se perdeu entre os ecos. Você pode repetir a escuta ou trocar de posição.',
        ...(result.lost ? [`Você gastou ${result.lost} RES ao sair da clareira e voltar à cobertura.`] : [])]);
    return;
  }

  const reply = YAMANAKA_RETURN_POSTS.find(post => post.id === id);
  if (!reply) return;
  const mental = reply.route === 'mensagem';
  const choice = await say(null, [mental
    ? `A baliza aponta para a margem sul. Você pode enviar o aviso direto à equipe com ${YAMANAKA_REPLY_COST} CH.`
    : 'O guarda deixa o livro virado para quem chega da ponte. Você pode escrever o aviso e assinar pela ronda.'],
  [
    { id: 'avisar', label: mental ? 'Transmitir o aviso mental' : 'Registrar o aviso no livro' },
    { id: '', label: 'Escolher outra rota' },
  ]);
  if (choice !== 'avisar' || c !== camp) return;
  if (mental && camp.chakra < YAMANAKA_REPLY_COST) {
    await say(null, ['Falta chakra para transmitir. Você pode recuperar ou registrar o aviso no abrigo.']);
    return;
  }
  if (reportYamanakaSignal(camp, id)) {
    save();
    refresh();
    await say(null, [mental
      ? 'A equipe repete uma vez o seu aviso para confirmar que entendeu. Volte a Ino.'
      : 'O guarda destaca sua anotação para mostrar a quem chegar com os curativos. Volte a Ino.']);
  }
}

async function inspectAburameScoutSpot(camp: Campaign, id: string) {
  if (!aburameScoutSpots(camp, camp.map).some(spot => spot.id === id)) return;
  const route = ABURAME_ROUTES.find(candidate => candidate.launch.id === id);
  if (route) {
    const choice = await say(null, [
      `As raízes apontam para a ${route.name.toLocaleLowerCase('pt-BR')}. O envio custa ${ABURAME_DISPATCH_COST} CH e desloca uma porção da colônia até você recolhê-la.`,
    ], [
      { id: 'enviar', label: 'Enviar os batedores' },
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice !== 'enviar' || c !== camp) return;
    if (camp.chakra < ABURAME_DISPATCH_COST) {
      await say(null, ['Recupere chakra antes de enviar os insetos.']);
      return;
    }
    if (dispatchAburameScouts(camp, id)) {
      save();
      toast('Batedores enviados · Recolha na pedra de retorno');
    }
    return;
  }

  if (id === ABURAME_RETURN.id) {
    const choice = await say(null, ['Os batedores se juntam em torno da pedra. Observe as asas antes de recolher a colônia.'], [
      { id: 'recolher', label: 'Recolher os batedores' },
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice !== 'recolher' || c !== camp) return;
    const notes = collectAburameScouts(camp);
    if (!notes.length) return;
    save();
    refresh();
    await say(null, notes.map(note => aburameNeedsPrep(camp, note) ? note.caution : note.clear));
    return;
  }

  const crossing = ABURAME_ROUTES.find(candidate => candidate.crossing.id === id);
  if (!crossing) return;
  const caution = aburameNeedsPrep(camp, crossing);
  const choice = await say(null, [caution
    ? `A leitura estava certa. Conferir os apoios e marcar uma linha segura custa ${ABURAME_PREP_COST} RES. A outra ponte também pode ser investigada.`
    : 'A saída coincide com a leitura dos batedores. Você pode marcar o caminho para a próxima ronda.'],
  [
    { id: 'marcar', label: caution ? 'Preparar e marcar a passagem' : 'Marcar a passagem firme' },
    { id: '', label: 'Escolher outra rota' },
  ]);
  if (choice !== 'marcar' || c !== camp) return;
  if (caution && camp.stamina < ABURAME_PREP_COST) {
    await say(null, ['Recupere o fôlego para marcar os apoios ou confira a outra saída.']);
    return;
  }
  if (verifyAburameRoute(camp, id)) {
    save();
    refresh();
    await say(null, ['A fita agora indica o caminho para a ronda. Leve a confirmação a Shino.']);
  }
}

async function inspectInuzukaPatrolSpot(camp: Campaign, id: string) {
  if (!inuzukaPatrolSpots(camp, camp.map).some(spot => spot.id === id)) return;
  const companion = inuzukaPatrolCompanion(camp);
  if (!companion) return;
  const scent = INUZUKA_TRAILS.find(trail => trail.scent.id === id);
  if (scent) {
    const choice = await say(null, [`Você abaixa a guia junto à trilha. ${companion.name} ergue o focinho à espera do sinal.`], [
      { id: 'farejar', label: `Deixar ${companion.name} farejar` },
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice !== 'farejar' || c !== camp || !checkInuzukaScent(camp, id)) return;
    save();
    refresh();
    await say(null, [inuzukaScentIsFresh(camp, scent) ? scent.fresh : scent.old]);
    return;
  }
  const bank = inuzukaBagTrail(camp, id);
  if (!bank) return;
  if (!inuzukaScentIsFresh(camp, bank)) {
    await say(null, [`${companion.name} vira o focinho para a ponte. A água apagou o rastro aqui. Reveja no Diário as marcas que ficaram por cima da chuva.`]);
    return;
  }
  const choice = await say(null, [
    `${companion.name} parou junto à pedra. A bolsa ficou presa abaixo da borda. Você pode firmar a guia e puxá-la em dupla ou sinalizar o local para a guarda.`,
  ], [
    { id: 'dupla', label: `Recuperar a bolsa em dupla (${INUZUKA_RECOVERY_COST} RES)` },
    { id: 'guarda', label: 'Marcar o local para a guarda' },
    { id: '', label: 'Voltar depois' },
  ]);
  if (c !== camp || (choice !== 'dupla' && choice !== 'guarda')) return;
  if (choice === 'dupla' && camp.stamina < INUZUKA_RECOVERY_COST) {
    await say(null, ['Você precisa de mais fôlego para firmar a guia. Também pode sinalizar o local para a guarda.']);
    return;
  }
  if (secureInuzukaBag(camp, id, choice)) {
    save();
    refresh();
    await say(null, [choice === 'dupla'
      ? `Você segurou a guia enquanto ${companion.name} soltava a alça. A bolsa está seca. Leve a notícia a Kiba.`
      : 'Você deixou uma fita sobre a pedra. Volte ao Campo de Treino para avisar Kiba.']);
  }
}

async function inspectSenjuDeliverySpot(camp: Campaign, id: string) {
  if (!senjuDeliverySpots(camp, camp.map).some(spot => spot.id === id)) return;
  if (id === SENJU_LOAD.id) {
    const ready = camp.stamina >= SENJU_LOAD_COST;
    const choice = await say(null, [
      ready ? 'A caixa tem uma alça de tecido. Aperte a tira contra o peito antes de levantar os frascos.'
        : `Você precisa de ${SENJU_LOAD_COST} RES para levantar a caixa. Recupere o fôlego e volte à trilha.`,
    ], [
      ...(ready ? [{ id: 'levantar', label: `Levantar a caixa (${SENJU_LOAD_COST} RES)` }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'levantar' && c === camp && takeSenjuLoad(camp)) {
      save();
      refresh();
      toast('Caixa com você · Escolha uma das pontes');
    }
    return;
  }
  const bridge = senjuDeliveryBridge(camp, id);
  if (bridge) {
    let line: string = bridge.briefing;
    while (c === camp) {
      const recovery = senjuDeliveryBreath(camp, id);
      const ready = camp.stamina >= bridge.cost;
      const choice = await say(null, [
        line,
        `Fôlego atual · ${camp.stamina} RES. ${ready ? 'Ajuste a caixa antes de cruzar.' : `A travessia exige ${bridge.cost} RES. Você pode voltar depois ou escolher a outra ponte.`}`,
      ], [
        ...(ready ? [{ id: 'atravessar', label: `${bridge.action} (${bridge.cost} RES)` }] : []),
        ...(recovery > 0 ? [{ id: 'respirar', label: `Usar Segundo Fôlego (${SENJU_BREATH_COST} CH · +${recovery} RES)` }] : []),
        { id: '', label: 'Voltar depois' },
      ]);
      if (c !== camp) return;
      if (choice === 'atravessar' && secureSenjuCrossing(camp, id)) {
        save();
        refresh();
        toast('Atravesse e confira a caixa na outra margem.');
        return;
      }
      if (choice !== 'respirar') return;
      const amount = breatheDuringSenjuDelivery(camp, id);
      if (!amount) return;
      save();
      refresh();
      line = `Você firma a respiração e recupera ${amount} RES. A técnica já foi usada nesta entrega.`;
    }
    return;
  }
  if (senjuDeliveryStage(camp) === 'travessia') {
    const choice = await say(null, ['O último vão ficou para trás. Pare na marca e confira a amarra dos frascos.'], [
      { id: 'conferir', label: 'Conferir os frascos na outra margem' }, { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'conferir' && c === camp && finishSenjuCrossing(camp, id)) {
      save();
      toast('Frascos firmes · Leve a caixa até a mesa da ronda');
    }
    return;
  }
  const choice = await say(null, ['Na mesa da ronda, há espaço para os frascos e um recibo seco preso sob a tábua.'], [
    { id: 'entregar', label: 'Deixar a caixa e guardar o recibo' }, { id: '', label: 'Voltar depois' },
  ]);
  if (choice === 'entregar' && c === camp && unloadSenjuRemedies(camp)) {
    save();
    toast('Remédios entregues · Volte ao Hospital');
  }
}

async function inspectSarutobiSpot(camp: Campaign, id: string) {
  if (!sarutobiSignalSpots(camp, camp.map).some(spot => spot.id === id)) return;
  if (id === SARUTOBI_WINDSOCK.id) {
    const choice = await say(null, [sarutobiTailwind(camp).note], [
      { id: 'anotar', label: 'Anotar a direção do vento' }, { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'anotar' && c === camp && recordSarutobiWind(camp)) {
      save();
      toast('Vento anotado · Escolha um braseiro');
    }
    return;
  }
  if (id === SARUTOBI_BEACON.id) {
    const choice = await say(null, ['A lanterna está acesa. A ronda deixou uma pequena faixa vermelha sob a chama para confirmar que recebeu o sinal.'], [
      { id: 'confirmar', label: 'Registrar a resposta da ronda' }, { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'confirmar' && c === camp && confirmSarutobiReply(camp)) {
      save();
      toast('Resposta registrada · Volte a Asuma');
    }
    return;
  }
  const post = SARUTOBI_POSTS.find(spot => spot.id === id);
  if (!post) return;
  const ready = camp.chakra >= SARUTOBI_FIELD_COST;
  const choice = await say(null, [
    `${post.label}. Use o vento anotado no Diário ou levante o anteparo para conduzir a fumaça para fora da trilha.`,
    ready ? 'A ronda espera do outro lado do riacho.' : `Recupere chakra. A técnica exige ${SARUTOBI_FIELD_COST} CH.`,
  ], [
    ...(ready ? [{ id: 'direto', label: `Usar Brasa de Cobertura (${SARUTOBI_FIELD_COST} CH)` }] : []),
    ...(ready && camp.stamina >= SARUTOBI_SCREEN_COST
      ? [{ id: 'anteparo', label: `Usar Brasa com anteparo (${SARUTOBI_FIELD_COST} CH · ${SARUTOBI_SCREEN_COST} RES)` }] : []),
    { id: '', label: 'Voltar depois' },
  ]);
  if (c !== camp || (choice !== 'direto' && choice !== 'anteparo')) return;
  const result = castSarutobiSignal(camp, id, choice);
  if (!result) return;
  save();
  refresh();
  await say(null, [result === 'enviado'
    ? 'A fumaça tomou o leito do riacho. Vá até a lanterna ao fim da ponte norte e confira a resposta.'
    : 'O vento desfez o sinal antes de chegar à ronda. Consulte a fita no Diário ou tente com o anteparo.']);
}

async function exerciseKaguyaBrace(camp: Campaign) {
  const drill = kaguyaDrill(camp);
  if (!drill || drill.carrying || !kaguyaDrillOpen(camp)) return;
  const puzzle = new StretcherBraceTrial(drill.loads);
  const score = await runMini(puzzle, true);
  if (score === null || c !== camp) return;
  if (score !== 1) {
    await say(null, ['A maca voltou ao cavalete. Confira qual lado tem mais peso e apoie-o primeiro.']);
    return;
  }
  if (!braceKaguyaDrill(camp, puzzle.answers)) {
    await say(null, ['Recupere fôlego e condição para sustentar a maca antes de tentar novamente.']);
    return;
  }
  if (drill.mode === 'espora') {
    kaguyaBraceAt = clock;
    audio.sfx('strike');
  }
  save(); refresh();
  toast('Maca firme · Leve ao suporte a leste');
}

async function visitKaguyaDrill(camp: Campaign, id: string) {
  const drill = kaguyaDrill(camp);
  if (id === KAGUYA_DRILL_REST.id) {
    if (!drill?.carrying) {
      await say(null, ['Este suporte recebe a maca de treino ajustada na bancada do outro lado da sala.']);
      return;
    }
    const cost = KAGUYA_DRILL_COSTS[drill.mode];
    const ready = kaguyaDrillOpen(camp) && camp.stamina >= cost.stamina
      && (drill.mode !== 'espora' || canUseKaguyaSpur(camp));
    const choice = await say(null, [ready
      ? 'A maca chegou nivelada. Apoie-a no suporte para registrar o exercício.'
      : 'Para finalizar, volte durante o plantão com uma ação e os recursos do exercício.',
    ], [
      ...(ready ? [{ id: 'entregar', label: 'Registrar a entrega (1 ação)' }] : []),
      { id: 'parar', label: 'Interromper o exercício' }, { id: '', label: 'Voltar à trilha' },
    ]);
    if (c !== camp) return;
    if (choice === 'parar' && stopKaguyaDrill(camp)) { save(); refresh(); }
    if (choice !== 'entregar') return;
    const result = finishKaguyaDrill(camp);
    if (!result) return;
    if (result.nightfall) showNightfall();
    save(); refresh();
    toast(drill.mode === 'espora' ? 'Maca entregue · Taijutsu e domínio da Espora Óssea' : 'Maca entregue · Treino de Força');
    return;
  }

  if (drill) {
    const choice = await say(null, [drill.carrying ? 'A maca está com você. Atravesse a sala e deixe a maca no suporte à direita.'
      : 'Os sacos simulam o peso. Apoie o lado mais carregado, ou o centro quando estiver nivelado.',
    ], [
      ...(!drill.carrying && kaguyaDrillOpen(camp) ? [{ id: 'ajustar', label: 'Ajustar os apoios' }] : []),
      { id: 'parar', label: 'Interromper o exercício' }, { id: '', label: 'Voltar à trilha' },
    ]);
    if (c !== camp) return;
    if (choice === 'parar' && stopKaguyaDrill(camp)) { save(); refresh(); }
    if (choice === 'ajustar') await exerciseKaguyaBrace(camp);
    return;
  }
  if (!kaguyaDrillOpen(camp)) {
    await say(null, ['O treino acontece à tarde, com o Hospital aberto e uma ação disponível, depois das primeiras missões Genin.']);
    return;
  }
  if (kaguyaDrillDone(camp)) { await say(null, ['O exercício de hoje já foi registrado. Volte em outra tarde.']); return; }
  const { ferramentas, espora } = KAGUYA_DRILL_COSTS;
  const choice = await say(null, [
    'Apoie o lado que desce, ou o centro se os dois lados pesarem o mesmo. Quando os apoios estiverem firmes, leve a maca até o suporte do outro lado da sala.',
    'A ação e os recursos são descontados no registro.',
  ], [
    { id: 'ferramentas', label: `Praticar com os calços (${ferramentas.stamina} RES)` },
    ...(kaguyaDrillAdvanced(camp) ? [{ id: 'espora', label: `Praticar Espora Óssea (${espora.hp} PV · ${espora.stamina} RES)` }] : []),
    { id: '', label: 'Voltar depois' },
  ]);
  if (c !== camp || (choice !== 'ferramentas' && choice !== 'espora')) return;
  if (!startKaguyaDrill(camp, choice)) {
    await say(null, ['Recupere a vida e a resistência exigidas pelo exercício antes de começar.']);
    return;
  }
  save(); refresh();
  await exerciseKaguyaBrace(camp);
}

async function inspectKaguyaRescueSpot(camp: Campaign, id: string) {
  if (!kaguyaRescueSpots(camp, camp.map).some(spot => spot.id === id)) return;
  const part = KAGUYA_PARTS.find(item => item.id === id);
  if (part) {
    const choice = await say(null, [part.note], [
      { id: 'recolher', label: part.action }, { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'recolher' && c === camp && collectKaguyaPart(camp, id)) {
      save();
      toast(kaguyaPartsMissing(camp).length ? 'Ferramenta guardada' : 'Corda e cunha reunidas · Volte à maca');
    }
    return;
  }
  const spur = canUseKaguyaSpur(camp);
  const plan = kaguyaPartsPlan(camp);
  const missing = kaguyaPartsMissing(camp).length;
  const choice = await say(null, [
    'O travessão prendeu a armação. A espora cabe entre as duas peças. Com uma cunha e uma corda dá para sustentar o peso pelo lado de fora.',
    ...(spur ? [] : [`Sua condição atual não permite usar a espora. Ela exige ${KAGUYA_BRACE_COST.stamina} RES e mais de ${KAGUYA_BRACE_COST.hp} PV.`]),
    ...(plan && missing ? [`Ferramentas recolhidas · ${KAGUYA_PARTS.length - missing}/${KAGUYA_PARTS.length}.`] : []),
  ], [
    ...(spur ? [{ id: 'espora', label: `Usar Espora Óssea (${KAGUYA_BRACE_COST.hp} PV · ${KAGUYA_BRACE_COST.stamina} RES)` }] : []),
    ...(!plan ? [{ id: 'planejar', label: 'Procurar a corda e a cunha' }] : []),
    ...(plan && !missing ? [{ id: 'ferramentas', label: 'Soltar a maca com as ferramentas' }] : []),
    { id: '', label: 'Voltar depois' },
  ]);
  if (c !== camp) return;
  if (choice === 'planejar' && planKaguyaParts(camp)) {
    save();
    toast('Ferramentas marcadas no mapa');
  }
  if ((choice === 'espora' || choice === 'ferramentas') && releaseKaguyaStretcher(camp, choice)) {
    if (choice === 'espora') { kaguyaBraceAt = clock; audio.sfx('strike'); }
    save();
    refresh();
    await say(null, [choice === 'espora'
      ? 'O travessão cede. Você recolhe a espora e dobra a maca. O antebraço ficou sensível.'
      : 'A cunha segura a armação enquanto você puxa a corda. A maca desliza inteira para fora do suporte.']);
  }
}

async function visitKuramaRoomStation(camp: Campaign, id: string) {
  const trial = kuramaRoomTrial(camp);
  if (id === KURAMA_ROOM_BOOK.id) {
    if (trial) {
      const cost = KURAMA_ROOM_COSTS[trial.mode];
      const ready = trial.matches === trial.total && kuramaRoomKurenai(camp) && camp.actions > 0
        && camp.stamina >= cost.stamina && camp.chakra >= cost.chakra;
      const text = ready ? 'A série terminou. Registre no caderno as sinetas que você confirmou.'
        : trial.matches === trial.total ? 'Para registrar, volte à tarde com Kurenai, uma ação e os recursos do exercício.'
          : `Sinetas confirmadas · ${trial.matches}/${trial.total}. Continue na estação de escuta.`;
      const action = await say(null, [text], [
        ...(ready ? [{ id: 'registrar', label: 'Registrar a escuta (1 ação)' }] : []),
        { id: 'parar', label: 'Interromper a escuta' }, { id: '', label: 'Voltar à sala' },
      ]);
      if (c !== camp) return;
      if (action === 'parar' && stopKuramaRoom(camp)) { save(); refresh(); }
      if (action !== 'registrar') return;
      const result = finishKuramaRoom(camp);
      if (!result) return;
      if (result.nightfall) showNightfall();
      save(); refresh();
      toast(trial.mode === 'veu' ? 'Série registrada · Genjutsu e domínio do Véu' : 'Série registrada · Treino de Percepção');
      return;
    }
    if (!kuramaRoomKurenai(camp) || camp.actions < 1) {
      await say(null, ['O treino acontece à tarde quando Kurenai está na sala. Reserve uma ação para registrar a escuta.']);
      return;
    }
    if (kuramaRoomDone(camp)) { await say(null, ['A escuta de hoje já foi registrada. Volte em outra tarde.']); return; }
    const { escuta, veu } = KURAMA_ROOM_COSTS;
    const choice = await say(null, [
      'Compare o toque inicial com o retorno. A sineta real repete o ritmo e o timbre. As ilusões mudam pelo menos um deles.',
      'Você pode repetir os toques. A ação e os recursos são descontados no registro.',
    ], [
      { id: 'escuta', label: `Treinar escuta (${escuta.stamina} RES)` },
      ...(kuramaRoomAdvanced(camp) ? [{ id: 'veu', label: `Praticar Véu dos Sentidos (${veu.chakra} CH)` }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (c !== camp || (choice !== 'escuta' && choice !== 'veu')) return;
    if (!startKuramaRoom(camp, choice)) {
      await say(null, [choice === 'veu' ? 'Recupere seu chakra antes de começar a série.' : 'Recupere seu fôlego antes de começar a série.']);
      return;
    }
    save(); refresh();
    toast('Série aberta · Vá às sinetas');
    return;
  }

  if (!trial || trial.matches === trial.total || !kuramaRoomKurenai(camp) || camp.actions < 1) {
    await say(null, [trial && trial.matches === trial.total ? 'A série terminou. Volte ao caderno para registrar.'
      : trial ? 'Aguarde Kurenai e reserve uma ação para continuar.' : 'Abra uma série no caderno antes de tocar as sinetas.']);
    return;
  }
  const choice = await say(null, [`Comparação ${trial.matches + 1} de ${trial.total}. Ouça os três toques e confira seus retornos.`], [
    { id: 'ouvir', label: 'Comparar os toques' }, { id: '', label: 'Voltar depois' },
  ]);
  if (choice !== 'ouvir' || c !== camp) return;
  let silence: (() => void) | undefined;
  const exercise = new KuramaListeningTrial(trial.round, calm.matches, ({ start, reply }) => {
    silence?.();
    silence = audio.playEchoBells([...start, ...reply].flatMap((note, index) => ECHO_RHYTHMS[note.rhythm].offsets.map(offset => ({
      at: index * .43 + offset, frequency: ECHO_TONES[note.tone].hz,
    }))));
  });
  const score = await runMini(exercise, true);
  silence?.();
  if (score === null || c !== camp) return;
  if (score !== 1 || !recordKuramaRoomRound(camp, exercise.answer)) {
    await say(null, ['O retorno mudou. Experimente comparar primeiro o ritmo e depois o timbre.']);
    return;
  }
  save(); refresh();
  toast(trial.matches + 1 === trial.total ? 'Sinetas confirmadas · Volte ao caderno' : 'Sineta confirmada · Faça a próxima comparação');
}

async function inspectKuramaEchoSpot(camp: Campaign, id: string) {
  if (!kuramaEchoSpots(camp, camp.map).some(spot => spot.id === id)) return;
  const probe = KURAMA_PROBES.find(spot => spot.id === id);
  if (probe) {
    const ready = camp.chakra >= KURAMA_ECHO_COST;
    const choice = await say(null, [ready
      ? 'A mesma batida se repete em direções diferentes. O Véu dos Sentidos permite prestar atenção no detalhe que mantém a forma quando o som volta.'
      : `Recupere chakra antes de aplicar o Véu dos Sentidos. Cada escuta custa ${KURAMA_ECHO_COST} CH.`], [
      ...(ready ? [{ id: 'ouvir', label: `Usar Véu dos Sentidos (${KURAMA_ECHO_COST} CH)` }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'ouvir' && c === camp && listenWithKuramaVeil(camp, id)) {
      audio.sfx('chakra');
      save();
      refresh();
      await say(null, [kuramaEchoClue(camp, probe), kuramaEchoStage(camp) === 'origem'
        ? 'Compare as duas anotações no Diário antes de escolher a estaca.' : 'A pista ficou no Diário. Procure o outro marco.']);
    }
    return;
  }
  const source = KURAMA_SOURCES.find(spot => spot.id === id);
  if (!source) return;
  const choice = await say(null, [`A estaca tem um selo de ${source.seal} e ${kuramaKnotsLabel(source)}. O som da sineta parece vir de baixo dela.`], [
    { id: 'conferir', label: 'Conferir a origem do som' }, { id: '', label: 'Continuar comparando as marcas' },
  ]);
  if (choice !== 'conferir' || c !== camp) return;
  const result = checkKuramaSource(camp, id);
  if (result === 'sineta') {
    save();
    await say(null, ['A corda vibra contra a madeira. Você tira a sineta de baixo da estaca e guarda para levar a Kurenai.']);
  } else if (result === 'reflexo') {
    await say(null, ['O som se repete quando você toca a madeira, mas a corda fica parada. Compare a forma do selo e os nós anotados no Diário.']);
  }
}

async function inspectFumaFieldSpot(camp: Campaign, id: string) {
  if (!fumaFieldSpots(camp, camp.map).some(spot => spot.id === id)) return;
  const station = FUMA_STATIONS.find(point => point.id === id);
  if (!station) {
    const choice = await say(null, ['A shuriken ficou presa na terra junto às folhas.'], [
      { id: 'recolher', label: 'Recolher a shuriken' }, { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'recolher' && c === camp && recoverFumaThrow(camp, id)) {
      save();
      toast('Shuriken recuperada · Você pode tentar de novo');
    }
    return;
  }
  const ammo = (camp.inventory.shuriken ?? 0) >= FUMA_COST.ammo;
  const breath = camp.stamina >= FUMA_COST.stamina;
  const choice = await say(null, [
    `O anel está na faixa ${station.lane}. A outra faixa termina num anteparo de madeira.`,
    ammo && breath ? `Lançar custa ${FUMA_COST.stamina} RES. A shuriken volta ao estoque se você recebê-la.`
      : !ammo ? 'Você precisa de uma shuriken. O Sr. Gen vende na Rua da Academia.'
        : `Recupere o fôlego antes de tentar. O lançamento exige ${FUMA_COST.stamina} RES.`,
  ], [
    ...(ammo && breath ? [{ id: 'mira', label: 'Preparar o arremesso' }] : []),
    { id: '', label: 'Voltar depois' },
  ]);
  if (choice !== 'mira' || c !== camp) return;
  let thrown = false;
  const trial = new FumaReturnTrial(station, playerActor(), calm.matches, () => {
    if (c !== camp || !launchFumaThrow(camp, station)) return false;
    thrown = true;
    save();
    audio.sfx('strike');
    return true;
  });
  const score = await runMini(trial, true);
  if (c !== camp || !thrown) return;
  if (score === 1 && catchFumaThrow(camp, station)) {
    save();
    refresh();
    await say(null, [station.stage === 'clareira'
      ? 'A shuriken voltou para sua mão. Procure o outro anel na margem leste.'
      : 'A shuriken voltou para sua mão. Encontre Tenten à tarde para falar dos dois arcos.']);
  } else await say(null, ['A shuriken ficou na trilha. O mapa indica onde recolher a arma antes de tentar de novo.']);
}

async function visitChinoikeRoomStation(camp: Campaign, id: string) {
  const trial = chinoikeRoomTrial(camp);
  if (id === CHINOIKE_ROOM_BOOK.id) {
    if (trial) {
      const cost = CHINOIKE_ROOM_COSTS[trial.mode];
      const ready = trial.ready && chinoikeRoomCanWork(camp) && camp.stamina >= cost.stamina && camp.chakra >= cost.chakra;
      const choice = await say(null, [ready ? 'A cera guardou a impressão. Registre a cópia no livro.'
        : trial.ready ? 'Guarde a cópia até ter uma ação e os recursos para registrar à tarde.'
          : 'A ficha está aberta. Alinhe o molde na mesa de impressão.',
      ], [
        ...(ready ? [{ id: 'registrar', label: 'Registrar a cópia (1 ação)' }] : []),
        { id: 'parar', label: 'Interromper a prática' }, { id: '', label: 'Voltar ao anexo' },
      ]);
      if (c !== camp) return;
      if (choice === 'parar' && stopChinoikeRoom(camp)) { save(); refresh(); }
      if (choice !== 'registrar') return;
      const result = finishChinoikeRoom(camp);
      if (!result) return;
      if (result.nightfall) showNightfall();
      save(); refresh();
      toast(trial.mode === 'verso' ? 'Cópia registrada · Genjutsu e Olhar Escarlate' : 'Cópia registrada · Treino de Percepção');
      return;
    }
    if (!chinoikeRoomCanWork(camp)) {
      await say(null, ['A ala de prática abre à tarde, quando a Torre está atendendo. Reserve uma ação para registrar a cópia.']);
      return;
    }
    if (chinoikeRoomDone(camp)) { await say(null, ['Sua cópia de hoje já está registrada. Volte em outra tarde.']); return; }
    const { contorno, verso } = CHINOIKE_ROOM_COSTS;
    const choice = await say(null, [
      'Use as chapas de treino para conferir se as ranhuras saem na direção esperada. Aki arquiva a cópia quando você voltar ao livro.',
      'A ação e o recurso do exercício só são descontados no registro.',
    ], [
      { id: 'contorno', label: `Copiar a chapa pela frente (${contorno.stamina} RES)` },
      ...(chinoikeRoomAdvanced(camp) ? [{ id: 'verso', label: `Praticar Olhar Escarlate (${verso.chakra} CH)` }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (c !== camp || (choice !== 'contorno' && choice !== 'verso')) return;
    if (!startChinoikeRoom(camp, choice)) {
      await say(null, [choice === 'verso' ? 'Recupere chakra antes de examinar o verso da chapa.' : 'Recupere fôlego antes de preparar a chapa.']);
      return;
    }
    save(); refresh();
    toast('Ficha aberta · Vá à mesa de impressão');
    return;
  }

  if (!trial || trial.ready || !chinoikeRoomCanWork(camp)) {
    await say(null, [trial?.ready ? 'A cópia está pronta. Volte ao livro para registrar.'
      : trial ? 'Volte à tarde com uma ação disponível.' : 'Abra uma ficha no livro de cópias antes de usar a mesa.']);
    return;
  }
  const choice = await say(null, [trial.mode === 'verso'
    ? 'A camada interna aparece com o Olhar Escarlate. Leia a chapa pelo verso e troque Leste e Oeste na cópia.'
    : 'Compare as três ranhuras da referência com a cópia. Gire cada peça até apontar na direção certa.',
  ], [{ id: 'preparar', label: 'Preparar o molde' }, { id: '', label: 'Voltar depois' }]);
  if (choice !== 'preparar' || c !== camp) return;
  if (trial.mode === 'verso') audio.sfx('chakra');
  const puzzle = new ChinoikePlateTrial(trial.marks, trial.mode);
  const score = await runMini(puzzle, true);
  if (score === null || c !== camp) return;
  if (score !== 1 || !printChinoikeRoomPlate(camp, puzzle.copy)) {
    await say(null, ['A impressão ficou fora das ranhuras. Limpe a cera e tente alinhar as três peças outra vez.']);
    return;
  }
  save(); refresh();
  toast('Impressão pronta · Volte ao livro de cópias');
}

async function inspectChinoikeExpeditionSpot(camp: Campaign, id: string) {
  if (!chinoikeExpeditionSpots(camp, camp.map).some(spot => spot.id === id)) return;
  if (id === CHINOIKE_LEDGER.id) {
    const choice = await say(null, [chinoikeLedgerNote(camp)], [
      { id: 'copiar', label: 'Copiar a descrição do lacre' }, { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'copiar' && c === camp && copyChinoikeLedger(camp)) {
      save();
      toast('Descrição no Diário · Compare as chapas na floresta');
    }
    return;
  }
  const seal = CHINOIKE_SEALS.find(candidate => candidate.id === id);
  if (!seal) return;
  const weakened = chinoikeSealState(camp, seal) === 'enfraquecido';
  const ready = weakened ? camp.chakra >= CHINOIKE_GAZE_COST : camp.stamina >= CHINOIKE_OUTER_COST;
  const choice = await say(null, [
    `Você vê ${seal.mark}. ${weakened ? 'O reforço perdeu força. O Olhar Escarlate já pode alcançar o interior.' : 'O reforço externo ainda encobre a camada interna.'}`,
    ...(ready ? [] : [weakened ? `Recupere chakra. A leitura exige ${CHINOIKE_GAZE_COST} CH.`
      : `Recupere o fôlego. Enfraquecer o reforço exige ${CHINOIKE_OUTER_COST} RES.`]),
  ], [
    ...(ready ? [weakened ? { id: 'ler', label: `Usar Olhar Escarlate (${CHINOIKE_GAZE_COST} CH)` }
      : { id: 'enfraquecer', label: `Enfraquecer o reforço (${CHINOIKE_OUTER_COST} RES)` }] : []),
    { id: '', label: 'Voltar depois' },
  ]);
  if (c !== camp) return;
  if (choice === 'enfraquecer' && weakenChinoikeSeal(camp, seal)) {
    save();
    refresh();
    toast('Reforço enfraquecido · A camada interna está acessível');
  }
  if (choice !== 'ler') return;
  const decoded = readChinoikeSeal(camp, seal);
  if (!decoded) return;
  audio.sfx('chakra');
  save();
  refresh();
  await say(null, [decoded === 'folha'
    ? 'A imagem do lacre cede. Você tira a folha dobrada de trás da chapa. Leve o registro a Aki na Torre.'
    : 'O Olhar revelou um papel em branco com a marca de treino. A descrição do livro ainda está no Diário.']);
}

async function visitYukiRoomStation(camp: Campaign, id: string) {
  const trial = yukiRoomTrial(camp);
  const canWork = yukiRoomCanWork(camp);
  if (id === YUKI_ROOM_BOOK.id) {
    if (trial) {
      const cost = YUKI_ROOM_COST[trial.mode];
      const ready = trial.measured && canWork && camp.stamina >= cost.stamina && camp.chakra >= cost.chakra;
      const choice = await say(null, [ready ? 'A altura está anotada. Transcreva a leitura para o livro.'
        : trial.measured ? 'O registro exige uma ação e o recurso da prática durante a tarde.'
          : trial.bridge ? 'Atravesse pela passarela e leia a régua na outra margem.'
            : 'A ficha está aberta. Confira os apoios na beira da bacia.'], [
        ...(ready ? [{ id: 'registrar', label: 'Registrar a medida (1 ação)' }] : []),
        { id: 'parar', label: 'Interromper a prática' }, { id: '', label: 'Voltar à câmara' },
      ]);
      if (c !== camp) return;
      if (choice === 'parar' && stopYukiRoom(camp)) { save(); refresh(); }
      if (choice !== 'registrar') return;
      const result = finishYukiRoom(camp);
      if (!result) return;
      if (result.nightfall) showNightfall();
      save(); refresh();
      toast(trial.mode === 'gelo' ? 'Medida registrada · Controle de chakra e Estilhaços de Gelo' : 'Medida registrada · Treino de Percepção');
      return;
    }
    if (yukiRoomDone(camp)) {
      await say(null, ['A altura de hoje já está no livro. Amanhã, a água pode chegar a outro apoio.']);
      return;
    }
    if (!canWork) {
      await say(null, ['As medições são feitas à tarde, com a Torre atendendo. Reserve uma ação para anotar a altura no livro.']);
      return;
    }
    const choice = await say(null, [
      'A bacia tem três apoios. Monte uma passarela no apoio indicado pelo nível da água e cruze até a régua. Depois, volte ao livro.',
      'A ação e o recurso escolhido serão descontados quando você registrar a medida.',
    ], [
      { id: 'madeira', label: `Treinar com passarela de madeira (${YUKI_ROOM_COST.madeira.stamina} RES)` },
      ...(yukiRoomAdvanced(camp) ? [{ id: 'gelo', label: `Formar passarela de gelo (${YUKI_ROOM_COST.gelo.chakra} CH)` }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (c !== camp || (choice !== 'madeira' && choice !== 'gelo')) return;
    if (!startYukiRoom(camp, choice)) {
      await say(null, [choice === 'gelo' ? 'Recupere chakra antes de preparar o gelo.' : 'Recupere fôlego antes de carregar as tábuas.']);
      return;
    }
    save(); refresh();
    toast('Ficha aberta · Confira os apoios da bacia');
    return;
  }

  if (id === YUKI_ROOM_BANK.id) {
    if (trial?.bridge || !trial || !canWork) {
      await say(null, [trial?.bridge ? `A passarela está firme no ${trial.bridge.name.toLowerCase()}. Use-a também para voltar.`
        : trial ? 'Aguarde o horário da prática com uma ação disponível.' : 'Abra uma ficha no livro de medições.']);
      return;
    }
    const level = yukiRoomLevel(camp);
    const choice = await say(null, [`A linha da água coincide com a marca do ${level.name.toLowerCase()}. Os apoios vão do mais baixo à esquerda ao mais alto à direita.`], [
      ...YUKI_ROOM_LANES.map(lane => ({ id: lane.id, label: lane.name })),
      { id: '', label: 'Voltar depois' },
    ]);
    if (!choice || c !== camp) return;
    if (!crossYukiRoom(camp, choice)) {
      await say(null, ['As peças não assentaram nesse apoio. Confira a marca da água e tente de novo.']);
      return;
    }
    if (trial.mode === 'gelo') audio.sfx('chakra');
    save(); refresh();
    toast(`Passarela firme · ${level.name}`);
    return;
  }

  if (!trial?.bridge || trial.measured || !canWork) {
    await say(null, [trial?.measured ? 'A medida está anotada. Volte pela passarela e registre no livro.'
      : 'A régua acompanha a altura da água. Faça a leitura durante o horário da prática.']);
    return;
  }
  const choice = await say(null, ['A água corre abaixo dos seus pés. Compare a base da régua com a marca que você usou.'], [
    { id: 'anotar', label: 'Anotar a régua de treino' }, { id: '', label: 'Voltar depois' },
  ]);
  if (choice !== 'anotar' || c !== camp || !measureYukiRoom(camp)) return;
  save(); refresh();
  toast('Medida anotada · Volte pela passarela até o livro');
}

async function inspectYukiSurveySpot(camp: Campaign, id: string) {
  if (!yukiSurveySpots(camp, camp.map).some(spot => spot.id === id)) return;
  if (id === YUKI_ROPE.id) {
    const choice = await say(null, ['A ronda guardou duas cordas curtas com os ganchos para o apoio da ponte.'], [
      { id: 'recolher', label: 'Recolher as amarras' }, { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'recolher' && c === camp && collectYukiRope(camp)) {
      save();
      toast('Amarras recolhidas · Volte ao apoio da ponte norte');
    }
    return;
  }
  if (id === YUKI_GAUGE.id) {
    const choice = await say(null, ['Sob a ponte, a régua de madeira conserva uma faixa vermelha acima do nível atual.'], [
      { id: 'ler', label: 'Anotar a marca de cheia' }, { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'ler' && c === camp && readYukiGauge(camp)) {
      save();
      toast('Medida anotada · Volte à Pedra de meditação');
    }
    return;
  }

  if (yukiSurveyStage(camp) === 'margem') {
    const ready = camp.chakra >= YUKI_ICE_COST;
    const choice = await say(null, [ready ? 'A pedra firme sob a ponte dá base para juntar os estilhaços. Ainda será preciso prender a placa de gelo antes de pisar nela.'
      : `Recupere chakra para formar a base. Os Estilhaços de Gelo exigem ${YUKI_ICE_COST} CH.`], [
      ...(ready ? [{ id: 'formar', label: `Formar a base com Estilhaços de Gelo (${YUKI_ICE_COST} CH)` }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'formar' && c === camp && formYukiIce(camp)) {
      audio.sfx('chakra');
      save();
      refresh();
      toast('Base formada · Reforce o gelo antes de atravessar');
    }
    return;
  }

  const rope = yukiRopeState(camp);
  const guard = Object.hasOwn(camp.jutsus, HYOTON_GUARD) && camp.chakra >= YUKI_GUARD_COST;
  const tied = rope === 'recolhida' && camp.stamina >= YUKI_ROPE_COST;
  const choice = await say(null, [
    'A água empurra a placa para fora do apoio. Você pode travar a borda com a Guarda Cristalina ou prender o gelo com as amarras da ronda.',
    ...(rope === 'recolhida' && !tied ? [`Recupere o fôlego. Firmar as amarras exige ${YUKI_ROPE_COST} RES.`] : []),
  ], [
    ...(guard ? [{ id: 'guarda', label: `Reforçar com Guarda Cristalina (${YUKI_GUARD_COST} CH)` }] : []),
    ...(tied ? [{ id: 'amarras', label: `Firmar as amarras (${YUKI_ROPE_COST} RES)` }] : []),
    ...(!rope ? [{ id: 'procurar', label: 'Procurar as amarras da ronda' }] : []),
    { id: '', label: 'Voltar depois' },
  ]);
  if (c !== camp) return;
  if (choice === 'procurar' && planYukiRope(camp)) {
    save();
    toast('Amarras marcadas no mapa');
  } else if ((choice === 'guarda' || choice === 'amarras') && stabilizeYukiIce(camp, choice)) {
    audio.sfx(choice === 'guarda' ? 'chakra' : 'confirm');
    save();
    refresh();
    await say(null, ['A placa ficou firme. Entre pela ponte norte e desça para o gelo até a régua.']);
  }
}

async function visitAkimichiTrailSpot(camp: Campaign, id: string) {
  if (!akimichiTrailSpots(camp, camp.map).some(spot => spot.id === id)) return;
  if (id === AKIMICHI_WEDGE.id) {
    const choice = await say(null, ['Perto da clareira, a ronda deixou um calço grosso de madeira, ainda com marcas de machado.'], [
      { id: 'recolher', label: 'Recolher o calço' }, { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'recolher' && c === camp && collectAkimichiWedge(camp)) {
      save();
      toast('Calço recolhido · Volte ao tronco da trilha sul');
    }
    return;
  }
  if (id === AKIMICHI_CART.id) {
    const choice = await say(null, ['A roda afundou na lama, mas o arroz está seco e as caixas de curativos continuam lacradas. Agora a ronda pode buscar tudo pela ponte sul.'], [
      { id: 'conferir', label: 'Registrar a carga da carroça' }, { id: '', label: 'Voltar depois' },
    ]);
    if (choice === 'conferir' && c === camp && inspectAkimichiCart(camp)) {
      save();
      toast('Carga conferida · Procure Chōji no Campo de Treino à tarde');
    }
    return;
  }

  const { chakra, stamina, reserve } = AKIMICHI_TRAIL_COST;
  const wedge = akimichiWedgeState(camp);
  const choice = await say(null, [
    'O cedro travou no chão úmido. Dá para tirá-lo da trilha com uma arrancada firme ou encaixar um calço sob a raiz.',
    `Custo do Tanque Humano: ${chakra} CH e ${stamina} RES. Sem calço, você precisa ficar com pelo menos ${reserve} RES depois do golpe. Você tem ${camp.chakra} CH e ${camp.stamina} RES.`,
    ...(wedge === 'procurar' ? ['O calço está marcado no mapa, na clareira.'] : []),
  ], [
    ...(canClearAkimichiLog(camp, 'impulso') ? [{ id: 'impulso', label: 'Usar o Tanque Humano com impulso' }] : []),
    ...(canClearAkimichiLog(camp, 'calco') ? [{ id: 'calco', label: 'Usar o Tanque Humano com o calço' }] : []),
    ...(!wedge ? [{ id: 'buscar', label: 'Procurar o calço da patrulha' }] : []),
    { id: '', label: 'Voltar depois' },
  ]);
  if (c !== camp) return;
  if (choice === 'buscar' && planAkimichiWedge(camp)) {
    save();
    toast('Calço marcado no mapa');
  } else if ((choice === 'impulso' || choice === 'calco') && clearAkimichiLog(camp, choice)) {
    audio.sfx('impact');
    save();
    refresh();
    toast('Trilha aberta · Atravesse a ponte sul para conferir a carroça');
  }
}

async function visitNaraGrounds(camp: Campaign, id: string) {
  if (!naraGroundsOpen(camp) || camp.map !== 'bosque') return;
  const stage = naraGroundsStage(camp);
  if (id === NARA_WARDEN.id) {
    if (meetNaraWarden(camp)) save();
    if (offerNaraGrounds(camp)) {
      const choice = await say(REN, [
        'A ronda precisa passar sem espalhar os cervos. Há uma fita no aceiro norte e uma estaca perto da baixada. Caminhe até os dois pontos e veja por onde passaram as pessoas e os animais.',
        'Quando encontrar uma trilha livre, sinalize nesse lado e volte aqui. A patrulha usa a marca para escolher por onde levar a próxima carga.',
      ], [{ id: 'aceitar', label: 'Aceitar a ronda dos cervos' }, { id: '', label: 'Voltar mais tarde' }]);
      if (choice === 'aceitar' && c === camp && startNaraGrounds(camp)) {
        save();
        toast('Ronda aceita · Consulte o Diário para localizar as duas pistas');
      }
      return;
    }
    if (stage === 'relato' && !NARA_GROUNDS.suspended(camp) && camp.period !== 2) {
      const choice = await say(REN, ['Vi o sinal. Conte por que escolheu aquela trilha para a ronda.'], [
        { id: 'entregar', label: 'Entregar a rota a Ren' }, { id: '', label: 'Voltar mais tarde' },
      ]);
      if (choice !== 'entregar' || c !== camp || !finishNaraGrounds(camp)) return;
      save();
      refresh();
      await say(REN, [
        'Vou deixar a rota com o vigia da manhã. Se os cervos voltarem a cruzar, a patrulha já sabe onde esperar.',
        `+${NARA_ROUTE_REWARD.xp} XP pela ronda · +${NARA_ROUTE_REWARD.ryo} ryō · Treino de Inteligência e Percepção · Mais confiança de Shikamaru`,
      ]);
      return;
    }
    const instruction = naraGroundsLabel(camp);
    await say(REN, [stage === 'concluida' ? 'A rota que você marcou está no quadro da ronda.'
      : stage === 'relato' && camp.period === 2 ? 'O relatório pode esperar. Volte de manhã ou à tarde para entregar a rota.'
        : instruction ?? (naraGroundsAccess(camp) === 'visitante'
          ? `Pode visitar o abrigo. Para ajudar na ronda, ganhe ${NARA_GROUNDS_TRUST} de confiança com Shikamaru. Ele conhece seu jeito de trabalhar melhor do que eu.`
          : 'A ronda fica de prontidão durante a noite e durante escoltas. Volte de dia quando a trilha estiver livre.')]);
    return;
  }

  const route: NaraTrail = id === NARA_TRAILS.norte.id ? 'norte' : 'sul';
  const safe = naraSafeTrail(camp);
  if (!safe || !naraGroundsSpots(camp).some(spot => spot.id === id)) return;
  const note = NARA_TRAIL_NOTES[safe][route];
  if (stage === 'pistas') {
    if (!observeNaraTrail(camp, route)) return;
    save();
    await say(null, [note]);
    return;
  }
  const choice = await say(null, [note,
    camp.stamina < NARA_ROUTE_COST ? `Recupere ${NARA_ROUTE_COST} RES para firmar o sinal no barranco.`
      : 'Se as duas observações indicarem que este trecho está livre, amarre a fita no lado voltado para a ronda.',
  ], [
    ...(camp.stamina >= NARA_ROUTE_COST ? [{ id: 'marcar', label: `Sinalizar a passagem (${NARA_ROUTE_COST} RES)` }] : []),
    { id: '', label: 'Voltar à trilha' },
  ]);
  if (choice !== 'marcar' || c !== camp) return;
  const result = markNaraRoute(camp, route);
  if (result?.marked) {
    save();
    refresh();
    toast('Rota sinalizada · Volte a Ren');
  } else if (result) {
    await say(null, ['Pelo que você observou, passar por aqui tiraria a ronda da trilha firme. Compare os dois registros no Diário.']);
  }
}

async function talkAtFlowerShop(camp: Campaign) {
  if (camp.map !== 'rua') return;
  if (visitFlowerShop(camp)) save();
  if (!flowerShopReady(camp)) {
    await say(null, ['Entre os vasos há fichas da ronda. A floricultura recebe encomendas de campo depois que sua equipe Genin termina as primeiras missões.']);
    return;
  }
  if (!inoAtFlowerShop(camp)) {
    await say(null, [
      woodsPatrolClosed(camp) ? 'A floricultura está fechada por ordem da guarda.'
        : 'O balcão está vazio. Ino ajuda na loja pela manhã quando está na vila e segue para o Campo de Treino à tarde.',
    ]);
    return;
  }
  const who = { name: 'Ino', actor: actorFor('ino') };
  const stage = flowerShopStage(camp);
  const order = flowerOrder(camp);
  const available = offerFlowerOrder(camp);
  const topic = conversation(camp, 'ino');
  const line = stage === 'concluida' ? 'Recebi a confirmação da entrega. Obrigada por cuidar das flores até o fim.'
    : stage === 'preparo' && order ? BOUQUETS[order].request
      : stage === 'entrega' && order ? `Seu arranjo está pronto. Leve-o ao ${BOUQUETS[order].recipient} quando puder.`
        : available ? 'Tenho duas encomendas. Escolha uma para cuidar, e eu separo a ficha com o pedido.'
          : !flowerShopInvitation(camp) ? `Pode olhar as flores. Para cuidar de uma encomenda, precisamos ter pelo menos ${FLOWER_TRUST} de confiança.`
            : 'O balcão é aqui. Chegue um pouco mais perto se quiser conferir as encomendas.';
  const choice = await say(who, [line], [
    ...(available ? [
      { id: 'hospital', label: 'Preparar o arranjo do Hospital' },
      { id: 'memorial', label: 'Preparar o arranjo do Memorial' },
    ] : []),
    ...(topic ? [{ id: 'conversar', label: topic.label }] : []),
    { id: '', label: 'Voltar depois' },
  ]);
  if (c !== camp) return;
  if (choice === 'conversar') { await talkAboutRelationship(camp, 'ino', who); return; }
  if ((choice === 'hospital' || choice === 'memorial') && startFlowerOrder(camp, choice)) {
    save();
    await say(who, [BOUQUETS[choice].request, 'A mesa de arranjos fica à direita da entrada. A ficha também está no seu Diário.']);
  }
}

async function useFlowerOrderSpot(camp: Campaign, id: string) {
  const order = flowerOrder(camp);
  if (!order || !flowerShopSpots(camp, camp.map).some(spot => spot.id === id)) return;
  const recipe = BOUQUETS[order];
  if (id === YAMANAKA_TABLE.id) {
    if (camp.period === 2) { await say(null, ['A mesa de arranjos está coberta. Volte pela manhã ou à tarde.']); return; }
    const flower = await say(null, [recipe.request, 'Qual maço você separa?'], [
      ...BOUQUET_FLOWERS, { id: '', label: 'Voltar depois' },
    ]);
    if (!flower || c !== camp) return;
    const wrapping = await say(null, ['Como o arranjo deve ser protegido para a entrega?'], [
      ...BOUQUET_PACKAGES, { id: '', label: 'Voltar depois' },
    ]);
    if (!wrapping || c !== camp) return;
    const result = packFlowerOrder(camp, flower, wrapping);
    if (!result) return;
    if (!result.packed) {
      await say(null, [result.missing === 'flores'
        ? 'O maço separado não combina com a ficha. Confira a cor e o tipo de flor que pediram.'
        : 'A proteção escolhida deixa o arranjo exposto. Confira se o pedido fala de água ou de vento.']);
      return;
    }
    save();
    toast(`Arranjo pronto · Leve ao ${recipe.recipient}`);
    return;
  }
  if (!flowerRecipientReady(camp, order)) {
    await say(null, ['O destino está fechado. O arranjo continua guardado.']);
    return;
  }
  const choice = await say(null, [order === 'hospital'
    ? 'A bandeja fica livre de prontuários. Deixe o arranjo na recepção para Kaede conferir.'
    : 'O suporte perto do Memorial tem um gancho para o cordão. Prenda os ramos antes de sair.'], [
    { id: 'entregar', label: 'Entregar o arranjo' }, { id: '', label: 'Voltar depois' },
  ]);
  if (choice !== 'entregar' || c !== camp || !deliverFlowerOrder(camp, order)) return;
  save();
  refresh();
  await say(null, [
    recipe.receipt,
    `+${FLOWER_REWARD.xp} XP · +${FLOWER_REWARD.ryo} ryō · Mais confiança de Ino · ${order === 'hospital' ? '1 compressa de Kaede' : '+1 reputação'}`,
  ]);
}

async function visitCargoStation(camp: Campaign, id: string) {
  const run = akimichiCargo(camp);
  const cancel = { id: 'interromper', label: 'Interromper circuito' };
  const later = { id: '', label: 'Continuar carregando' };
  if (id !== AKIMICHI_PAVILION.id) {
    if (!run || run.step === 'volta' || run.target.id !== id) return;
    const label = run.step === 'ida' ? 'Conferir a baliza' : 'Apoiar o fardo no cavalete';
    const choice = await say(null, [run.target.label], [{ id: 'marcar', label }, cancel, later]);
    if (c !== camp) return;
    if (choice === 'marcar' && advanceAkimichiCargo(camp, id)) {
      toast(`Fardo conferido · Próximo ponto: ${akimichiCargo(camp)?.target.label}`);
    } else if (choice === 'interromper' && stopAkimichiCargo(camp)) {
      toast('Fardo guardado · Circuito interrompido');
    } else return;
    save();
    refresh();
    return;
  }

  if (visitAkimichiPavilion(camp)) save();
  if (run) {
    const load = AKIMICHI_LOADS[run.load];
    const ready = run.step === 'volta' && camp.stamina >= load.stamina;
    const line = run.step !== 'volta' ? `Seu próximo ponto é ${run.target.label}.`
      : ready ? `As duas marcas estão conferidas. A entrega custa 1 ação e ${load.stamina} RES.`
        : `Você precisa de ${load.stamina} RES para concluir. Pode guardar o fardo e voltar depois.`;
    const choice = await say(null, [line], [
      ...(ready ? [{ id: 'entregar', label: 'Devolver o fardo e concluir' }] : []),
      cancel, later,
    ]);
    if (c !== camp) return;
    if (choice === 'entregar') {
      const result = finishAkimichiCargo(camp);
      if (!result) return;
      toast(`Circuito concluído · Treino de ${load.strengthXp ? 'Força e Resistência' : 'Resistência'}`);
      if (result.nightfall) showNightfall();
    } else if (choice === 'interromper' && stopAkimichiCargo(camp)) {
      toast('Fardo guardado · Circuito interrompido');
    } else return;
    save();
    refresh();
    return;
  }

  if (!akimichiPavilionOpen(camp)) {
    await say(null, ['Os fardos estão guardados. Chōji abre o circuito depois das primeiras missões Genin, quando a vila está tranquila.']);
    return;
  }
  if (akimichiPavilionDone(camp)) {
    await say(null, ['Você já entregou um fardo hoje. Amanhã os fardos estarão prontos para outra volta.']);
    return;
  }
  if (!akimichiPavilionInvitation(camp)) {
    await say(null, [`O circuito recebe membros do clã Akimichi e visitantes com ${AKIMICHI_PAVILION_TRUST} de confiança com Chōji.`]);
    return;
  }
  if (!akimichiCargoMayStart(camp)) {
    await say(null, ['Chōji acompanha o circuito à tarde, quando estiver no pátio e você tiver uma ação disponível.']);
    return;
  }

  const { leve, reforcado } = AKIMICHI_LOADS;
  const choice = await say(null, [
    'Leve o fardo até a baliza, passe pelo cavalete e volte aqui. Você gasta a ação e a resistência na entrega.',
    `Leve · Resistência · ${leve.stamina} RES. Reforçado · Força e Resistência · Força ${reforcado.strength} e ${reforcado.stamina} RES.`,
  ], [
    { id: 'leve', label: 'Carregar o fardo leve' },
    { id: 'reforcado', label: 'Carregar o fardo reforçado' },
    { id: '', label: 'Voltar depois' },
  ]);
  if (c !== camp || (choice !== 'leve' && choice !== 'reforcado')) return;
  if (!startAkimichiCargo(camp, choice)) {
    const load = AKIMICHI_LOADS[choice];
    await say(null, [camp.stats.Força < load.strength
      ? `O fardo reforçado exige Força ${load.strength}.`
      : `Você precisa de ${load.stamina} RES para levar esse fardo.`]);
    return;
  }
  save();
  refresh();
  toast('Fardo recolhido · Siga até a baliza');
}

async function visitScentStation(camp: Campaign, id: string) {
  const station = INUZUKA_SCENT_STATIONS.find(point => point.id === id);
  const partner = inuzukaYardCompanion(camp);
  if (station) {
    if (!partner || !readInuzukaScent(camp, station)) return;
    save();
    refresh();
    await say(null, [`${partner.name} fareja a amostra. ${inuzukaScentClue(camp, station)}.`]);
    return;
  }

  const kiba = npcs.find(npc => npc.id === 'kiba');
  const who = kiba ? { name: kiba.name, actor: kiba.actor } : null;
  if (inuzukaScentActive(camp)) {
    const notes = inuzukaScentNotes(camp);
    const missing = INUZUKA_SCENT_STATIONS.filter(point => !notes.includes(point));
    const choose = !missing.length && camp.stamina >= INUZUKA_SCENT_COST;
    const line = missing.length ? `Falta conferir ${missing.map(point => `${point.label.toLowerCase()} ${point.direction}`).join(' e ')}.`
      : choose ? 'Qual amostra deixou o mesmo cheiro no pano?'
        : `Você precisa de ${INUZUKA_SCENT_COST} RES para encerrar a pista com a dupla.`;
    const choice = await say(who, [`Amostra de referência · ${INUZUKA_REFERENCE_SCENT}.`, line], [
      ...(choose ? notes.map(point => ({ id: point.id, label: point.label })) : []),
      { id: 'parar', label: 'Interromper o treino' }, { id: '', label: 'Voltar à pista' },
    ]);
    if (c !== camp || !choice) return;
    if (choice === 'parar') {
      if (stopInuzukaScent(camp)) { save(); refresh(); toast('Amostras guardadas · Treino interrompido'); }
      return;
    }
    const result = finishInuzukaScent(camp, choice);
    if (!result) return;
    if (!result.matched) {
      await say(who, ['Esse cheiro é diferente do pano. Compare as duas anotações no Diário e tente de novo.']);
      return;
    }
    if (result.nightfall) showNightfall();
    save();
    refresh();
    toast(result.ownPartner ? `Pista concluída · Percepção e vínculo com ${result.ownPartner.name}` : 'Pista concluída · Treino de Percepção');
    return;
  }

  if (!inuzukaYardOpen(camp)) {
    await say(who, ['O canil está aberto para visita. Kiba prepara os exercícios quando a vila está tranquila, depois das primeiras missões Genin.']);
    return;
  }
  if (inuzukaYardDone(camp)) {
    await say(who, ['A dupla já fez a pista hoje. Volte em outra tarde para encontrar as amostras em novas posições.']);
    return;
  }
  if (!inuzukaYardAccess(camp)) {
    await say(who, [`Os Inuzuka podem treinar aqui. Kiba empresta Akamaru para visitantes com ${INUZUKA_YARD_TRUST} de confiança.`]);
    return;
  }
  if (!inuzukaScentCanStart(camp)) {
    await say(who, ['A pista funciona à tarde, com Kiba no canil e uma ação disponível.']);
    return;
  }
  if (camp.stamina < INUZUKA_SCENT_COST) {
    await say(who, [`Recupere ${INUZUKA_SCENT_COST} RES antes de sair com a dupla.`]);
    return;
  }
  const name = partner?.name ?? 'Akamaru';
  const choice = await say(who, [
    `Amostra de referência · ${INUZUKA_REFERENCE_SCENT}. Passe com ${name} pelos dois recipientes e volte para comparar.`,
    `A confirmação custa 1 ação e ${INUZUKA_SCENT_COST} RES e treina Percepção.`,
  ], [{ id: 'comecar', label: `Examinar a pista com ${name}` }, { id: '', label: 'Voltar depois' }]);
  if (choice === 'comecar' && c === camp && startInuzukaScent(camp)) {
    escortTrail = [];
    save();
    refresh();
  }
}

async function visitGardenStation(camp: Campaign, id: string) {
  const trial = aburameGardenTrial(camp);
  const cancel = { id: 'parar', label: 'Interromper o treino' };
  const later = { id: '', label: 'Voltar ao horto' };
  const stop = () => {
    if (stopAburameGardenTrial(camp)) { save(); refresh(); toast('Insetos recolhidos · Treino interrompido'); }
  };
  if (id !== ABURAME_GARDEN_DESK.id) {
    if (!trial || trial.step === 'relato') return;
    if (trial.step === 'escolha') {
      const route = (['oeste', 'leste'] as const).find(side => ABURAME_GARDEN_LANES[side].id === id);
      if (!route) return;
      const choice = await say(null, [`Este anteparo fica a ${route}. Os insetos podem partir da borda abrigada.`], [
        { id: 'enviar', label: 'Enviar os batedores por aqui' }, cancel, later,
      ]);
      if (c !== camp) return;
      if (choice === cancel.id) { stop(); return; }
      if (choice !== 'enviar') return;
      if (!dispatchGardenScouts(camp, route)) {
        await say(null, [`É preciso ter ${ABURAME_GARDEN_COST} CH e uma porção livre para enviar os batedores.`]);
        return;
      }
      gardenLaunchAt = clock;
      save(); refresh();
      toast(aburameGardenTrial(camp)?.step === 'recuo' ? 'O vento trouxe os batedores de volta ao anteparo' : 'Os batedores seguem para a pedra de pouso');
      return;
    }
    if (id !== trial.target.id) return;
    const choice = await say(null, [trial.step === 'recuo'
      ? 'Os batedores voltaram ao ponto de partida. Recolha-os antes de tentar o outro anteparo.'
      : 'Os batedores se juntaram na pedra. Recolha a porção antes de relatar o voo a Shino.'], [
      { id: 'recolher', label: 'Recolher os batedores' }, cancel, later,
    ]);
    if (c !== camp) return;
    if (choice === cancel.id) { stop(); return; }
    if (choice === 'recolher' && gatherGardenScouts(camp)) { save(); refresh(); }
    return;
  }

  const shino = npcs.find(npc => npc.id === 'shino');
  const who = shino ? { name: shino.name, actor: shino.actor } : null;
  const wind = `Vento vindo de ${aburameGardenWind(camp)}. Escolha o anteparo do mesmo lado para proteger a saída.`;
  if (trial) {
    const ready = trial.step === 'relato';
    const choice = await say(who, [ready
      ? 'A porção inteira voltou. Confirme o voo para registrar o treino.'
      : trial.step === 'escolha' ? wind : `A próxima parada é ${trial.target.label}.`], [
      ...(ready ? [{ id: 'concluir', label: 'Confirmar o voo com Shino' }] : []), cancel, later,
    ]);
    if (c !== camp) return;
    if (choice === cancel.id) { stop(); return; }
    if (choice !== 'concluir') return;
    const result = finishAburameGardenTrial(camp);
    if (!result) { await say(who, [`A confirmação exige ${ABURAME_GARDEN_COST} CH e uma porção livre da colônia.`]); return; }
    if (result.nightfall) showNightfall();
    save(); refresh();
    toast(result.mastery > 0 ? 'Voo concluído · Inteligência e domínio da Colônia' : 'Voo concluído · Treino de Inteligência');
    return;
  }

  if (!aburameGardenOpen(camp)) {
    await say(who, ['O horto está aberto para visita. Shino organiza os voos depois das primeiras missões Genin, quando a vila está tranquila.']);
    return;
  }
  if (aburameGardenDone(camp)) {
    await say(who, ['Os batedores já completaram o voo de hoje. Volte em outra tarde.']);
    return;
  }
  if (!aburameGardenAccess(camp)) {
    await say(who, [`Os Aburame treinam com a colônia. Para orientar visitantes, preciso de ${ABURAME_GARDEN_TRUST} de confiança.`]);
    return;
  }
  if (!aburameGardenCanStart(camp)) {
    await say(who, ['O treino acontece à tarde, quando Shino está no horto e você tem uma ação disponível.']);
    return;
  }
  const colony = aburameGardenColony(camp);
  if (!colony.available || camp.chakra < ABURAME_GARDEN_COST) {
    await say(who, [colony.available ? `Recupere ${ABURAME_GARDEN_COST} CH antes do voo.`
      : 'Todas as suas porções ainda estão em reconhecimento. Recolha-as na Floresta antes de treinar.']);
    return;
  }
  const choice = await say(who, [
    wind,
    `${colony.own ? 'Use uma porção livre da sua colônia.' : 'Preparei alguns batedores para a prática.'} O relatório custa 1 ação e ${ABURAME_GARDEN_COST} CH.`,
  ], [{ id: 'comecar', label: 'Preparar o voo de retorno' }, { id: '', label: 'Voltar depois' }]);
  if (choice === 'comecar' && c === camp && startAburameGardenTrial(camp)) { save(); refresh(); }
}

async function visitSealRoomStation(camp: Campaign, id: string) {
  const trial = sealRoomTrial(camp);
  if (id === SEAL_ROOM_INDEX.id) {
    if (trial) {
      const decision = await say(null, [
        sealRoomBrief(camp, trial.mode).goal, `Próximo ponto: ${trial.target.label}.`,
      ], [{ id: 'parar', label: 'Guardar o molde e interromper' }, { id: '', label: 'Continuar o exercício' }]);
      if (decision === 'parar' && c === camp && stopSealRoomTrial(camp)) { save(); refresh(); }
      return;
    }
    if (!sealRoomUnlocked(camp)) {
      await say(null, ['A estante é de consulta. Os moldes de treino ficam disponíveis depois das primeiras missões Genin.']);
      return;
    }
    if (sealRoomDone(camp)) { await say(null, ['O trabalho de hoje já foi registrado. Volte em outra tarde.']); return; }
    if (camp.period !== 1 || camp.actions < 1) { await say(null, ['Os moldes estão guardados. Volte à tarde com uma ação disponível.']); return; }
    const { conservacao, restauro } = SEAL_ROOM_MODES;
    const choice = await say(null, [
      'Escolha um molde, trace o selo e leve o papel à caixa de aferição. O relatório usa uma ação.',
      ...(sealRoomRestoration(camp) ? ['A cópia do caderno da margem está aberta na página dos selos de restauro.'] : []),
    ], [
      { id: 'conservacao', label: `${conservacao.title} (${conservacao.chakra} CH)` },
      ...(sealRoomRestoration(camp) ? [{ id: 'restauro', label: `${restauro.title} (${restauro.chakra} CH)` }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (c !== camp || (choice !== 'conservacao' && choice !== 'restauro')) return;
    if (!startSealRoomTrial(camp, choice)) {
      await say(null, [`Recupere ${SEAL_ROOM_MODES[choice].chakra} CH antes de separar o molde.`]);
      return;
    }
    save(); refresh();
    toast('Molde separado · Vá à mesa de traçado');
    return;
  }

  if (!trial || id !== trial.target.id) {
    await say(null, [trial ? `Seu trabalho continua em ${trial.target.label.toLowerCase()}.` : 'Escolha um molde no catálogo antes de começar.']);
    return;
  }
  if (id === SEAL_ROOM_TRACE.id) {
    const mold = await say(null, [
      sealRoomBrief(camp, trial.mode).goal,
      `${SEAL_ROOM_MOLDS.anel.description} ${SEAL_ROOM_MOLDS.intervalos.description}`,
    ], [
      { id: 'anel', label: SEAL_ROOM_MOLDS.anel.label },
      { id: 'intervalos', label: SEAL_ROOM_MOLDS.intervalos.label },
      { id: '', label: 'Voltar ao catálogo' },
    ]);
    if (c !== camp || (mold !== 'anel' && mold !== 'intervalos')) return;
    if (!checkSealRoomMold(camp, mold)?.matches) {
      await say(null, ['Esse desenho não atende à condição do papel. Compare a função dos dois moldes e tente de novo.']);
      return;
    }
    const setup = SEAL_ROOM_MODES[trial.mode];
    const exercise = new SealsGame(setup.seals, seededRand(), setup.seconds);
    exercise.title = setup.title;
    exercise.help = `Repita os selos destacados. A sequência precisa de ${Math.round(setup.pass * 100)} pontos para firmar o traçado.`;
    const score = await runMini(exercise, true);
    if (score === null || c !== camp) return;
    const result = recordSealRoomTrace(camp, mold, score);
    if (!result) return;
    if (!result.passed) { await say(null, ['O traçado se apagou. Você pode repetir a sequência, sem gastar chakra.']); return; }
    save(); refresh();
    toast('Traçado estável · Siga até a caixa de aferição');
    return;
  }

  const setup = SEAL_ROOM_MODES[trial.mode];
  const ready = camp.chakra >= setup.chakra;
  const choice = await say(null, [ready
    ? `O papel reagiu como previsto. Registrar o molde custa 1 ação e ${setup.chakra} CH.`
    : `Recupere ${setup.chakra} CH para aferir o selo.`], [
    ...(ready ? [{ id: 'gravar', label: 'Aferir o selo e registrar' }] : []), { id: '', label: 'Voltar depois' },
  ]);
  if (choice !== 'gravar' || c !== camp) return;
  const result = finishSealRoomTrial(camp);
  if (!result) return;
  if (result.nightfall) showNightfall();
  save(); refresh();
  toast(result.mastery > 0 ? 'Restauro concluído · Fūinjutsu e domínio do Selo de Dissipação' : 'Selo registrado · Treino de Fūinjutsu');
}

async function visitUchihaCourtyardStation(camp: Campaign, id: string) {
  const placement = uchihaCourtyardRecord(camp);
  if (id === UCHIHA_COURT_BOARD.id) {
    await say(null, [placement === 'arquivo'
      ? 'A cópia pública confirma a ordem das rondas e o posto de destino. Os nomes das famílias foram retirados.'
      : 'Deixe as lanternas apagadas depois do uso. Os avisos de patrulha ficam aqui para quem cruza a travessa.']);
    return;
  }

  const trial = uchihaLanternTrial(camp);
  const lantern = UCHIHA_LANTERNS.find(point => point.id === id);
  if (lantern) {
    if (!trial) return;
    if (trial.lit.includes(lantern)) { await say(null, ['Esta lanterna já está acesa.']); return; }
    const decision = await say(null, [lantern.label], [
      { id: 'acender', label: 'Acender com a Chama de Vigília' }, { id: '', label: 'Continuar a ronda' },
    ]);
    if (decision !== 'acender' || c !== camp) return;
    const result = lightUchihaLantern(camp, lantern);
    if (!result) return;
    save(); refresh();
    toast(result.right ? 'Lanterna acesa' : 'Fora da ordem · Consulte a ronda no Diário e recomece');
    return;
  }

  if (!placement) {
    await say(null, ['A mesa está coberta. Aki organiza os registros de patrulha na Torre do Hokage.']);
    return;
  }
  if (trial) {
    const ready = trial.count === trial.order.length;
    const line = ready ? `As três lanternas estão acesas. O registro custa 1 ação e ${UCHIHA_LANTERN_COST} CH.`
      : trial.order.map(point => point.label).join(' → ');
    const choice = await say(null, [line], [
      ...(ready ? [{ id: 'registrar', label: 'Registrar a ronda' }] : []),
      { id: 'parar', label: 'Apagar as lanternas e interromper' }, { id: '', label: 'Continuar a ronda' },
    ]);
    if (c !== camp) return;
    if (choice === 'parar' && stopUchihaLanternTrial(camp)) { save(); refresh(); return; }
    if (choice !== 'registrar') return;
    const result = finishUchihaLanternTrial(camp);
    if (!result) { await say(null, [`Recupere ${UCHIHA_LANTERN_COST} CH para registrar a ronda.`]); return; }
    if (result.nightfall) showNightfall();
    save(); refresh();
    toast(result.mastery > 0 ? 'Ronda registrada · Controle de chakra e domínio da Chama' : 'Ronda registrada · Controle de chakra');
    return;
  }

  const watchfire = watchfireTrial(camp);
  const order = uchihaLanternOrder(camp).map(point => point.label).join(' → ');
  const canTrain = !watchfire && !uchihaLanternDone(camp) && camp.period === 1 && camp.actions > 0;
  const canLearn = !!watchfire && (camp.period === 1 ? camp.actions > 0 : extraTrainingLeft(camp) > 0);
  const choice = await say(null, [
    placement === 'reservado' ? 'O envelope familiar está lacrado. A sequência da vigília foi separada para praticar.'
      : 'A guia anotada foi guardada aqui. O arquivo da Torre recebeu somente a versão sem nomes.',
    watchfire ? 'A sequência da guia ensina a Chama de Vigília.'
      : uchihaLanternDone(camp) ? 'A ronda de hoje já está registrada. A ordem muda na próxima tarde.'
        : canTrain ? `Ordem de hoje: ${order}.` : 'A ronda pode ser praticada à tarde com uma ação disponível.',
  ], [
    ...(canLearn ? [{ id: 'tecnica', label: 'Estudar a técnica do registro' }] : []),
    ...(canTrain ? [{ id: 'ronda', label: `Iniciar a ronda (${UCHIHA_LANTERN_COST} CH na entrega)` }] : []),
    { id: '', label: 'Voltar ao pátio' },
  ]);
  if (c !== camp) return;
  if (choice === 'tecnica' && watchfire) { await trainWatchfire(camp, watchfire); return; }
  if (choice === 'ronda') {
    if (!startUchihaLanternTrial(camp)) { await say(null, [`Separe ${UCHIHA_LANTERN_COST} CH antes da ronda.`]); return; }
    save(); refresh();
  }
}

async function deliverSenjuAnnex(camp: Campaign) {
  const trial = senjuAnnexTrial(camp);
  if (trial?.step !== 'entregar') return;
  const request = SENJU_ANNEX_REQUESTS[trial.request];
  const ready = camp.stamina >= request.stamina;
  const choice = await say(KAEDE, [ready
    ? `Vou receber ${request.title.toLocaleLowerCase('pt-BR')}. A entrega usa 1 ação e ${request.stamina} RES.`
    : `Você precisa de ${request.stamina} RES para concluir. O volume pode aguardar com você.`], [
    ...(ready ? [{ id: 'entregar', label: 'Conferir e entregar a Kaede' }] : []), { id: '', label: 'Voltar depois' },
  ]);
  if (choice !== 'entregar' || c !== camp) return;
  const result = finishSenjuAnnexTrial(camp);
  if (!result) return;
  if (result.nightfall) showNightfall();
  save(); refresh();
  await say(KAEDE, [result.reserve
    ? 'Reserva recebida. Separei uma compressa de Kaede para você. O treino também reforçou seu Segundo Fôlego.'
    : 'O volume está conferido. Vou levar o material para o plantão.']);
}

async function visitSenjuAnnexStation(camp: Campaign, id: string) {
  const trial = senjuAnnexTrial(camp);
  const request = trial && SENJU_ANNEX_REQUESTS[trial.request];
  if (id === SENJU_ANNEX_REGISTER.id) {
    if (trial && request) {
      const choice = await say(null, [request.note], [
        { id: 'parar', label: 'Guardar o volume e interromper' }, { id: '', label: 'Continuar a reposição' },
      ]);
      if (choice === 'parar' && c === camp && stopSenjuAnnexTrial(camp)) { save(); refresh(); }
      return;
    }
    if (!senjuAnnexOpen(camp) || camp.period !== 1 || camp.actions < 1) {
      await say(null, ['O livro fica disponível para entregas à tarde, com o Hospital atendendo e uma ação livre.']);
      return;
    }
    if (senjuAnnexDone(camp)) { await say(null, ['A reposição de hoje já foi entregue. Amanhã haverá um novo pedido.']); return; }
    const daily = senjuAnnexDaily(camp);
    const choice = await say(null, [SENJU_ANNEX_REQUESTS[daily].note], [
      { id: daily, label: `Preparar ${SENJU_ANNEX_REQUESTS[daily].title.toLocaleLowerCase('pt-BR')}` },
      ...(senjuAnnexReserve(camp) ? [{ id: 'ronda', label: 'Preparar a reserva da ronda' }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (c !== camp || (choice !== daily && choice !== 'ronda') || !startSenjuAnnexTrial(camp, choice)) return;
    save(); refresh();
    toast('Pedido anotado no Diário');
    return;
  }

  const stock = (['linho', 'kits', 'reserva'] as const).find(kind => SENJU_ANNEX_SHELVES[kind].id === id);
  if (stock) {
    const shelf = SENJU_ANNEX_SHELVES[stock];
    if (trial?.step !== 'separar') { await say(null, [shelf.label + '. Confira o pedido no livro.']); return; }
    const choice = await say(null, [shelf.label], [
      { id: 'separar', label: 'Separar este material' }, { id: '', label: 'Continuar procurando' },
    ]);
    if (choice !== 'separar' || c !== camp) return;
    const result = pickSenjuAnnexStock(camp, stock);
    if (!result) return;
    if (!result.matches) { await say(null, ['Este material não consta no pedido. Consulte o Diário e confira outra prateleira.']); return; }
    save(); refresh();
    toast('Material separado · Vá à bancada');
    return;
  }

  if (!trial || !request) { await say(null, ['Escolha um pedido no livro antes de usar a bancada.']); return; }
  const recovery = senjuAnnexBreath(camp);
  const choice = await say(null, [
    trial.step === 'embalar' ? request.note
      : trial.step === 'entregar' ? 'O volume está pronto. Leve-o à recepção.' : 'Separe o material na prateleira indicada no pedido.',
  ], [
    ...(trial.step === 'embalar' ? Object.values(SENJU_PACKAGES) : []),
    ...(recovery ? [{ id: 'folego', label: `Usar Segundo Fôlego (${SENJU_BREATH_COST} CH · +${recovery} RES)` }] : []),
    { id: '', label: 'Voltar' },
  ]);
  if (c !== camp) return;
  if (choice === 'folego') {
    const amount = breatheInSenjuAnnex(camp);
    if (amount) { save(); refresh(); toast(`Segundo Fôlego · +${amount} RES`); }
    return;
  }
  if (choice !== 'cesto' && choice !== 'caixa') return;
  const packed = packSenjuAnnex(camp, choice);
  if (!packed) return;
  if (!packed.matches) { await say(null, ['A embalagem não atende ao pedido. O material continua na bancada.']); return; }
  save(); refresh();
  toast('Volume pronto · Entregue a Kaede');
}

async function visitSarutobiPostStation(camp: Campaign, id: string) {
  const trial = sarutobiPostTrial(camp);
  if (id === SARUTOBI_POST_BOOK.id) {
    if (trial) {
      const choice = await say(null, [
        trial.copied ? 'Seu código já foi conferido. Termine o turno no braseiro.' : 'A outra ponta está pronta. Observe o código no mirante.',
      ], [{ id: 'parar', label: 'Interromper o turno' }, { id: '', label: 'Continuar o turno' }]);
      if (choice === 'parar' && c === camp && stopSarutobiPostTrial(camp)) { save(); refresh(); }
      return;
    }
    if (!sarutobiPostOpen(camp) || camp.period !== 1 || camp.actions < 1) {
      await say(null, ['Os turnos de prática acontecem à tarde, com a guarda em serviço e uma ação disponível.']);
      return;
    }
    if (sarutobiPostDone(camp)) { await say(null, ['A ronda já confirmou seu sinal hoje. Volte em outra tarde.']); return; }
    const { lanterna, brasa } = SARUTOBI_POST_COSTS;
    const choice = await say(null, ['Leia o sinal da ronda no mirante e repita o código. Depois, confirme a resposta no braseiro. O registro usa uma ação.'], [
      { id: 'lanterna', label: `Treinar com a lanterna de mão (${lanterna.stamina} RES)` },
      ...(sarutobiPostAdvanced(camp) ? [{ id: 'brasa', label: `Treinar com Brasa de Cobertura (${brasa.chakra} CH)` }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (c !== camp || (choice !== 'lanterna' && choice !== 'brasa')) return;
    if (!startSarutobiPostTrial(camp, choice, seededRand())) {
      const cost = SARUTOBI_POST_COSTS[choice];
      await say(null, [`Recupere ${cost.chakra ? `${cost.chakra} CH` : `${cost.stamina} RES`} antes do turno.`]);
      return;
    }
    save(); refresh();
    toast('Turno aberto · Vá ao mirante');
    return;
  }

  if (id === SARUTOBI_POST_LENS.id) {
    if (!trial || trial.copied) {
      await say(null, [trial ? 'O sinal já foi lido. A ronda espera a resposta.' : 'Abra um turno no livro para que a ronda envie o código.']);
      return;
    }
    const exercise = new WatchSignalGame(trial.code);
    const score = await runMini(exercise, true);
    if (score === null || c !== camp) return;
    if (!copySarutobiPostSignal(camp, exercise.response)) {
      await say(null, ['O código não conferiu. Você pode observar a mesma sequência outra vez.']);
      return;
    }
    save(); refresh();
    toast('Código conferido · Vá ao braseiro de resposta');
    return;
  }

  if (!trial?.copied) { await say(null, ['Registre o código no mirante antes de responder.']); return; }
  const cost = SARUTOBI_POST_COSTS[trial.mode];
  const ready = camp.chakra >= cost.chakra && camp.stamina >= cost.stamina;
  const price = cost.chakra ? `${cost.chakra} CH` : `${cost.stamina} RES`;
  const choice = await say(null, [ready ? `A ronda aguarda seu sinal. A resposta custa 1 ação e ${price}.` : `Recupere ${price} antes da resposta.`], [
    ...(ready ? [{ id: 'enviar', label: trial.mode === 'brasa' ? 'Responder com Brasa de Cobertura' : 'Responder com a lanterna' }] : []),
    { id: '', label: 'Voltar depois' },
  ]);
  if (choice !== 'enviar' || c !== camp) return;
  const result = finishSarutobiPostTrial(camp);
  if (!result) return;
  if (result.nightfall) showNightfall();
  save(); refresh();
  toast(result.mastery > 0 ? 'A ronda recebeu o sinal · Percepção e domínio da Brasa' : 'A ronda recebeu o sinal · Treino de Percepção');
}

async function visitFumaPostStation(camp: Campaign, id: string) {
  const trial = fumaPostTrial(camp);
  if (id === FUMA_POST_RACK.id) {
    if (trial) {
      const ready = trial.hits === trial.total && fumaPostInstructor(camp)
        && camp.stamina >= FUMA_POST_COST[trial.mode] && camp.actions > 0;
      const text = ready ? 'Devolva a shuriken de treino e registre o circuito.'
        : trial.hits === trial.total ? 'O circuito está registrado na ficha. Volte com Tenten presente, uma ação e fôlego para concluir.'
          : `A ficha marca ${trial.hits} de ${trial.total} acertos. Próximo alvo · ${trial.target.label}.`;
      const choice = await say(null, [text], [
        ...(ready ? [{ id: 'registrar', label: 'Registrar circuito (1 ação)' }] : []),
        { id: 'parar', label: 'Devolver o equipamento e interromper' }, { id: '', label: 'Voltar ao posto' },
      ]);
      if (c !== camp) return;
      if (choice === 'parar' && stopFumaPost(camp)) { save(); refresh(); }
      if (choice !== 'registrar') return;
      const result = finishFumaPost(camp);
      if (!result) return;
      if (result.nightfall) showNightfall();
      save(); refresh();
      toast(result.mastery ? 'Circuito completo · Bukijutsu e domínio da Shuriken de Retorno' : 'Circuito completo · Treino de Bukijutsu');
      return;
    }
    if (!fumaPostInstructor(camp) || camp.actions < 1) {
      await say(null, ['A bancada abre à tarde quando Tenten está no posto. Reserve uma ação para registrar o circuito.']);
      return;
    }
    if (fumaPostDone(camp)) { await say(null, ['O circuito de hoje já foi registrado. Volte em outra tarde.']); return; }
    if (!fumaPostAccess(camp)) {
      await say(null, [`Tenten empresta o equipamento a Fūma e visitantes com ${FUMA_POST_TRUST} de confiança.`]);
      return;
    }
    const choice = await say(null, [
      'Os anteparos recolhem os discos que caem. Use o equipamento da bancada e pratique os dois lados antes de voltar para registrar.',
      'O jogo só desconta a ação e o fôlego quando você registra o circuito.',
    ], [
      { id: 'madeira', label: `Circuito de madeira (${FUMA_POST_COST.madeira} RES)` },
      ...(fumaPostAdvanced(camp) ? [{ id: 'retorno', label: `Circuito de retorno (${FUMA_POST_COST.retorno} RES)` }] : []),
      { id: '', label: 'Voltar depois' },
    ]);
    if (c !== camp || (choice !== 'madeira' && choice !== 'retorno')) return;
    if (!startFumaPost(camp, choice)) {
      await say(null, [`Recupere ${FUMA_POST_COST[choice]} RES para começar o circuito.`]);
      return;
    }
    save(); refresh();
    toast('Circuito aberto · Comece pela Pista do Cedro');
    return;
  }

  if (!trial || trial.target.id !== id) {
    await say(null, [trial ? `Próxima parada · ${trial.target.label}.` : 'Retire o equipamento e a ficha na bancada primeiro.']);
    return;
  }
  if (!fumaPostInstructor(camp) || camp.actions < 1) {
    await say(null, ['Aguarde Tenten e reserve uma ação para continuar.']);
    return;
  }
  const ring = FUMA_POST_RANGES.find(point => point.id === id);
  if (!ring) return;
  const choice = await say(null, [
    `Tenten ajustou o anel para a faixa ${trial.lane}. Faça o arco nessa faixa e troque de lado para receber o disco.`,
  ], [{ id: 'mira', label: 'Preparar o arremesso' }, { id: '', label: 'Voltar à pista' }]);
  if (choice !== 'mira' || c !== camp) return;
  const exercise = new FumaReturnTrial({ lane: trial.lane }, playerActor(), calm.matches, () => {
    if (c !== camp) return false;
    audio.sfx('strike');
    return true;
  }, 'O anteparo recolheu o disco');
  const score = await runMini(exercise, true);
  if (score === null || c !== camp) return;
  if (score !== 1 || !hitFumaPostRange(camp, ring.id)) {
    await say(null, ['O anteparo recolheu o disco. Você pode tentar de novo nesta pista.']);
    return;
  }
  save(); refresh();
  const next = fumaPostTrial(camp);
  if (next) toast(next.hits === next.total ? 'Alvos conferidos · Volte à bancada' : `Alvo conferido · Siga para ${next.target.label}`);
}

async function useSpot(id: string) {
  if (!c) return;
  const entrance = CLAN_ENTRANCES.find(route => route.from === c?.map && route.door.id === id);
  if (entrance) {
    const closure = entrance.closure(c);
    if (closure) {
      const host = entrance.from === 'torre' ? TOWER_SENTRY : entrance.from === 'hospital' ? KAEDE : null;
      await say(host, [closure]);
      return;
    }
    const { x, y, dir } = entrance.entry;
    enterMap(entrance.to, x, y, dir);
    return;
  }
  if (c.map === FUMA_POST_MAP && id.startsWith('posto-fuma-')) { await visitFumaPostStation(c, id); return; }
  if (c.map === SARUTOBI_POST_MAP && id.startsWith('posto-sarutobi-')) { await visitSarutobiPostStation(c, id); return; }
  if (c.map === SENJU_ANNEX_MAP && id.startsWith('anexo-senju-')) { await visitSenjuAnnexStation(c, id); return; }
  if (c.map === UCHIHA_COURT_MAP && id.startsWith('patio-uchiha-')) { await visitUchihaCourtyardStation(c, id); return; }
  if (c.map === SEAL_ROOM_MAP && [SEAL_ROOM_INDEX.id, SEAL_ROOM_TRACE.id, SEAL_ROOM_CASE.id].includes(id)) {
    await visitSealRoomStation(c, id);
    return;
  }
  if (c.map === ABURAME_GARDEN_MAP && id.startsWith('horto-aburame-')) { await visitGardenStation(c, id); return; }
  if (c.map === INUZUKA_YARD_MAP && id.startsWith('canil-inuzuka-')) { await visitScentStation(c, id); return; }
  if (id === AKIMICHI_PAVILION.id || id.startsWith('pavilhao-akimichi-')) { await visitCargoStation(c, id); return; }
  if (id === YAMANAKA_SHOP.id) { await talkAtFlowerShop(c); return; }
  if (id.startsWith('floricultura-')) { await useFlowerOrderSpot(c, id); return; }
  if (id.startsWith('nara-bosque-')) { await visitNaraGrounds(c, id); return; }
  if (id === HYUGA_HOST.id || id === HYUGA_GATE.id || id === HYUGA_FLOOR_MARKS.id || id === HYUGA_FAMILY_NOTES.id) {
    await visitHyugaResidence(c, id); return;
  }
  if (id.startsWith('akimichi-')) { await visitAkimichiTrailSpot(c, id); return; }
  if (id.startsWith('yuki-')) { await inspectYukiSurveySpot(c, id); return; }
  if (c.map === YUKI_ROOM_MAP && [YUKI_ROOM_BOOK.id, YUKI_ROOM_BANK.id, YUKI_ROOM_GAUGE.id].includes(id)) {
    await visitYukiRoomStation(c, id); return;
  }
  if (c.map === CHINOIKE_ROOM_MAP && (id === CHINOIKE_ROOM_BOOK.id || id === CHINOIKE_ROOM_PLATE.id)) {
    await visitChinoikeRoomStation(c, id); return;
  }
  if (id.startsWith('chinoike-')) { await inspectChinoikeExpeditionSpot(c, id); return; }
  if (id.startsWith('fuma-')) { await inspectFumaFieldSpot(c, id); return; }
  if (c.map === KURAMA_ROOM_MAP && (id === KURAMA_ROOM_BOOK.id || id === KURAMA_ROOM_BELLS.id)) {
    await visitKuramaRoomStation(c, id); return;
  }
  if (id.startsWith('kurama-')) { await inspectKuramaEchoSpot(c, id); return; }
  if (c.map === KAGUYA_DRILL_MAP && (id === KAGUYA_DRILL_RACK.id || id === KAGUYA_DRILL_REST.id)) {
    await visitKaguyaDrill(c, id); return;
  }
  if (id.startsWith('kaguya-')) { await inspectKaguyaRescueSpot(c, id); return; }
  if (id.startsWith('sarutobi-')) { await inspectSarutobiSpot(c, id); return; }
  if (id.startsWith('senju-')) { await inspectSenjuDeliverySpot(c, id); return; }
  if (id.startsWith('inuzuka-')) { await inspectInuzukaPatrolSpot(c, id); return; }
  if (id.startsWith('aburame-')) { await inspectAburameScoutSpot(c, id); return; }
  if (id.startsWith('yamanaka-')) { await inspectYamanakaSignal(c, id); return; }
  if (id.startsWith('nara-')) { await inspectNaraCrossingSpot(c, id); return; }
  if (id.startsWith('hyuga-')) { await inspectHyugaPatrolSpot(c, id); return; }
  if (id.startsWith('uchiha-')) { await inspectUchihaClue(c, id); return; }
  if (id.startsWith('uzumaki-')) { await inspectUzumakiArchiveSpot(c, id); return; }
  if (c.map === 'cisterna') { await visitCistern(c, id); return; }
  if (c.map === 'bosque') {
    if (id === TRACKING_GLADE.id) await trainWoodsTracking();
    else if (id === RANGER_SHELTER.id) await say(null, [
      'O abrigo ainda tem o mapa da ronda pregado à parede. A trilha forma um circuito pelas duas pontes.',
      'Uma marca funda aponta para o Campo de Treino, a oeste.',
      ...(woodsMentorshipUnlocked(c) ? ['Na margem do mapa, há uma anotação com a letra de Iori. “Depois do almoço, faço exercícios na curva que desce do abrigo.”'] : []),
      ...(herbMission(c) === 'concluida' && !woodsSupply(c) && !woodsPatrolClosed(c)
        ? ['Um desenho antigo da ronda aponta para um marco baixo na margem oeste, a caminho da ponte sul.'] : []),
      ...(woodsSupply(c) === 'concluida' && cisternEntranceAvailable(c) && !c.seen.includes('cisterna')
        ? ['No verso da ficha da reserva, um traço sobe da clareira até as pedras. A anotação diz que ouviam água correndo atrás da rocha.'] : []),
    ]);
    else if (id === CISTERN_MOUTH.id) {
      const camp = c;
      const choice = await say(null, ['Uma escada gasta desce entre as pedras. O som do riacho vem de dentro.'], [
        { id: 'entrar', label: 'Descer pela passagem' }, { id: 'sair', label: 'Continuar pela floresta' },
      ]);
      if (choice === 'entrar' && canEnterCistern(camp)) enterMap('cisterna', CISTERN_ENTRY.x, CISTERN_ENTRY.y, CISTERN_ENTRY.dir);
    }
    else if (id === WOODS_MENTOR.id) await visitWoodsMentor(c);
    else if (id.startsWith('busca-iori-')) await investigateWoodsSearch(c, id);
    else if (id.startsWith('bosque-reserva-') || id.startsWith('bosque-resina-')) await visitWoodsSupplySpot(c, id);
    else await inspectWoodsHerb(c, id);
    return;
  }
  if (id === MEMORIAL_STONE.id && c.map === 'campo') { await readMemorial(c); return; }
  if (id === RELIEF_POST.id && c.map === 'rua') { await visitReliefPost(c); return; }
  if (id === VALE_REPORT.id && c.map === 'rua' && valleyReportPending(c)) {
    await reportValley(c);
    return;
  }
  const chapter = classicChapter(c);
  if (chapter?.id === 'invasao' && c.map === 'rua' && id.startsWith('invasao-') && chapterSpots(c, chapter).some(spot => spot.id === id)) {
    await evacuateInvasion(c, id);
    return;
  }
  if (chapter?.id === 'akatsuki' && c.map === 'rua' && id.startsWith('akatsuki-') && chapterSpots(c, chapter).some(spot => spot.id === id)) {
    await investigateAkatsuki(c, id);
    return;
  }
  if (chapter?.id === 'som' && c.map === 'floresta' && id.startsWith('resgate-') && chapterSpots(c, chapter).some(spot => spot.id === id)) {
    await investigateRescue(c, id);
    return;
  }
  if (chapter?.id === 'torre' && c.map === 'floresta' && id === FOREST_AMBUSH.id && !c.flags[id]) {
    await faceForestAmbush(c);
    return;
  }
  if (chapter?.id === 'vale' && c.map === 'vale' && (id === VALE_LOOKOUT.id || id === VALE_REST.id)
      && chapterSpots(c, chapter).some(spot => spot.id === id)) {
    await visitValley(c, id);
    return;
  }
  if (chapter?.area === 'suna' && c.map === 'suna' && id.startsWith('suna-') && chapterSpots(c, chapter).some(spot => spot.id === id)) {
    await visitSuna(c, id);
    return;
  }
  if (chapter?.area === c.map && pendingWaveStops(c, chapter.id).some(stop => stop.id === id)) {
    await investigateWaves(c, id);
    return;
  }
  if (chapter?.area === 'floresta' && c.map === 'floresta') {
    const routes = ['norte', 'sul'] as const;
    const route = routes.find(path => FOREST_ROUTES[path].scout.id === id);
    if (chapter.id === 'ceu' && route && !forestRoute(c)) {
      await scoutForestRoute(c, route);
      return;
    }
    const cache = routes.find(path => FOREST_ROUTES[path].cache.id === id);
    if (chapter.id === 'terra' && cache && findSpareScroll(c, cache)) {
      save();
      refresh();
      await say(null, [cache === 'norte'
        ? 'A marca no tronco aponta para um pergaminho avulso atrás da casca. O selo também é do Céu. Pode servir numa troca.'
        : 'A bolsa presa entre as pedras tem um segundo pergaminho do Céu. O selo está seco e inteiro. Pode servir numa troca.']);
      return;
    }
  }
  if (chapter?.area === c.map && id === `classico-${chapter.id}` && chapterSpots(c, chapter).some(spot => spot.id === id)) {
    await playChapter(c, chapter);
    return;
  }
  if (id === ROAD_TRACKS.id && followRoadTracks(c)) {
    save();
    await say(null, ['As rodas saíram do caminho junto ao riacho. As marcas apontam de volta para a mata, longe da ponte.', 'Sua equipe anota o desvio. Cruze a ponte e encontre um lugar para passar a noite.']);
    return;
  }
  if (id === ROAD_CAMP.id && reachRoadCamp(c)) {
    save();
    await say(null, ['A equipe escolhe um ponto alto para o acampamento. Daqui dá para vigiar a ponte sem expor a fogueira.', 'O barco de Tazuna está amarrado perto daqui. Examine o ponto de partida quando estiver pronto.']);
    return;
  }
  if (geninStage(c) === 'suprimentos' && !assignmentPaused(c)) {
    const index = SUPPLIES.findIndex((supply) => supply.id === id);
    if (index >= 0) {
      const member = teamMembers(c)[index];
      if (member && c.npcs[member]?.alive) { await say(null, [`${CHARACTERS[member].name} está logo ao lado. Confirme com o colega que este é o material certo.`]); return; }
      if (collectSupply(c, id)) { toast(`${SUPPLIES[index].label} recolhida.`); placeNpcs(); return; }
    }
  }
  if (geninStage(c) === 'selo-pistas' && !assignmentPaused(c)) {
    const index = SEAL_CLUES.findIndex((clue) => clue.id === id);
    if (index >= 0) {
      if (recordSealClue(c, id)) save();
      await say({ name: SEAL_CLUES[index].label }, [sealCase(c).clues[index]]);
      return;
    }
  }
  if (checkPatrolPost(c, id)) {
    save();
    await say(null, [id === 'patrulha-luz' ? 'A lanterna está acesa. A chama ilumina a entrada da trilha.' :
      'Você conferiu a fita da guarda e marcou a passagem. Maki espera adiante.']);
    placeNpcs();
    return;
  }
  if (id.startsWith('rastro-')) { await examineTrail(id); return; }
  if (id === 'tora' && geninStage(c) === 'busca' && !assignmentPaused(c)) { await catchTora(); return; }
  switch (id) {
    case 'quadro': {
      const shipment = bridgeShipment(c);
      if (canAdvanceLocalMission(c, shipment, 'conferencia')) {
        const choice = await say(null, [
          'Um manifesto tem a marca da Academia e lista giz e tinta. O outro tem o selo de um cais e lista arroz, sal e óleo.',
        ], [
          { id: 'cais', label: 'Levar o manifesto do cais' },
          { id: 'academia', label: 'Levar o manifesto da Academia' },
          { id: 'avisos', label: 'Ler os outros avisos' },
        ]);
        if (choice === 'cais' && advanceLocalMission(c, shipment, 'conferencia')) {
          save();
          await say(null, ['O selo do cais coincide com o pedido de Tazuna. Mostre o documento ao Sr. Gen.']);
          return;
        }
        if (choice === 'academia') {
          await say(null, ['O manifesto da Academia é de material para as aulas. O pedido de Tazuna segue para os trabalhadores do cais.']);
          return;
        }
      }
      if (c.quest === 'matricula-ficha') {
        c.quest = 'matricula-entrega';
        addLog(c, 'Você pegou a ficha de matrícula no quadro de avisos.');
        await say(null, ['Entre os avisos da semana está a ficha de matrícula com o selo da Academia.', 'Você a preenche ali mesmo. Agora é entregar a Iruka, o professor de colete verde em frente à escadaria.']);
      } else {
        await say(null, [`Aviso da Academia: exame de graduação no dia ${EXAM_DAY}. Prova prática: Bunshin no Jutsu.`, 'Embaixo, alguém desenhou um sapo com uma bandana. A tinta ainda está fresca.']);
      }
      return;
    }
    case HYUGA_DOJO_BOARD.id:
      await say(null, [
        'Manhã · Prática supervisionada por Neji no tatami. Consulte as marcas no alvo central.',
        'Tarde · Neji e Hinata seguem para o Campo de Treino quando estiverem na vila.',
        'A varanda da residência fica pelo corredor leste. Fale com Sayo sobre as visitas e o treino de passos.',
      ]);
      return;
    case HYUGA_DOJO_TARGET.id: return visitDojoPractice(c, { name: 'Neji', actor: actorFor('neji') });
    case HOSPITAL_DOOR.id: return enterHospital(c);
    case HOSPITAL_DESK.id: case HOSPITAL_PATIENT.id: case HOSPITAL_TABLE.id:
      if (c.map === 'hospital') await visitHospital(c, id);
      return;
    case TOWER_DOOR.id: return enterTower(c);
    case TOWER_RECEPTION.id: case TOWER_GUARD.id: case TOWER_DESK.id: case HOKAGE_AUDIENCE.id:
      if (c.map === 'torre') await visitTower(c, id);
      return;
    case 'academia': return academyDoor();
    case 'casa': return home();
    case 'ichiraku': return ramen();
    case 'troncos': case 'alvos': return trainSpot(id);
    case 'meditacao': return meditationSpot();
    case 'circuito': return chooseTraining(['arrancadas', 'folego', 'resistencia']);
    case 'estudo': return chooseTraining(['leitura', 'ilusao', 'moldagem']);
    case 'selos': return practiceSpot();
    case 'carteira': await say(null, ['Seu nome está escrito a lápis no canto da carteira.']); return;
  }
}

function afterAction(solo = false) {
  if (!c) return;
  if (solo && c.period === 2) { spendExtraTraining(c); return; }
  if (spendAction(c)) showNightfall();
}

function showNightfall() {
  placeNpcs();
  toast('Anoiteceu. O Campo ainda tem dois treinos extras opcionais.');
}

// ——— Minijogos ———
let mini: Minigame | null = null;
let miniResolve: ((score: number | null) => void) | null = null;
let shownMiniOptions: Minigame['options'];
const miniCancel = $<HTMLButtonElement>('mini-cancel');
const miniAction = $<HTMLButtonElement>('mini-action');
const miniStatus = $('mini').querySelector<HTMLElement>('.mini-status')!;
function renderMiniOptions() {
  const box = $('mini').querySelector<HTMLElement>('.mini-opts')!;
  shownMiniOptions = mini?.options;
  box.replaceChildren(...(shownMiniOptions ?? []).map((o, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = '<b></b><small></small>';
    b.querySelector('b')!.textContent = o.label;
    b.querySelector('small')!.textContent = mini?.presentation ? o.sub : `${i + 1} · ${o.sub}`;
    if (o.detail) b.setAttribute('aria-description', o.detail);
    b.onclick = () => { mini?.choose?.(i); renderMiniOptions(); };
    return b;
  }));
}
function renderFieldTrial(mg: Minigame) {
  const status = mg.status();
  if (miniStatus.textContent !== status) miniStatus.textContent = status;
  const label = mg.done ? '' : mg.actionLabel ?? '';
  miniAction.hidden = !label;
  if (label && miniAction.textContent !== label) miniAction.textContent = label;
}
function runMini(mg: Minigame): Promise<number>;
function runMini(mg: Minigame, cancelable: true): Promise<number | null>;
function runMini(mg: Minigame, cancelable = false): Promise<number | null> {
  busy = true; held.clear();
  mini = mg;
  const box = $('mini');
  if (mg.presentation) box.dataset.presentation = mg.presentation;
  box.hidden = false;
  box.querySelector('.mini-title')!.textContent = mg.title;
  box.querySelector('.mini-help')!.textContent = mg.help;
  miniStatus.textContent = '';
  miniAction.hidden = !!mg.choose;
  miniAction.disabled = false;
  miniCancel.hidden = !cancelable;
  miniAction.textContent = mg instanceof ToraGame ? 'Aproximar · A' : mg instanceof ChakraGame ? 'Segure · A' : 'Agir · A';
  renderMiniOptions();
  if (mg.presentation) {
    renderFieldTrial(mg);
    (box.querySelector<HTMLElement>('.mini-opts button') ?? miniAction).focus({ preventScroll: true });
  } else if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  return new Promise((res) => (miniResolve = res));
}
function closeMini() {
  $('mini').hidden = true;
  delete $('mini').dataset.presentation;
  miniStatus.textContent = '';
  miniCancel.hidden = true;
  mini = null;
  busy = false;
}
miniCancel.onclick = () => {
  if (miniCancel.hidden || !miniResolve || mini?.done) return;
  const resolve = miniResolve;
  miniResolve = null;
  closeMini();
  resolve(null);
};
function miniTick(dt: number) {
  if (!mini) return;
  mini.update(dt);
  if (mini.presentation) renderFieldTrial(mini);
  else $('mini').querySelector('.mini-help')!.textContent = mini.done ? mini.help : `${mini.status()} · ${mini.help}`;
  if (mini.options !== shownMiniOptions) renderMiniOptions();
  if (mini.done && miniResolve) {
    const r = miniResolve, score = mini.score;
    miniResolve = null;
    $('mini').querySelector('.mini-title')!.textContent = `${grade(score)} · ${Math.round(score * 100)} pontos`;
    $('mini').querySelector('.mini-opts')!.replaceChildren();
    $<HTMLButtonElement>('mini-action').disabled = true;
    miniCancel.hidden = true;
    setTimeout(() => { closeMini(); r(score); }, 1300);
  }
}
const seededRand = () => { const r = new Rng(c ? c.rng ^ Math.floor(clock * 1000) : 1); return () => r.next(); };

function soloTrainingSlots(cc: Campaign): number {
  return cc.period === 1 ? cc.actions : cc.map === 'campo' ? extraTrainingLeft(cc) : 0;
}

async function prepareSoloTraining(camp: Campaign): Promise<boolean> {
  if (camp.period === 0 && camp.rank !== 'Estudante da Academia' && academyMorning(camp) === 'free') {
    await offerAfternoon(['O Campo está livre. Quer passar para a tarde para começar a treinar?']);
    return soloTrainingSlots(camp) > 0;
  }
  if (soloTrainingSlots(camp) > 0) return true;
  await say(null, [camp.period === 0 ? 'O Campo abre à tarde.' : 'Os treinos de hoje terminaram. Volte amanhã.']);
  return false;
}

type TrackingAid = 'byakugan' | 'faro';

function trainingGame(kind: TrainingId, camp: Campaign, trackingAid?: TrackingAid): Minigame {
  switch (kind) {
    case 'troncos': return new StrikeGame(camp.stats.Força);
    case 'alvos': return new KunaiGame(camp.stats.Percepção);
    case 'meditacao': return new ChakraGame(camp.stats['Controle de chakra']);
    case 'folego': return new ChakraGame(camp.stats.Vitalidade, true);
    case 'arrancadas': case 'resistencia':
      return new StrikeGame(camp.stats[kind === 'arrancadas' ? 'Velocidade' : 'Resistência'], TRAINING[kind].name,
        'Avance quando o marcador cruzar a faixa dourada. São seis passagens.', 'track', kind === 'resistencia' ? 'bloqueio' : undefined);
    case 'rastreio': {
      const basePreview = camp.inventory[TRACKING_SCROLL.id] > 0 ? TRACKING_SCROLL.preview : 1.65;
      const companion = trackingAid === 'faro' ? inuzukaCompanion(camp) : undefined;
      const extraPreview = trackingAid === 'byakugan' ? 0.7 : companion ? 0.35 + companion.bond / 200 : 0;
      return new ObservationGame(false, seededRand(), basePreview + extraPreview, 'rastro');
    }
    case 'leitura': case 'ilusao': return new ObservationGame(kind === 'ilusao', seededRand());
    case 'moldagem': {
      const game = new SealsGame(5, seededRand(), 2.8);
      game.title = TRAINING[kind].name;
      return game;
    }
  }
}

function progressPercent(camp: Campaign, stat: Stat) {
  return Math.min(99, Math.max(0, Math.floor((camp.statXp[stat] ?? 0) / statCost(camp.stats[stat]) * 100)));
}

async function chooseTraining(drills: TrainingId[]) {
  if (!c) return;
  const camp = c;
  if (!await prepareSoloTraining(camp)) return;
  const choice = await say(null, ['Cada exercício custa uma ação. Escolha pelo atributo que quer desenvolver.'], [
    ...drills.map((id) => ({ id, label: `${TRAINING[id].name} · ${TRAINING[id].stats.join(' e ')} · ${TRAINING[id].cost} RES` })),
    { id: '', label: 'Agora não' },
  ]);
  const drill = drills.find((id) => id === choice);
  if (drill && c === camp) await trainSpot(drill, true);
}

async function trainSpot(kind: TrainingId, confirmed = false, trackingAid?: TrackingAid) {
  if (!c) return;
  const camp = c;
  if (!await prepareSoloTraining(camp)) return;
  const { name, stats, cost } = TRAINING[kind];
  if (camp.stamina < cost) { await say(null, ['Você está sem fôlego. Coma um onigiri, jante no Ichiraku ou descanse.']); return; }
  if (trackingAid === 'byakugan' && camp.chakra < BYAKUGAN_SCAN_COST) {
    await say(null, ['Recupere chakra antes de treinar com o Byakugan.']);
    return;
  }
  if (!confirmed && camp.period === 2) {
    const choice = await say(null, [`${name} · ${cost} RES · 1 treino extra`], [{ id: 'sim', label: 'Começar treino extra' }, { id: 'nao', label: 'Agora não' }]);
    if (choice !== 'sim') return;
  }
  const score = await runMini(trainingGame(kind, camp, trackingAid), true);
  if (score === null) return;
  camp.stamina -= cost;
  if (trackingAid === 'byakugan') camp.chakra -= BYAKUGAN_SCAN_COST;
  if (trackingAid === 'faro' && score > 0) practiceWithCompanion(camp, 1);
  if (kind === 'meditacao') camp.chakra = Math.min(maxVitals(camp.stats).chakra, camp.chakra + 8);
  const result = applyTraining(camp, stats, score);
  clampVitals(camp);
  const progress = stats.map((stat) => {
    const points = result.gains.find((gain) => gain.stat === stat)?.points;
    return points ? `${stat} +${points}` : `${stat} ${progressPercent(camp, stat)}%`;
  }).join(' · ');
  addLog(camp, `${name} (${Math.round(score * 100)} pontos). ${progress}.`);
  afterAction(true);
  toast(progress);
}

function yukiHint(camp: Campaign): string {
  const trial = yukiTrial(camp);
  if (trial.state === 'story') return 'O caderno da família pode ser estudado na Pedra de meditação depois de concluir a Vida Genin.';
  if (trial.state === 'stats') return `Para estudar o caderno, melhore ${trial.missing.join(' e ')}.`;
  if (trial.state === 'ready') return 'O caderno pode ser estudado na Pedra de meditação do Campo de Treino.';
  const followUp = yukiGuardTrial(camp);
  if (followUp) return followUp.missing.length
    ? `Para ler a próxima página, melhore ${followUp.missing.join(' e ')}.`
    : 'Com os estilhaços sob controle, releia o caderno na Pedra de meditação.';
  return '';
}

async function studySharingan(camp: Campaign) {
  const trial = sharinganTrial(camp);
  const copies = sharinganCopies(camp);
  if (!trial && !copies.length) return false;
  const choice = await say(null, ['A água parada ajuda a separar os movimentos que você viu em duelo.'], [
    { id: 'meditar', label: 'Meditar · Controle de chakra e Chakra' },
    ...(trial ? [{ id: 'tomoe', label: `Rever os movimentos · ${trial.next} tomoe` }] : []),
    ...copies.map(({ technique }) => ({ id: technique.id, label: `Reproduzir ${technique.name}` })),
    { id: '', label: 'Agora não' },
  ]);
  if (choice === 'meditar') { await trainSpot('meditacao', true); return true; }
  const copy = copies.find(({ technique }) => technique.id === choice);
  if (choice !== 'tomoe' && !copy) return true;
  const notes = copy ? copy.missing : trial?.notes ?? [];
  if (notes.length) { await say(null, notes); return true; }
  if (!await prepareSoloTraining(camp)) return true;
  const cost = copy?.cost ?? SHARINGAN_TRIAL_CH;
  if (camp.chakra < cost) { await say(null, [`A prática exige ${cost} CH. Medite para recuperar chakra.`]); return true; }
  const begin = await say(null, [
    copy ? 'Reproduza o ritmo dos selos que você viu em combate.'
      : `Encontre o sinal que conserva a forma enquanto os outros mudam. Acerte ${Math.round(SHARINGAN_TRIAL_PASS * 4)} de quatro passagens.`,
    `Uma tentativa custa ${cost} CH e uma ação.`,
  ], [{ id: 'sim', label: 'Começar a prática' }, { id: '', label: 'Guardar para depois' }]);
  if (begin !== 'sim') return true;
  const exercise = copy ? techniqueTrainingGame(copy.technique, camp, COPY_TRIAL_PASS) : new ObservationGame(true, seededRand(), 1.75);
  if (!copy) exercise.title = 'Sharingan · Rever o duelo';
  const score = await runMini(exercise, true);
  if (score === null || c !== camp) return true;
  const result = copy ? completeSharinganCopy(camp, copy.technique.id, score) : completeSharinganTrial(camp, score);
  if (!result) return true;
  if (result.nightfall) showNightfall();
  save();
  refresh();
  await say(null, [result.passed
    ? copy ? `Você aprendeu ${copy.technique.name}.` :
      `Seu Sharingan evoluiu para ${sharinganStage(camp)} tomoe. Confira a Leitura de Padrões na aba Técnicas.`
    : 'Você perdeu parte da sequência. Pode tentar novamente quando tiver chakra e uma ação.']);
  return true;
}

async function visitYukiSurvey(camp: Campaign) {
  if (offerYukiSurvey(camp)) {
    const choice = await say(null, [
      'Na margem do caderno, alguém desenhou a ponte norte. Embaixo do desenho, há uma tarefa da antiga ronda. Conferir a régua de cheia sem entrar na água.',
      'A nota ensina a prender uma placa de gelo ao apoio da ponte. Você pode usar a Guarda Cristalina ou as amarras da ronda para firmá-la. Depois, traga a medida de volta ao caderno.',
    ], [{ id: 'aceitar', label: 'Conferir a régua de cheia' }, { id: '', label: 'Guardar o caderno' }]);
    if (choice === 'aceitar' && c === camp && startYukiSurvey(camp)) save();
    return;
  }
  if (yukiSurveyStage(camp) !== 'relato' || YUKI_SURVEY.suspended(camp)) {
    const label = yukiSurveyLabel(camp);
    if (label) await say(null, [label]);
    return;
  }
  const choice = await say(null, ['Ainda há espaço sob o desenho da ponte. Você pode registrar a altura da marca e como sustentou a placa.'], [
    { id: 'registrar', label: 'Registrar a medida no caderno' }, { id: '', label: 'Guardar o caderno' },
  ]);
  if (choice !== 'registrar' || c !== camp) return;
  const result = finishYukiSurvey(camp);
  if (!result) return;
  save();
  refresh();
  await say(null, [
    'Você completa o desenho com a altura da régua. A próxima pessoa a ler o caderno vai saber como pisar no gelo sem quebrar a placa.',
    'Na Torre do Hokage, Aki liberou a prática de gelo na Câmara de Medições. Procure a porta oeste da Sala dos Selos.',
    `+${YUKI_GAUGE_REWARD.xp} XP · +${YUKI_GAUGE_REWARD.ryo} ryō`
      + (result.mastery > 0 ? ` · +${result.mastery.toFixed(1).replace('.', ',')}% de domínio dos Estilhaços` : '')
      + (result.guardMastery > 0 ? ` · +${result.guardMastery.toFixed(1).replace('.', ',')}% de domínio da Guarda` : ''),
  ]);
}

async function meditationSpot() {
  if (!c) return;
  const camp = c;
  const ocular = ocularTrial(camp);
  if (ocular && !ocular.story) {
    const choice = await say(null, ['A superfície da água reflete o movimento das folhas. É um bom lugar para treinar a percepção.'], [
      { id: 'meditar', label: 'Meditar · Controle de chakra e Chakra' },
      { id: 'linhagem', label: `Prova de linhagem · ${ocular.technique.name}` },
      { id: 'nao', label: 'Agora não' },
    ]);
    if (choice === 'meditar') { await trainSpot('meditacao'); return; }
    if (choice !== 'linhagem') return;
    if (ocular.missing.length) { await say(null, [`Melhore ${ocular.missing.join(' e ')} para tentar a prova.`]); return; }
    if (!await prepareSoloTraining(camp)) return;
    if (camp.chakra < 6) { await say(null, ['A prova exige 6 CH. Medite primeiro para recuperar chakra.']); return; }
    const score = await runMini(new JutsuPracticeGame(ocular.technique, playerActor(), seededRand(), 0.6), true);
    if (score === null) return;
    camp.chakra -= 6;
    const learned = awakenOcular(camp, score);
    afterAction(true);
    save();
    await say(null, [learned ? `Você despertou ${ocular.technique.name}. Pratique no posto de jutsus para melhorar o domínio.` : 'A visão perdeu o foco. Você pode tentar novamente com 6 CH e uma ação.']);
    return;
  }
  if (await studySharingan(camp)) return;
  const survey = yukiSurveyStage(camp);
  if (offerYukiSurvey(camp) || (survey && survey !== 'concluida')) {
    const choice = await say(null, ['O caderno da família Yuki tem uma anotação sobre a ponte norte.'], [
      { id: 'campo', label: YUKI_SURVEY.title },
      { id: 'estudar', label: 'Meditar ou estudar as técnicas do caderno' },
      { id: '', label: 'Agora não' },
    ]);
    if (choice === 'campo') { await visitYukiSurvey(camp); return; }
    if (choice !== 'estudar') return;
  }
  const trial = yukiTrial(camp);
  const followUp = yukiGuardTrial(camp);
  if (trial.state === 'other' || (trial.state === 'known' && !followUp)) { await trainSpot('meditacao'); return; }
  if (!await prepareSoloTraining(camp)) return;
  const choice = await say(null, ['A margem do lago está quieta.'], [
    { id: 'meditar', label: 'Meditar · Controle de chakra e Chakra' },
    { id: 'yuki', label: followUp ? 'Reler o caderno da família Yuki' : 'Abrir o caderno da família Yuki' },
    { id: '', label: 'Agora não' },
  ]);
  if (choice === 'meditar') { await trainSpot('meditacao', true); return; }
  if (choice !== 'yuki') return;
  if (followUp) {
    if (followUp.missing.length) { await say(null, [yukiHint(camp)]); return; }
    const { technique } = followUp;
    if (camp.chakra < technique.chakraCost) {
      await say(null, [`A prova exige ${techniqueCost(technique)}. Medite para recuperar chakra.`]);
      return;
    }
    const begin = await say(null, [
      'A página seguinte tem marcas de rachaduras. Uma carta da família ensina a firmar as bordas antes que o gelo se parta.',
      `Acerte ${Math.round(HYOTON_GUARD_SCORE * 100)}% da prova. Uma tentativa custa ${techniqueCost(technique)} e uma ação.`,
    ], [{ id: 'sim', label: 'Tentar moldar a barreira' }, { id: '', label: 'Guardar o caderno' }]);
    if (begin !== 'sim') return;
    const score = await runMini(techniqueTrainingGame(technique, camp, HYOTON_GUARD_SCORE), true);
    if (score === null || c !== camp) return;
    const result = attemptYukiGuard(camp, score);
    if (!result) return;
    if (result.nightfall) showNightfall();
    save();
    refresh();
    await say(null, [result.learned ? `O gelo sustentou o impacto. Você aprendeu ${technique.name}.`
      : 'As bordas cederam antes do teste terminar. Você pode tentar de novo.']);
    return;
  }
  if (trial.state !== 'ready') { await say(null, [yukiHint(camp)]); return; }
  if (camp.chakra < HYOTON_TRIAL_COST) { await say(null, ['Você precisa de 6 CH. Medite primeiro para recuperar chakra.']); return; }
  const begin = await say(null, [
    'Entre duas páginas, um parente desenhou as mãos acima de uma tigela. Uma nota pede que você segure o chakra até a água cristalizar.',
    `Faça os selos e acerte ${Math.round(HYOTON_TRIAL_SCORE * 100)}% da prova. Uma tentativa custa ${HYOTON_TRIAL_COST} CH e uma ação.`,
  ], [{ id: 'sim', label: 'Tentar formar gelo' }, { id: '', label: 'Guardar o caderno' }]);
  if (begin !== 'sim') return;
  const score = await runMini(new JutsuPracticeGame(JUTSUS[HYOTON], playerActor(), seededRand(), HYOTON_TRIAL_SCORE), true);
  if (score === null) return;
  camp.chakra -= HYOTON_TRIAL_COST;
  const learned = awakenHyoton(camp, score);
  afterAction(true);
  save();
  const lines = learned ? ['A água cristalizou entre seus dedos. Você aprendeu Hyōton: Estilhaços de Gelo.',
    'Pratique no posto de jutsus ou use em duelo a média ou longa distância.'] :
    ['A água esfriou, mas o gelo se desfez. Tente novamente quando tiver chakra e uma ação.'];
  await say(null, lines);
}

function campaignJutsus(camp: Campaign) {
  return Object.values(JUTSUS).filter((j) => Object.hasOwn(camp.jutsus, j.id)
    && (j.era === 'academia' || camp.era === j.era) && (!j.clan || j.clan === camp.profile.clan));
}

function techniqueTrainingGame(j: Jutsu, camp: Campaign, successScore?: number): Minigame {
  if (j.effect === 'kaiten') return new KaitenDojoTrial(playerActor(), calm.matches);
  if (j.visual === 'expansion-roll') return new AkimichiDrill(playerActor(), calm.matches);
  if (j.shurikenCost) {
    const game = new KunaiGame(camp.stats.Percepção);
    game.title = `Treino · ${j.name}`;
    return game;
  }
  if (j.effect === 'guard-break' || j.onHit === 'tenketsu') return new StrikeGame(camp.stats.Taijutsu, `Treino · ${j.name}`,
    'Aperte quando o marcador cruzar a faixa dourada. São seis passagens.', 'track', 'bloqueio');
  return new JutsuPracticeGame(j, playerActor(), seededRand(), successScore);
}

async function trainWatchfire(camp: Campaign, trial: NonNullable<ReturnType<typeof watchfireTrial>>) {
  if (trial.missing.length) {
    await say(null, [`O exercício exige ${trial.missing.join(' e ')}.`]);
    return;
  }
  if (camp.chakra < trial.technique.chakraCost) {
    await say(null, [`Separe ${trial.technique.chakraCost} CH para moldar as chamas.`]);
    return;
  }
  const choice = await say(null, [
    'A sequência anotada na guia orienta a espalhar três chamas rasantes, uma para cada faixa da passagem.',
    `Acerte ${Math.round(WATCHFIRE_PASS * 100)}% dos selos para reproduzir a técnica.`,
  ], [{ id: 'praticar', label: 'Praticar os selos do registro' }, { id: '', label: 'Voltar depois' }]);
  if (choice !== 'praticar') return;
  const score = await runMini(techniqueTrainingGame(trial.technique, camp, WATCHFIRE_PASS), true);
  if (score === null || c !== camp) return;
  const result = attemptWatchfire(camp, score);
  if (!result) return;
  if (result.nightfall) showNightfall();
  save();
  refresh();
  await say(null, [result.passed ? `Você aprendeu ${trial.technique.name}. ${trial.technique.description}`
    : 'As chamas perderam altura antes de completar a faixa. Você pode retomar o exercício em outro treino.']);
}

async function practiceSpot() {
  if (!c) return;
  const camp = c;
  const known = campaignJutsus(camp);
  const watchfire = woodsPatrolClosed(camp) ? undefined : watchfireTrial(camp);
  if (!known.length && !watchfire) { await say(null, ['As aulas de Iruka ensinam Henge, Kawarimi e Bunshin. Aprenda uma técnica para praticar aqui.']); return; }
  if (!await prepareSoloTraining(camp)) return;
  const decimal = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
  const canPractice = (j: Jutsu) => camp.chakra >= j.chakraCost && camp.stamina >= j.staminaCost && camp.jutsus[j.id] < 100;
  let selected: Jutsu | undefined;
  while (soloTrainingSlots(camp)) {
    if (!selected) {
      const remaining = camp.period === 1 ? `${camp.actions} na tarde` : `${extraTrainingLeft(camp)} de treino extra`;
      const choice = await say(null, [`Escolha uma técnica. Cada sessão custa 1 ação (${remaining}) e os recursos indicados.`], [
        ...known.map((j) => ({ id: j.id, label: `${j.name} · ${decimal.format(camp.jutsus[j.id])}% · ${techniqueCost(j, false)}` })),
        ...(watchfire ? [{ id: 'registro-uchiha', label: `Estudar a técnica do registro · ${techniqueCost(watchfire.technique)}` }] : []),
        { id: '', label: 'Encerrar treino' },
      ]);
      if (choice === 'registro-uchiha' && watchfire) { await trainWatchfire(camp, watchfire); return; }
      selected = known.find((j) => j.id === choice);
      if (!selected) return;
    }
    if (!canPractice(selected)) {
      await say(null, [camp.jutsus[selected.id] >= 100 ? 'Você já atingiu o domínio máximo dessa técnica.'
        : camp.stamina < selected.staminaCost ? 'Fôlego insuficiente. Recupere a resistência antes de voltar.'
          : 'Chakra insuficiente. A pedra de meditação fica ao sul do campo.']);
      selected = undefined;
      if (!known.some(canPractice)) return;
      continue;
    }
    const j = selected;
    const before = camp.jutsus[j.id];
    const score = await runMini(techniqueTrainingGame(j, camp), true);
    if (score === null) return;
    camp.chakra -= j.chakraCost;
    camp.stamina -= j.staminaCost;
    applyTraining(camp, j.trains, score, 0.2, j.id);
    const mastery = camp.jutsus[j.id];
    addLog(camp, `Praticou ${j.name}: domínio ${decimal.format(mastery)}%.`);
    afterAction(true);
    save();
    refresh();
    const summary = `${j.name} · domínio ${decimal.format(mastery)}% (+${decimal.format(mastery - before)})`;
    const actions = soloTrainingSlots(camp) && known.some(canPractice) ? [
      ...(canPractice(j) ? [{ id: 'repetir', label: `Repetir (${techniqueCost(j, false)}, 1 ${camp.period === 2 ? 'treino extra' : 'ação'})` }] : []),
      { id: 'outra', label: 'Escolher técnica' }, { id: '', label: 'Encerrar treino' },
    ] : [{ id: '', label: 'Encerrar treino' }];
    const choice = await say(null, [summary], actions);
    if (choice === 'outra') selected = undefined;
    else if (choice !== 'repetir') return;
  }
}

// ——— Combate ———
let battleScene: BattleScene | null = null;
const POWER = { facil: 0.8, normal: 1, dificil: 1.2 } as const;

function playerFighter() {
  const known = Object.fromEntries(campaignJutsus(c!).map((j) => [j.id, c!.jutsus[j.id]]));
  const sharingan = sharinganStage(c!);
  return makeFighter({
    id: 'player', name: c!.profile.name, role: 'player', look: { ...c!.profile }, stats: combatStats(c!), jutsus: known,
    damageReduction: equippedGear(c!) === 'colete' ? GEAR.colete.reduction : 0,
    companion: inuzukaCompanion(c!),
    insectCapacity: aburameCapacity(c!),
    sharinganTier: sharingan === 2 || sharingan === 3 ? sharingan : undefined,
    items: { kunai: c!.inventory.kunai ?? 0, shuriken: c!.inventory.shuriken ?? 0 }, vitals: { hp: c!.hp, chakra: c!.chakra, stamina: c!.stamina },
  }, 0);
}
function npcFighter(id: string) {
  const opponent = STORY_OPPONENTS[id];
  if (opponent) return makeFighter({ id, name: opponent.name, role: 'player', look: opponent.look,
    stats: { ...baseStats(3), ...opponent.stats }, jutsus: opponent.techniques ?? {}, power: POWER[c!.settings.difficulty] }, 1);
  const d = CHARACTERS[id], n = c!.npcs[id];
  const techniques = npcTechniques(c!, id);
  return makeFighter({ id, name: d.name, role: d.role, look: d.look, stats: n.stats, jutsus: techniques,
    items: id === 'rock-lee' ? { kunai: 0, shuriken: 0 } : undefined, personality: d.personality, power: POWER[c!.settings.difficulty] }, 1);
}

type BattleContext = { kind: 'duelo' } | { kind: 'missao'; tactic?: Tactic; affinity?: number; extraFatigue?: number };

async function runBattle(id: string, title: string, context?: BattleContext) {
  if (!c) return null;
  const patrol = context?.kind === 'missao' ? context : undefined;
  busy = true; held.clear();
  const seed = (c.rng ^ (c.day * 7919) ^ c.wins * 31) >>> 0;
  const opponent = npcFighter(id);
  if (id === 'sasuke' && patrol && c.map === 'vale') opponent.id = 'sasuke-vale';
  if (patrol) opponent.stamina = Math.max(1, opponent.stamina - (patrol.tactic === 'distracao' ? 8 : 0)
    - (patrol.affinity ?? 0) * 5 - (patrol.extraFatigue ?? 0));
  const distance = patrol?.tactic === 'rastreio' ? 2 : patrol?.tactic === 'bloqueio' ? 0 : 1;
  const battle = startBattle(playerFighter(), opponent, seed, distance);
  const m = map();
  const onBridge = m.id === 'ondas' && id === 'zabuza';
  const inArena = m.id === 'arena';
  const atServiceGate = m.id === 'suna' && id === 'gaara';
  const focus = onBridge ? { x: VILLAGE_DECK.x, y: VILLAGE_ZABUZA.y }
    : inArena ? ARENA_RING : atServiceGate ? SUNA_SERVICE_GATE : { x: c.x, y: c.y };
  const maxGroundY = onBridge || inArena || atServiceGate ? focus.y : undefined;
  const scene = new BattleScene({
    battle, title, training: !patrol, actors: [playerActor(), STORY_OPPONENTS[id] ? storyOpponentActor(id) : actorFor(id)],
    maxGroundY,
    background: (bg, w, h) => {
      const x = (m.id === 'vale' || inArena) && w > m.w
        ? (m.w - w) / 2 : Math.max(0, Math.min(m.w - w, focus.x - w / 2));
      // No Vale, os pés durante o duelo ficam sobre a travessia.
      const ground = maxGroundY === undefined ? h * 0.7 : Math.min(Math.round(h * 0.7), maxGroundY);
      const y = m.id === 'vale'
        ? VALLEY_ENTRY.y - ground : Math.max(0, Math.min(m.h - h, focus.y - ground));
      paintWorld(bg, m, { x, y }, w, h, [], c!.period);
    },
  }, $('battle'));
  battleScene = scene;
  audio.track('luta');
  $('s-game').classList.add('inbattle');
  const result = await scene.run();
  battleScene = null;
  audio.track('vila');
  $('s-game').classList.remove('inbattle');
  busy = false;
  const me = result.fighters[0], won = result.over?.winner === 0;
  sharinganBattle(c, result, !!patrol);
  if (me.used[INUZUKA_DASH]) practiceWithCompanion(c, me.used[INUZUKA_DASH]);
  // Treino não fere de verdade: sobra ao menos um terço da vida.
  c.hp = Math.max(Math.round(maxVitals(c.stats).hp / 3), me.hp); c.chakra = me.chakra; c.stamina = me.stamina;
  if (patrol) {
    c.inventory.kunai = me.items.kunai;
    c.inventory.shuriken = me.items.shuriken;
    refresh();
    return won;
  }
  // Aprendizado pelo que foi usado na luta.
  const used = me.used;
  const friendly = context?.kind === 'duelo' && result.over
    ? friendlyBattleResult(won, result.over.reason) : undefined;
  if (friendly) recordSparring(c, id, friendly, used);
  const gains: string[] = [];
  const t = (s: Stat, n: number) => { if (n > 0) { const p = train(c!, s, Math.min(1.2, n * 0.18)); if (p) gains.push(`${s} +${p}`); } };
  t('Taijutsu', used.taijutsu ?? 0); t('Força', (used.taijutsu ?? 0) * 0.6); t('Bukijutsu', (used.kunai ?? 0) + (used.shuriken ?? 0));
  t('Resistência', used.defend ?? 0); t('Velocidade', (used.advance ?? 0) + (used.retreat ?? 0));
  for (const j of Object.keys(c.jutsus)) if (used[j]) practice(c, j, used[j] * 3);
  c.xp += won ? 40 : 20;
  if (won) { c.wins++; bond(c, id, { rivalidade: 6, respeito: 5 }, `Perdeu para ${c.profile.name} num treino.`); c.reputation += 1; }
  else {
    c.losses++;
    if (friendly !== 'rendicao') bond(c, id, { respeito: 2 }, `Venceu ${c.profile.name} num treino.`);
  }
  if (friendly === 'rendicao') addLog(c, `Você encerrou o treino de luta contra ${opponent.name}.`);
  else addLog(c, `Treino de luta contra ${opponent.name}: ${won ? 'vitória' : 'derrota'}.${gains.length ? ' ' + gains.join(', ') + '.' : ''}`);
  refresh();
  if (gains.length) toast(`Evolução: ${gains.join(', ')}`);
  return won;
}

const SPAR_LINES: Record<string, [string, string, string]> = {
  naruto: ['Um treino de luta? Pode vir! Eu não vou pegar leve, tô avisando!', 'Ahh, não valeu! Amanhã eu ganho, pode escrever!', 'Viu só?! Quem vai ser Hokage sou eu!'],
  sasuke: ['...Tudo bem. Mas não me faça perder tempo.', '...Você teve sorte. Não vai acontecer de novo.', 'Ainda falta muito para você.'],
  sakura: ['Tá bom, mas sem puxar cabelo! Eu também treinei, viu?', 'Nossa... você tá forte mesmo.', 'Estudar ajuda até na luta, sabia?'],
  emi: ['Luta rapidinha? Eu tenho um recado pra entregar depois!', 'Uau! Vou contar pra rua inteira!', 'Mais rápida que um recado urgente!'],
  daichi: ['Finalmente! Vamos ver quem é mais forte de verdade.', 'Hmpf. Bom golpe. Da próxima eu revido.', 'Força ganha de truque. Eu disse.'],
  ino: ['Olhe para os meus pés. Se ficar olhando só para as mãos, já era.', 'Você esperou eu terminar a finta. Vou mudar o passo da próxima vez.', 'Enquanto você olhava a mão, eu já tinha cruzado a guarda.'],
  shikamaru: ['Que trabalho… Tudo bem. Tente me encurralar antes que eu ache uma saída.', 'Você tirou meu espaço. Acabei gastando energia à toa.', 'Eu só precisava de distância e uma abertura.'],
  choji: ['Vou segurar o primeiro golpe. Quero ver o que você faz depois.', 'Achei que aguentava mais uma. Preciso aprender a recuar.', 'Firmei os pés. Aí sobrou espaço para responder.'],
  kiba: ['Corra enquanto pode! Eu e o Akamaru treinamos arrancada desde cedo.', 'Você me viu vindo de longe, né? Preciso variar meu bote.', 'Fechei a distância antes de você armar a guarda.'],
  hinata: ['Eu vou esperar sua entrada. Posso treinar minha resposta?', 'Eu hesitei no começo. Obrigada pelo treino.', 'Esperei o momento certo e consegui. Obrigada.'],
  'rock-lee': ['Vamos ver quantos golpes conseguimos trocar sem dar um passo para trás!', 'Você me tirou do eixo. Vou treinar a perna de apoio!', 'A troca de pé funcionou. Quero repetir esse golpe amanhã!'],
  neji: ['Aproxime-se quando estiver pronto. Vou prestar atenção a cada passo.', 'Você mudou o momento do golpe. Foi uma boa leitura.', 'Seu ombro virou antes da mão. É ali que você entregou a entrada.'],
  tenten: ['Vou começar pelos arremessos. Tente cruzar o campo enquanto eu troco de mão.', 'Você quebrou minha mira mudando a distância. Vou treinar isso.', 'No meio do campo, você deu tempo para eu mirar de novo.'],
  shino: ['Vou testar o alcance. Se chegar perto, tente impedir minha saída.', 'Você cortou a rota de recuo. Isso decidiu a luta.', 'Mantive o espaço. Foi o suficiente.'],
};

async function spar(n: Npc) {
  if (!c) return;
  const who = { name: n.name, actor: n.actor };
  if (c.npcs[n.id].sparredDay === c.day) { await say(who, ['Hoje já chega de luta. Amanhã de novo.']); return; }
  if (c.stamina < 8) { await say(who, ['Você está acabado. Descansa primeiro, depois a gente luta.']); return; }
  await say(who, [SPAR_LINES[n.id]?.[0] ?? 'Vamos lá.']);
  const won = await runBattle(n.id, 'Treino de luta', { kind: 'duelo' });
  if (won === null) return;
  const last = c.npcs[n.id].sparring?.last;
  if (c.period === 1) afterAction();
  save();
  const response = last?.result === 'rendicao' ? 'Tudo bem, vamos parar por aqui. A gente tenta de novo outro dia.'
    : won ? SPAR_LINES[n.id]?.[1] : SPAR_LINES[n.id]?.[2];
  await say(who, [response ?? 'Bom treino.']);
}

// ——— Aulas ———
function academyEntranceClosure(camp: Campaign) {
  if (camp.quest === 'matricula-ficha' || camp.quest === 'matricula-entrega') return 'Fale com Iruka em frente à escadaria para fazer a matrícula.';
  if (camp.period !== 0) return 'As salas estão vazias a esta hora. A aula é de manhã.';
  if (camp.lessonsDone.includes(camp.day)) return 'A aula de hoje já terminou.';
  if (camp.rank !== 'Estudante da Academia') return 'Você já se formou. A Academia agora é passado, e as missões são o futuro.';
}

async function academyDoor() {
  if (!c) return;
  const closure = academyEntranceClosure(c);
  if (closure) { await say(null, [closure]); return; }
  const session = academyMorning(c);
  if (session === 'exam') { await runExam(); return; }
  const lesson = todayLesson(c);
  if (session === 'free' || !lesson) {
    await offerAfternoon(retakeDay(c) !== null ? [`Sua repescagem é no dia ${retakeDay(c)}. Hoje o Campo de Treino está livre.`] :
      ['Hoje o Campo de Treino está livre.']);
    return;
  }
  await runLesson(lesson);
}

async function quiz(topic: string | undefined, count: number): Promise<number> {
  const rand = seededRand();
  const pool = QUESTIONS.filter((q) => !topic || q.topic === topic || topic === 'todas');
  const picked = [...pool].sort(() => rand() - 0.5).slice(0, count);
  let right = 0;
  const iruka = { name: 'Iruka', actor: actorFor('iruka') };
  for (const q of picked) {
    const ch = await say(iruka, [q.q], q.options.map((o, i) => ({ id: String(i), label: o })));
    if (Number(ch) === q.answer) { right++; toast('Correto!', 1100); } else toast(`Errado. Era: ${q.options[q.answer]}`, 1800);
  }
  return right / Math.max(1, picked.length);
}

const LESSON_PARTNER: Record<number, string> = { 3: 'daichi', 9: 'sasuke' };

async function runLesson(lesson: typeof LESSONS[number], makeup = false) {
  if (!c) return;
  lessonMode = true;
  enterMap('sala', 240, 172, 'up');
  await new Promise((r) => setTimeout(r, 650));
  const iruka = { name: 'Iruka', actor: actorFor('iruka') };
  await say(iruka, lesson.intro);
  let score = 0.5;
  if (lesson.kind === 'quiz') score = await quiz(lesson.quizTopic, 4);
  else if (lesson.kind === 'chakra') score = await runMini(new ChakraGame(c.stats['Controle de chakra']));
  else if (lesson.kind === 'kunai') score = await runMini(new KunaiGame(c.stats.Percepção));
  else if (lesson.kind === 'seals') score = await runMini(new SealsGame(5, seededRand(), 2.8));
  else if (lesson.kind === 'spar') {
    const partner = LESSON_PARTNER[lesson.day] ?? 'daichi';
    await say(iruka, [`${c.profile.name}, você fica com ${CHARACTERS[partner].name}. Lembrem-se: é treino. Ninguém sai machucado de verdade.`]);
    const won = await runBattle(partner, 'Aula de combate');
    score = won ? 0.85 : 0.45;
  }
  const res = applyTraining(c, lesson.trains, score, 0.55);
  if (lesson.teaches) learn(c, lesson.teaches, 10 + Math.round(score * 14));
  c.lessonsDone.push(lesson.day);
  c.lessonScores[lesson.day] = Math.round(score * 100);
  bond(c, 'iruka', { respeito: score > 0.6 ? 3 : 1 });
  const parts = [lesson.teaches ? `Você aprendeu ${JUTSUS[lesson.teaches].name} (domínio ${Math.round(c.jutsus[lesson.teaches])}%).` : '', res.gains.length ? `Evolução: ${res.gains.map((x) => `${x.stat} +${x.points}`).join(', ')}.` : ''].filter(Boolean);
  addLog(c, `Aula: ${lesson.title} (${Math.round(score * 100)} pontos). ${parts.join(' ')}`);
  if (!makeup) startAfternoon(c);
  else if (c.period === 1) spendAction(c);
  save();
  await say(iruka, [score > 0.7 ? 'Muito bem! Foi um dos melhores da turma hoje.' : score > 0.45 ? 'Nada mal. Treine à tarde para fixar.' : 'Precisa praticar mais. O Campo de Treino fica aberto à tarde.', ...(parts.length ? [parts.join(' ')] : []), 'Dispensados! Até amanhã.']);
  lessonMode = false;
  enterMap('rua', 450, 204, 'down');
  if (!makeup) toast('Tarde livre. O Campo de Treino fica a oeste, seguindo a rua.');
}

// ——— Exame de graduação ———
async function runExam() {
  if (!c) return;
  const retryDate = retakeDay(c);
  const retake = retryDate !== null;
  if (retryDate !== null && c.day < retryDate) {
    await offerAfternoon([`Sua repescagem é no dia ${retryDate}. Hoje o Campo de Treino está livre.`]);
    return;
  }
  lessonMode = true;
  enterMap('sala', 240, 172, 'up');
  await new Promise((r) => setTimeout(r, 650));
  const iruka = { name: 'Iruka', actor: actorFor('iruka') };
  await say(iruka, retake
    ? ['Repescagem. Só você e eu desta vez. Respire fundo.', 'Primeiro três perguntas. Depois, o Bunshin.']
    : ['Hoje é o exame de graduação. Primeiro, a prova escrita.', 'Depois, um por um, vocês vêm até a sala ao lado e fazem o Bunshin no Jutsu na minha frente.']);
  const written = await quiz('todas', 3);
  await say(iruka, ['Agora a prova prática. Quando estiver pronto, faça os selos e crie seus clones.']);
  const sealScore = await runMini(new SealsGame(6, seededRand(), 2.4));
  const mastery = c.jutsus.bunshin ?? 0;
  const { points, pass } = graduationGrade(mastery, sealScore, written, c.stats['Controle de chakra']);
  const report = `Nota ${points}/100 · mínimo ${EXAM_MINIMUM}. Escrita ${Math.round(written * 100)}%, selos ${Math.round(sealScore * 100)}%, domínio do Bunshin ${Math.round(mastery)}%.`;
  c.lessonsDone.push(c.day);
  if (pass) {
    c.rank = 'Genin';
    c.flags['exame:player'] = 'aprovado';
    c.reputation += 10; c.xp += 150;
    bond(c, 'iruka', { respeito: 10, confianca: 5 }, `Formou ${c.profile.name} como genin.`);
    addLog(c, `Exame de graduação: aprovado com ${points}/100. ${c.profile.name} agora é Genin.`);
    startAfternoon(c);
    save();
    await say(iruka, [
      mastery >= 60 ? 'Três clones firmes do primeiro ao último. Excelente.' : 'Os clones ficaram de pé. Vamos à nota.',
      report,
      `Parabéns, ${c.profile.name}. Você está aprovado.`,
      'Aqui está a sua bandana. A partir de hoje você é um ninja da Folha. Na aba Ficha, você pode escolher onde usá-la.',
    ]);
    const passed = CLASSMATES.filter((id) => String(c!.flags[`exame:${id}`] ?? '').startsWith('aprovado')).map((id) => CHARACTERS[id].name);
    const failed = CLASSMATES.filter((id) => c!.flags[`exame:${id}`] === 'reprovado').map((id) => CHARACTERS[id].name);
    if (!retake && (passed.length || failed.length)) await say(iruka, [`Da turma, passaram: ${passed.join(', ') || 'ninguém ainda'}.${failed.length ? ` Não passaram: ${failed.join(', ')}.` : ''}`]);
  } else {
    c.flags['exame:player'] = 'reprovado';
    c.flags.repescagem = c.day + 3;
    addLog(c, `Exame de graduação: reprovado com ${points}/100. Repescagem marcada em três dias.`);
    startAfternoon(c);
    save();
    await say(iruka, [
      mastery === 0 ? 'Você ainda não aprendeu o Bunshin. Sem ele não tenho como aprovar.' : 'O clone desfez antes de ficar de pé. Sinto muito, mas não posso aprovar assim.',
      report,
      `Sua repescagem será no dia ${c.day + 3}. Pratique o Bunshin no Campo de Treino ou fale comigo sobre uma aula perdida.`,
    ]);
  }
  lessonMode = false;
  enterMap('rua', 450, 204, 'down');
  refresh();
}

async function ramen() {
  if (!c) return;
  const teuchi = { name: 'Teuchi' };
  const service = ichirakuService(c);
  if (service === 'preparo') { await say(teuchi, ['Ainda estamos preparando o caldo. Volte mais tarde!']); return; }
  const greeting = service === 'evacuacao'
    ? 'Deixei a panela no fogo para o pessoal da evacuação. Se precisar recuperar o fôlego, sirvo agora.'
    : 'Bem-vindo ao Ichiraku!';
  const mission = ICHIRAKU_MISSION;
  const step = localMissionState(c, mission);
  const missionChoice = canAdvanceLocalMission(c, mission, undefined) ? 'Ver o pedido de Teuchi'
    : canAdvanceLocalMission(c, mission, 'cozinha') ? 'Entregar a encomenda de ingredientes'
      : canAdvanceLocalMission(c, mission, 'relato') ? 'Contar como foi a entrega' : '';
  const choice = await say(teuchi, [`${greeting} Uma tigela de lámen por 30 ryō. Você tem ${c.ryo}.`], [
    { id: 'sim', label: 'Pedir lámen (recupera resistência e vida)' },
    ...(ichirakuCourtesy(c) ? [{ id: 'cortesia', label: 'Usar refeição de cortesia' }] : []),
    ...(missionChoice ? [{ id: 'missao', label: missionChoice }] : []),
    { id: 'nao', label: 'Só de passagem' },
  ]);
  if (choice === 'missao') {
    if (!step) {
      const accept = await say(teuchi, [
        'A chaleira já está no fogo. O Sr. Gen separou um maço de cebolinha, mas eu não posso deixar o balcão.',
        'Se puder buscá-lo, eu preparo uma tigela para Iruka. Ele costuma esquecer de jantar quando fica corrigindo as provas.',
      ], [{ id: 'sim', label: 'Ajudar o Ichiraku' }, { id: 'nao', label: 'Deixar para outra hora' }]);
      if (accept === 'sim' && advanceLocalMission(c, mission, undefined)) save();
    } else if (step === 'cozinha' && advanceLocalMission(c, mission, step)) {
      save();
      await say(teuchi, ['Cebolinha fresca. Ótimo! Deixei a tigela bem amarrada. Leve para Iruka na Rua da Academia.']);
    } else if (step === 'relato' && advanceLocalMission(c, mission, step)) {
      save();
      await say(teuchi, ['Ainda bem que ele parou para comer. Na próxima vez, a sua tigela fica por minha conta. Use a cortesia aqui no balcão.']);
    }
    return;
  }
  if (choice === 'cortesia') {
    if (!useIchirakuCourtesy(c)) return;
  } else if (choice === 'sim') {
    if (c.ryo < 30) { await say(teuchi, ['Hmm, faltou um pouco. Fica para a próxima.']); return; }
    c.ryo -= 30;
  } else return;
  const v = maxVitals(c.stats);
  c.stamina = v.stamina;
  c.hp = Math.min(v.hp, c.hp + 15);
  const naruto = npcs.find((n) => n.id === 'naruto');
  if (naruto) bond(c, 'naruto', { amizade: 5 }, 'Jantou comigo no Ichiraku.');
  save();
  if (naruto) await say({ name: 'Naruto', actor: naruto.actor }, ['Você também gosta do Ichiraku?! Sabia que a gente ia se dar bem!']);
  else await say(teuchi, [service === 'evacuacao' ? 'Tome devagar. Vou manter o caldo quente até o pessoal voltar.' : 'Aqui está! Caldo quente para quem treinou o dia todo.']);
}

function advanceToAfternoon() {
  if (!c || c.period !== 0 || academyMorning(c) !== 'free') return false;
  startAfternoon(c);
  placeNpcs();
  save();
  refresh();
  return true;
}

async function offerAfternoon(lines: string[]) {
  if (!c || c.period !== 0 || academyMorning(c) !== 'free') return;
  const choice = await say(null, lines, [
    { id: 'sim', label: 'Começar a tarde de treino' }, { id: 'nao', label: 'Continuar a manhã' },
  ]);
  if (choice === 'sim') advanceToAfternoon();
}

async function home() {
  if (!c) return;
  if (c.period === 0 && academyMorning(c) === 'free') {
    const retryDate = retakeDay(c);
    await offerAfternoon(retryDate !== null ? [`A repescagem é no dia ${retryDate}. Quer seguir para a tarde de treino?`] :
      ['Quer seguir para a tarde de treino?']);
    return;
  }
  if (c.period === 0) { await say(null, [c.lessonsDone.includes(c.day) || c.day === 1 ? 'Ainda é cedo para voltar para casa.' : 'A aula começa logo. Melhor ir para a Academia.']); return; }
  if (c.period === 1) {
    const ch = await say(null, ['Descansar em casa até a noite? As ações restantes da tarde serão perdidas.'], [{ id: 'sim', label: 'Descansar até a noite' }, { id: 'nao', label: 'Continuar a tarde' }]);
    if (ch === 'sim') { c.period = 2; c.actions = 0; c.stamina = maxVitals(c.stats).stamina; placeNpcs(); }
    return;
  }
  const ch = await say(null, ['Dormir e encerrar o dia?'], [{ id: 'sim', label: 'Dormir' }, { id: 'nao', label: 'Ainda não' }]);
  if (ch !== 'sim') return;
  await endDay();
}

async function endDay() {
  if (!c) return;
  for (const e of eventsForPhase(c, 'night')) {
    const p = e.prompt?.(c);
    const choice = p ? await say({ name: p.speaker, actor: p.role ? actorFor(p.role) : undefined }, p.lines, p.choices) : undefined;
    const news = resolveEvent(c, e, choice);
    save();
    if (news) await say(null, [news]);
  }
  busy = true;
  $('fade').classList.add('on');
  await new Promise((r) => setTimeout(r, 450));
  sleep(c);
  c.ryo += c.day % 7 === 1 ? 50 : 0;
  addLog(c, `Dia ${c.day} começou.`);
  enterMap('rua', HOME_SPOT.x, HOME_SPOT.y, 'up', false);
  $('fade').classList.remove('on');
  busy = false;
  const news: string[] = [];
  for (const e of eventsForPhase(c, 'dawn')) { const n = resolveEvent(c, e); if (n) news.push(n); }
  placeNpcs();
  save();
  refresh();
  if (news.length) await say({ name: 'Notícias da vila' }, news);
  else toast(`Dia ${c.day}. ${objective(c)}.`);
  if (c.flags['academia-concluida'] && !c.flags['fim-era-visto']) {
    c.flags['fim-era-visto'] = true;
    save();
    await say({ name: 'Era da Academia concluída' }, [
      `${c.profile.name} deixou a Academia como genin da Folha, com ${c.wins} vitórias em treinos e ${Object.keys(c.jutsus).length} técnicas aprendidas.`,
      'Seu sensei está esperando no Campo de Treino. Siga a seta para encontrar a equipe.',
    ]);
  }
}

// ——— Movimento ———
function face(dx: number, dy: number, prev: Dir): Dir {
  if (Math.abs(dx) + Math.abs(dy) < 0.01) return prev;
  return Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down';
}

function moveNpcs(dt: number) {
  if (!c) return;
  for (const n of npcs) {
    n.frame = -1;
    if (!n.route.length || busy) continue;
    if (n.rest > 0) { n.rest -= dt; continue; }
    const [tx, ty] = n.route[n.idx], dx = tx - n.x, dy = ty - n.y, rem = Math.hypot(dx, dy);
    if (rem < 0.1) { n.idx = (n.idx + 1) % n.route.length; n.rest = 1.6 + (n.id.length % 3); n.dist = 0; continue; }
    const step = Math.min(22 * dt, rem), x = n.x + (dx * step) / rem, y = n.y + (dy * step) / rem;
    n.dir = face(dx, dy, n.dir);
    if (Math.abs(x - c.x) < 10 && Math.abs(y - c.y) < 5) continue;
    n.x = x; n.y = y; n.dist += step; n.frame = Math.floor(n.dist / 5.3) % 4;
  }
}

function walkingExitClosure(camp: Campaign, from: MapId, to: MapId) {
  if (from === 'campo' && to === 'bosque' && woodsPatrolClosed(camp)) return 'A patrulha fechou a trilha para proteger a vila.';
  if (to === 'campo' && camp.quest.startsWith('matricula')) return 'Faça a matrícula na Academia. A ficha está no quadro de avisos.';
}

function update(dt: number) {
  if (!c) return;
  const dx = Number(held.has('right')) - Number(held.has('left')), dy = Number(held.has('down')) - Number(held.has('up'));
  let moved = false;
  if ((dx || dy) && !busy && !blockedWrites) {
    const stretcherSpeed = kaguyaDrillCarrying(c) ? .82 : 1;
    const v = (78 + c.stats.Velocidade * 1.5) * akimichiCargoSpeed(c) * senjuAnnexSpeed(c) * stretcherSpeed * dt / Math.hypot(dx, dy);
    c.dir = dy < 0 ? 'up' : dy > 0 ? 'down' : dx > 0 ? 'right' : 'left';
    const m = map(), x0 = c.x, y0 = c.y;
    const ok = (a: number, b: number) => !blocked(m, a, b) && !npcs.some((n) => Math.abs(a - n.x) < 8 && Math.abs(b - n.y) < 5);
    if (ok(c.x + dx * v, c.y)) c.x += dx * v;
    if (ok(c.x, c.y + dy * v)) c.y += dy * v;
    moved = x0 !== c.x || y0 !== c.y;
    if (moved) {
      phase += Math.hypot(c.x - x0, c.y - y0) / 8; dirty = true;
      const exit = m.exits.find((e) => c!.x >= e.rect.x && c!.x <= e.rect.x + e.rect.w && c!.y >= e.rect.y && c!.y <= e.rect.y + e.rect.h);
      if (exit) {
        const closure = walkingExitClosure(c, c.map, exit.to);
        if (closure) {
          c.x = x0; c.y = y0;
          toast(closure);
        } else {
          if (c.map === 'rua' && narutoSafety(c) === 'escolta') toast('Naruto espera na Rua da Academia. Volte para continuar a escolta.');
          if (exit.to === 'bosque' || c.map === 'bosque') {
            turningAtForestExit = held.has('left');
            held.clear();
          }
          if (exit.to === 'campo' && finishWoodsEscort(c)) {
            save();
            toast('Iori chegou em segurança. Leve o relatório à Aki.');
          }
          enterMap(exit.to, exit.arrive.x, exit.arrive.y, exit.arrive.dir);
        }
      }
    }
  }
  walkFrame = moved ? Math.floor(phase) % 4 : -1;
  if ((c.map === 'rua' && (escortGroup(c) || narutoSafety(c) === 'escolta'))
      || (c.map === 'floresta' && c.flags['resgate-aliado'] && classicChapter(c)?.id === 'som')
      || (c.map === 'bosque' && ((woodsSearch(c) === 'escolta' && !woodsPatrolClosed(c)) || inuzukaPatrolCompanion(c)))
      || inuzukaYardCompanion(c)) {
    const lastPoint = escortTrail[0];
    if (!lastPoint || Math.hypot(c.x - lastPoint.x, c.y - lastPoint.y) >= 3) {
      escortTrail.unshift({ x: c.x, y: c.y, dir: c.dir });
      if (escortTrail.length > 16) escortTrail.length = 16;
    }
  }
  moveNpcs(dt);
  const next = busy ? null : nearestContact();
  const key = (x: typeof contact) => (x ? (x.kind === 'npc' ? 'n' + x.npc.id : 's' + x.id) : '');
  if (key(next) !== key(contact)) {
    contact = next;
    const b = $<HTMLButtonElement>('use');
    b.disabled = !contact;
    b.setAttribute('aria-label', contact ? `Interagir: ${contact.kind === 'npc' ? contact.npc.name : contact.label}` : 'Interagir');
  }
  const t = limits(), ease = 1 - Math.exp(-dt * 9);
  camera.x += (t.x - camera.x) * ease; camera.y += (t.y - camera.y) * ease;
  c.playtime += dt;
  if (dirty && clock - savedAt > 2) { save(); savedAt = clock; }
}

// ——— Desenho ———
function paintWorld(gg: CanvasRenderingContext2D, m: GameMap, cam: { x: number; y: number }, w: number, h: number, actors: { y: number; draw: () => void }[], period: Period, ambient = true) {
  gg.setTransform(1, 0, 0, 1, 0, 0);
  gg.fillStyle = '#1c292a'; gg.fillRect(0, 0, w, h);
  const ox = Math.round(cam.x), oy = Math.round(cam.y);
  gg.translate(-ox, -oy);
  gg.drawImage(m.ground, 0, 0);
  m.floorOverlay?.(gg, ambient && !calm.matches ? clock : 0, !ambient || calm.matches);
  if (m.id === 'dojo-hyuga') drawHyugaHallGate(gg, !!c && hyugaHallOpen(c));
  if (m.id === 'bosque' && c && yukiIcePath(c)) drawYukiShelf(gg);
  if (m.id === 'bosque' && c && !AKIMICHI_TRAIL.suspended(c)) {
    if (akimichiLogBlocking(c)) drawAkimichiLog(gg, false);
    else if (akimichiTrailMethod(c)) drawAkimichiLog(gg, true);
  }
  const list = m.things
    .filter((o) => o.x + o.img.width / 2 >= ox && o.x - o.img.width / 2 <= ox + w && o.y >= oy && o.y - o.img.height <= oy + h)
    .map((o) => ({ y: o.depth, draw: () => gg.drawImage(o.img, Math.round(o.x - o.img.width / 2), o.y - o.img.height) }));
  for (const e of m.extra ?? []) if (e.img.complete && e.img.naturalWidth) list.push({ y: e.depth, draw: () => gg.drawImage(e.img, e.x, e.y) });
  list.push(...actors);
  list.sort((a, b) => a.y - b.y).forEach((a) => a.draw());
  if (ambient) m.ambient?.(gg, calm.matches ? 0 : clock, calm.matches);
  if (!m.interior && period > 0) {
    gg.setTransform(1, 0, 0, 1, 0, 0);
    gg.fillStyle = period === 1 ? 'rgba(255,170,80,.10)' : 'rgba(18,28,70,.48)';
    gg.fillRect(0, 0, w, h);
    if (period === 2) {
      gg.globalCompositeOperation = 'lighter';
      for (const l of m.lights) {
        const x = l.x - ox, y = l.y - oy;
        if (x < -l.r || y < -l.r || x > w + l.r || y > h + l.r) continue;
        const grd = gg.createRadialGradient(x, y, 2, x, y, l.r);
        grd.addColorStop(0, 'rgba(255,190,110,.42)'); grd.addColorStop(1, 'rgba(255,150,60,0)');
        gg.fillStyle = grd; gg.fillRect(x - l.r, y - l.r, l.r * 2, l.r * 2);
      }
      gg.globalCompositeOperation = 'source-over';
    }
    gg.translate(-ox, -oy);
  }
}

function drawWoodsClue(id: string, x: number, y: number) {
  if (id === SEARCH_CLUES[0].id) {
    for (const [dx, dy] of [[-5, 2], [-3, -6], [3, -9], [4, -14]]) {
      px(g, x + dx, y + dy, 3, 2, '#54402d');
      px(g, x + dx + 1, y + dy + 2, 3, 1, '#b48b5d');
    }
  } else if (id === SEARCH_BYPASS.id) {
    for (const [dx, dy] of [[-9, 4], [-4, 0], [2, -4], [8, -7]]) {
      px(g, x + dx, y + dy, 5, 2, '#417475');
      px(g, x + dx + 1, y + dy - 1, 3, 1, '#bde6de');
    }
  } else {
    px(g, x - 7, y - 6, 14, 7, '#47382b');
    px(g, x - 5, y - 9, 11, 8, '#8e6244');
    px(g, x - 4, y - 9, 10, 2, '#bf9a64');
    px(g, x - 1, y - 7, 2, 7, '#e0c18c');
    px(g, x + 7, y - 3, 4, 1, '#d1b177');
  }
}

function paint() {
  if (!c) return;
  const m = map();
  const actors = npcs.map((n) => ({ y: n.y, draw: () => drawActor(g, n.x, n.y, n.actor, n.dir, n.frame < 0 ? idlePose(clock, n.x * 0.017, calm.matches) : n.frame) }));
  if (c.map === KAGUYA_DRILL_MAP && !kaguyaDrillCarrying(c)) {
    const rack = kaguyaDrillDone(c) ? KAGUYA_DRILL_REST : KAGUYA_DRILL_RACK;
    const edge = rack.y - RESCUE_RACK_DEPTH;
    actors.push({ y: edge, draw: () => drawLoadedRescueRack(g, rack.x, edge) });
  }
  if ((c.map === 'bosque' || c.map === KAGUYA_DRILL_MAP) && clock - kaguyaBraceAt < .7) {
    const { x, y, dir } = c;
    actors.push({ y: y + 1, draw: () => drawCombatEffect(g,
      { kind: 'bone', age: clock - kaguyaBraceAt, side: dir === 'left' ? 1 : 0, duration: .7, offset: 0 },
      x, y, 1, calm.matches) });
  }
  if (c.map === 'cisterna' && clock - cisternHydrationAt < .85) {
    const { x, y } = c;
    actors.push({ y: y + 1, draw: () => drawCombatEffect(g,
      { kind: 'hydration', age: clock - cisternHydrationAt, side: 0, duration: .85, offset: 0 },
      x, y, 1, calm.matches) });
  }
  if (c.map === SARUTOBI_POST_MAP && sarutobiPostDone(c)) {
    actors.push({ y: SARUTOBI_POST_REPLY.y + 1, draw: () => drawWatchpostBeacon(g, clock, calm.matches) });
  }
  const round = uchihaLanternTrial(c);
  if (round) for (const lantern of round.lit) {
    actors.push({ y: lantern.y, draw: () => drawUchihaLanternLight(g, lantern, clock, calm.matches) });
  }
  const seal = sealRoomTrial(c);
  if (seal) actors.push({ y: seal.target.y, draw: () => drawSealRoomAura(g, seal.step === 'aferir', clock, calm.matches) });
  const garden = aburameGardenTrial(c);
  if (garden?.step === 'recolha' || garden?.step === 'recuo') {
    const { step, route, target } = garden;
    actors.push({ y: target.y, draw: () => drawGardenScouts(g, step, route, clock - gardenLaunchAt, calm.matches) });
  }
  const yardPartner = inuzukaYardCompanion(c);
  if (inuzukaPatrolCompanion(c) || yardPartner) {
    const point = escortTrail[Math.min(5, escortTrail.length - 1)] ?? c;
    const x = point.x - (escortTrail.length <= 5 && !blocked(m, point.x - 12, point.y) ? 12 : 0);
    actors.push({ y: point.y, draw: () => drawInuzukaCompanion(g, x, point.y, point.dir, calm.matches ? -1 : walkFrame, yardPartner?.borrowed) });
  }
  if (inuzukaScentActive(c)) {
    for (const station of INUZUKA_SCENT_STATIONS) {
      const noted = c.flags[station.id] === true;
      actors.push({ y: station.y, draw: () => drawInuzukaScentMark(g, station, noted) });
    }
  }
  const drawFollower = (id: string, actor = actorFor(id)) => {
    const point = escortTrail[Math.min(7, escortTrail.length - 1)] ?? c!;
    const x = point.x - (escortTrail.length <= 7 ? 11 : 0);
    actors.push({ y: point.y, draw: () => drawActor(g, x, point.y, actor, point.dir, walkFrame) });
  };
  const spots = missionSpots();
  const drawAt = (actor: Actor, x: number, y: number) => {
    const age = (clock + x * 0.017) % 4;
    const pacing = !calm.matches && actor.spriteId && STORY_PATROL.has(actor.spriteId)
      && !blocked(m, x - 6, y) && !blocked(m, x, y) && !blocked(m, x + 6, y);
    const direction = age < 1 ? 'right' : age >= 2 && age < 3 ? 'left' : 'down';
    const dir = pacing ? direction : 'down';
    const offset = !pacing ? 0 : age < 1 ? -6 + age * 12 : age < 2 ? 6 : age < 3 ? 6 - (age - 2) * 12 : -6;
    const frame = dir === 'down' ? idlePose(clock, x * 0.017, calm.matches) : Math.floor(age * 8) % 4;
    actors.push({ y, draw: () => drawActor(g, x + offset, y, actor, dir, frame) });
  };
  if (c.map === 'bosque') {
    if (naraGroundsOpen(c)) drawAt(REN.actor, NARA_WARDEN_FEET.x, NARA_WARDEN_FEET.y);
    const groundsSpots = naraGroundsSpots(c);
    const markedTrail = naraMarkedTrail(c);
    for (const route of ['norte', 'sul'] as const) {
      const spot = NARA_TRAILS[route];
      if (route === markedTrail || groundsSpots.includes(spot)) {
        actors.push({ y: spot.y, draw: () => drawNaraTrailMarker(g, route, route === markedTrail) });
      }
    }
    const wind = sarutobiTailwind(c).wind === 'encosta' ? -1 : 1;
    const lit = sarutobiSignalStage(c) === 'resposta' && !SARUTOBI_SIGNAL.suspended(c)
      ? sarutobiSignalReport(c)?.post : undefined;
    if (lit) actors.push({ y: lit.y, draw: () => drawSarutobiSignal(g, lit, calm.matches ? 0 : clock, wind, true) });
    for (const spot of spots) {
      const { id, x, y } = spot;
      if (id.startsWith('sarutobi-')) actors.push({ y, draw: () => drawSarutobiSignal(g, spot, calm.matches ? 0 : clock, wind, false) });
      else if (id.startsWith('kurama-')) actors.push({ y, draw: () => drawKuramaEcho(g, id, x, y, calm.matches ? 0 : clock) });
      else if (id.startsWith('akimichi-')) actors.push({ y, draw: () => drawAkimichiProp(g, id) });
      else if (id === SEARCH_THREAT.id) drawAt(storyOpponentActor(SABI_ID), x, y);
      else if (id === SEARCH_IORI.id) drawAt(IORI_SPEAKER.actor, x, y);
      else if (id.startsWith('uchiha-') || id.startsWith('hyuga-') || id.startsWith('uzumaki-') || id.startsWith('nara-')
        || id.startsWith('yamanaka-') || id.startsWith('aburame-') || id.startsWith('inuzuka-')
        || id.startsWith('senju-') || id.startsWith('kaguya-') || id.startsWith('fuma-') || id.startsWith('chinoike-')
        || id.startsWith('yuki-')) {
        actors.push({ y, draw: () => drawMissionSpot(spot) });
      }
      else actors.push({ y, draw: () => drawWoodsClue(id, x, y) });
    }
    if (woodsSearch(c) === 'escolta' && !woodsPatrolClosed(c)) drawFollower(IORI_ID, IORI_SPEAKER.actor);
    if (woodsMentorPresent(c)) drawAt(IORI_SPEAKER.actor, WOODS_MENTOR.x, WOODS_MENTOR.y);
    if (herbMission(c) === 'concluida') {
      const stage = woodsSupply(c);
      actors.push({ y: SUPPLY_MARK.y, draw: () => drawWoodsSupply(g, SUPPLY_MARK) });
      if (stage) actors.push({ y: SUPPLY_CACHE.y, draw: () => drawWoodsSupply(g, SUPPLY_CACHE, stage === 'busca') });
      if (stage === 'concluida') for (const site of RESIN_SITES) {
        const ready = c.flags[site.id] !== c.day;
        actors.push({ y: site.y, draw: () => drawWoodsSupply(g, site, ready) });
      }
    }
    if (cisternEntranceAvailable(c) || woodsSupply(c) === 'concluida') {
      actors.push({ y: CISTERN_MOUTH.y - 4, draw: () => drawCisternMouth(g) });
    }
  } else {
    for (const spot of spots) actors.push({ y: spot.y, draw: () => drawMissionSpot(spot) });
  }
  const postSpot = c.map === 'rua' && serviceSpots().find(spot => spot.id === RELIEF_POST.id);
  if (postSpot) {
    actors.push({ y: postSpot.y, draw: () => drawMissionSpot(postSpot) });
    const post = reliefPost(c);
    if (post?.restocked) actors.push({ y: postSpot.y + 2, draw: () => drawSupply(g, postSpot.x + 16, postSpot.y + 2, 'fardo-2') });
    if (post && post.state !== 'fechado') drawAt(
      illustratedActor(post.shizune ? 'shizune' : 'moradora-academia'), postSpot.x - 12, postSpot.y - 4,
    );
  }
  const bouquet = flowerOrder(c);
  const flowerStage = flowerShopStage(c);
  if (bouquet && m.id === BOUQUETS[bouquet].map && (flowerStage === 'entrega' || flowerStage === 'concluida')) {
    const { x, y } = BOUQUETS[bouquet].spot;
    actors.push({ y: y - 5, draw: () => drawBouquetDelivery(g, x, y - 5, m.id === 'hospital', flowerStage === 'concluida') });
  }
  if (c.map === 'hospital' && hospital(c).state === 'aberto') {
    drawAt(KAEDE.actor, HOSPITAL_DESK.x, 151);
    if (firstCare(c) === 'observacao' || firstCare(c) === 'pratica') {
      drawAt(illustratedActor('morador-academia'), HOSPITAL_PATIENT.x, HOSPITAL_PATIENT.y);
    }
  }
  if (c.map === 'dojo-hyuga' && hyugaDojoOpen(c)) drawAt(SAYO.actor, HYUGA_HOST_FEET.x, HYUGA_HOST_FEET.y);
  if (c.map === 'torre') {
    drawAt(TOWER_RECEPTIONIST.actor, TOWER_RECEPTION.x, 163);
    drawAt(TOWER_CLERK.actor, TOWER_DESK.x, 163);
    drawAt(TOWER_SENTRY.actor, TOWER_GUARD.x, TOWER_GUARD.y);
    const hokage = hokageSpeaker(c);
    if (hokage) drawAt(hokage.actor, HOKAGE_SEAT.x, HOKAGE_SEAT.y);
  }
  if (c.map === 'ondas') {
    for (const { id, x, y } of spots) {
      const actor = WAVES_ACTORS[id];
      if (actor) drawAt(actor, x, y);
    }
  }
  if (c.map === 'arena') {
    for (const { id, x, y } of spots) {
      const actor: Actor | undefined = id === 'classico-preliminar'
        ? actorFor(preliminaryRival(c))
        : id === 'classico-final' ? storyOpponentActor('gaara') : undefined;
      if (actor) drawAt(actor, x, y);
    }
  }
  if (c.map === 'suna') {
    for (const { id, x, y } of [...SUNA_GUARDS, ...spots.filter(spot => !SUNA_GUARDS.some(guard => guard.id === spot.id))]) {
      const actor = SUNA_ACTORS[id];
      if (actor) drawAt(actor, x, y);
    }
    if (spots.some(spot => spot.id === 'suna-kabuto')) {
      drawAt(storyOpponentActor('orochimaru'), 568, 158);
      drawAt(storyOpponentActor('jiraiya'), 522, 178);
    }
  }
  const chapter = classicChapter(c);
  if (c.map === 'rua' && chapter?.id === 'invasao') {
    for (const { id, x, y } of spots) {
      if (id === 'classico-invasao') drawAt(STORY_SPEAKERS['Guarda da Folha'], x, y);
      if (id === 'invasao-preparar') drawAt(invasionPrepActor(c), x, y);
    }
    const active = escortGroup(c);
    for (const group of GROUP_IDS) {
      if (groupSafe(c, group)) continue;
      const waiting = INVASION_GROUPS[group].point;
      EVACUATION_ACTORS[group].forEach((actor, index) => {
        const follow = group === active && escortTrail.length > 0;
        const lag = 8 + index * 6;
        const point = follow ? escortTrail[Math.min(lag, escortTrail.length - 1)] : waiting;
        const separated = follow && escortTrail.length > lag;
        const dir = 'dir' in point ? point.dir : 'down';
        const x = point.x + (separated && (dir === 'left' || dir === 'right') ? 0 : index ? 7 : -7);
        const y = point.y + (separated ? 0 : index ? -3 : 3);
        actors.push({ y, draw: () => drawActor(g, x, y, actor, dir, follow ? walkFrame : -1) });
      });
    }
  }
  if (c.map === 'rua' && chapter?.id === 'akatsuki') {
    for (const spot of spots) {
      const actor = akatsukiActor(c, spot.id);
      if (actor) drawAt(actor, spot.x, spot.y);
    }
    if (spots.some(spot => spot.id === ITACHI_ENCOUNTER.id)) {
      drawAt(KISAME_ACTOR, ITACHI_ENCOUNTER.x + 30, ITACHI_ENCOUNTER.y - 9);
    }
    const safety = narutoSafety(c);
    if (safety === 'escolta') {
      drawFollower('naruto');
    } else if (safety === 'seguro') {
      const shelter = spots[0];
      actors.push({ y: shelter.y + 7, draw: () => drawActor(g, shelter.x + 21, shelter.y + 7, actorFor('naruto'), 'down', -1) });
    }
  }
  if (c.map === 'floresta' && chapter?.id === 'som') {
    for (const spot of spots) {
      const actor = rescueActor(c, spot.id);
      if (actor) drawAt(actor, spot.x, spot.y);
      if (spot.id === 'resgate-sakon') drawAt(illustratedActor('ukon'), spot.x + 13, spot.y - 6);
    }
    const guide = rescueGuide(c);
    if (guide) drawFollower(guide);
  }
  if (c.map === 'floresta' && chapter?.id === 'torre') {
    const spot = spots[0];
    if (spot?.id === FOREST_AMBUSH.id) {
      drawAt(storyOpponentActor('orochimaru'), spot.x, spot.y);
      drawAt(actorFor('sasuke'), spot.x - 18, spot.y + 4);
      if (forestSealUntil > clock) {
        const age = 0.6 - (forestSealUntil - clock);
        actors.push({ y: spot.y + 5, draw: () =>
          drawCombatEffect(g, { kind: 'serpent', age, side: 1, duration: .6, offset: 0 },
            spot.x - Math.round(18 * Math.min(1, age / .38)), spot.y + 5, 1, calm.matches) });
      }
    } else if (spot) drawAt(actorFor('sasuke'), spot.x, spot.y);
  }
  if (c.map === 'floresta' && chapter?.id === 'terra') {
    for (const { id, x, y } of spots) if (id === 'classico-terra') drawAt(STORY_SPEAKERS['Batedor do Som'], x, y);
  }
  if (c.map === 'vale' || (c.map === 'rua' && valleyReportPending(c))) {
    for (const spot of spots) {
      const actor = valleyActor(c, spot.id);
      if (actor) actors.push({ y: spot.y, draw: () => drawActor(g, spot.x, spot.y, actor, 'down', idlePose(clock, spot.x * 0.017, calm.matches)) });
    }
  }
  const me: Actor = { role: 'player', look: { ...c.profile }, bandana: c.rank !== 'Estudante da Academia' };
  const cargo = akimichiCargo(c);
  const supply = senjuAnnexTrial(c);
  actors.push({ y: c.y, draw: () => {
    drawActor(g, c!.x, c!.y, me, c!.dir, walkFrame < 0 ? idlePose(clock, 0, calm.matches) : walkFrame, clock < gestureUntil);
    if (cargo) drawAkimichiBale(g, c!.x, c!.y, c!.dir, cargo.load);
    if (kaguyaDrillCarrying(c!)) drawRescueCarry(g, c!.x, c!.y, c!.dir);
    if (supply?.step === 'entregar') drawSenjuParcel(g, c!.x, c!.y, c!.dir, SENJU_ANNEX_REQUESTS[supply.request].package);
  } });
  paintWorld(g, m, camera, cv.width, cv.height, actors, c.period);
  if (contact && !busy) {
    const activeContact = contact;
    const spot = activeContact.kind === 'spot' ? worldSpots().find(item => item.id === activeContact.id) : undefined;
    const marker = activeContact.kind === 'npc'
      ? { x: activeContact.npc.x, y: activeContact.npc.y - (activeContact.npc.actor.role === 'iruka' || activeContact.npc.actor.role === 'gen' ? 52 : 46) }
      : spot && { x: spot.x, y: spot.y - (isChapterActor(c, spot.id) ? 47 : spot.id.startsWith('invasao-grupo-') ? 42 : 30) };
    if (marker) {
      const { x, y } = marker;
      const bob = calm.matches ? 0 : Math.round(Math.sin(clock * 5));
      px(g, x - 5, y + bob, 11, 7, '#5e4636'); px(g, x - 4, y + 1 + bob, 9, 5, '#f8e8b6'); px(g, x, y + 6 + bob, 2, 2, '#5e4636');
      for (let i = 0; i < 3; i++) px(g, x - 2 + i * 2, y + 3 + bob, 1, 1, '#8b5036');
    }
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  drawQuestArrow();
}

const illustratedActor = (spriteId: string): Actor => ({ role: 'player', spriteId });
const storyOpponentActor = (id: string): Actor => ({ ...illustratedActor(id), look: STORY_OPPONENTS[id].look });
const STORY_PATROL = new Set(['haku', 'zabuza', 'gaara', 'akatsuki', 'invasao', 'floresta', 'suna-vigia', 'vigia-travessa',
  'orochimaru', 'jiraiya', 'shizune', 'kabuto', 'itachi', ...SOUND_FOUR.map(member => member.id)]);
function missionSpeaker(id: string) {
  if (STORY_OPPONENTS[id]) return { name: STORY_OPPONENTS[id].name, actor: storyOpponentActor(id) };
  return { name: id === 'shizune' ? 'Shizune' : 'Ukon', actor: illustratedActor(id) };
}
const EVACUATION_ACTORS: Record<InvasionGroup, Actor[]> = {
  mercado: [illustratedActor('morador-mercado'), illustratedActor('moradora-mercado')],
  academia: [illustratedActor('morador-academia'), illustratedActor('moradora-academia')],
};

const SUNA_ACTORS: Partial<Record<string, Actor>> = {
  'suna-guarda': illustratedActor('suna-guarda'),
  'suna-vigia': illustratedActor('suna-vigia'),
  'suna-carta': illustratedActor('suna-carta'),
  'suna-enfermaria': illustratedActor('suna-enfermaria'),
  'classico-gaara': storyOpponentActor('gaara'),
  'classico-tsunade': illustratedActor('tsunade'),
  ...Object.fromEntries(TSUNADE_CONTACTS.map(({ id, actor }) => [id, illustratedActor(actor)])),
};

const WAVES_ACTORS: Partial<Record<string, Actor>> = {
  'classico-haku': storyOpponentActor('haku'),
  'classico-zabuza': storyOpponentActor('zabuza'),
  'ondas-guincho': illustratedActor('ondas-guincho'),
  'ondas-tablado': illustratedActor('ondas-tablado'),
};

const STORY_SPEAKERS: Record<string, Actor> = {
  Tazuna: TAZUNA, Iruka: actorFor('iruka'), Sasuke: actorFor('sasuke'),
  Haku: storyOpponentActor('haku'), Zabuza: storyOpponentActor('zabuza'),
  Gaara: storyOpponentActor('gaara'), Tsunade: illustratedActor('tsunade'),
  'Batedor do Som': storyOpponentActor('floresta'),
  'Guarda da Folha': illustratedActor('maki'),
};
const ICHIRAKU_WITNESS = illustratedActor('atendente-ichiraku');
const KISAME_ACTOR = storyOpponentActor('akatsuki');

function invasionPrepActor(camp: Campaign) {
  return invasionRoute(camp) === 'evacuar' ? illustratedActor('vigia-travessa') : storyOpponentActor('invasao');
}

function rescueActor(camp: Campaign, id: string): Actor | undefined {
  if (id === RESCUE_BRIEFING.id || id === RESCUE_EXIT.id) return actorFor(senseiId(camp));
  if (id === RESCUE_PATHS.sul.aid.id) return actorFor('maki');
  const member = SOUND_FOUR.find(item => id === `resgate-${item.id}`);
  if (member) return storyOpponentActor(member.id);
}

function valleyActor(camp: Campaign, id: string): Actor | undefined {
  if (id === VALE_LOOKOUT.id) return actorFor(valleyWitness(camp));
  if (id === 'classico-vale') return actorFor('sasuke');
  if (id === VALE_REPORT.id) return actorFor('iruka');
}

function akatsukiActor(camp: Campaign, spotId: string): Actor | undefined {
  if (spotId === 'akatsuki-ichiraku') return ICHIRAKU_WITNESS;
  if (spotId === 'akatsuki-kisame') return KISAME_ACTOR;
  if (spotId === ITACHI_ENCOUNTER.id) return storyOpponentActor('itachi');
  if (spotId === AKATSUKI_BRIEFING.id) return actorFor(senseiId(camp));
  if (spotId === NARUTO_PICKUP.id) return actorFor('naruto');
  if (spotId === 'akatsuki-maki' || spotId === 'classico-akatsuki' || spotId === AKATSUKI_ROUTES.becos.shelter.id
      || spotId === AKATSUKI_ROUTES.cobertura.shelter.id) return actorFor('maki');
}

function isChapterActor(camp: Campaign, id: string) {
  return id === SEARCH_IORI.id || id === SEARCH_THREAT.id || id === WOODS_MENTOR.id || ['classico-preliminar', 'classico-final', 'classico-terra', 'classico-invasao', 'invasao-preparar', 'classico-torre', FOREST_AMBUSH.id].includes(id)
    || Object.hasOwn(SUNA_ACTORS, id) || Object.hasOwn(WAVES_ACTORS, id)
    || !!akatsukiActor(camp, id) || !!rescueActor(camp, id) || !!valleyActor(camp, id);
}

// ——— Seta de objetivo ———
const EXIT_TO: Partial<Record<MapId, { x: number; y: number }>> = {
  campo: { x: 622, y: 240 }, sala: { x: 240, y: 262 }, torre: { x: TOWER_ENTRY.x, y: TOWER_EXIT.y }, hospital: { x: HOSPITAL_ENTRY.x, y: HOSPITAL_EXIT.y },
  [AKIMICHI_PATIO_MAP]: { x: AKIMICHI_PATIO_ENTRY.x, y: AKIMICHI_PATIO_EXIT.y },
  [INUZUKA_YARD_MAP]: { x: INUZUKA_YARD_EXIT.x + INUZUKA_YARD_EXIT.w, y: INUZUKA_YARD_ENTRY.y },
  [ABURAME_GARDEN_MAP]: { x: ABURAME_GARDEN_ENTRY.x, y: ABURAME_GARDEN_EXIT.y },
  [SEAL_ROOM_MAP]: { x: SEAL_ROOM_ENTRY.x, y: SEAL_ROOM_EXIT.y },
  [UCHIHA_COURT_MAP]: { x: UCHIHA_COURT_ENTRY.x, y: UCHIHA_COURT_EXIT.y },
  [SENJU_ANNEX_MAP]: { x: SENJU_ANNEX_ENTRY.x, y: SENJU_ANNEX_EXIT.y },
  [SARUTOBI_POST_MAP]: { x: SARUTOBI_POST_ENTRY.x, y: SARUTOBI_POST_EXIT.y },
  [FUMA_POST_MAP]: { x: FUMA_POST_ENTRY.x, y: FUMA_POST_EXIT.y },
  [KAGUYA_DRILL_MAP]: { x: KAGUYA_DRILL_ENTRY.x, y: KAGUYA_DRILL_EXIT.y },
  [KURAMA_ROOM_MAP]: { x: KURAMA_ROOM_ENTRY.x, y: KURAMA_ROOM_EXIT.y },
  [CHINOIKE_ROOM_MAP]: { x: CHINOIKE_ROOM_ENTRY.x, y: CHINOIKE_ROOM_EXIT.y },
  [YUKI_ROOM_MAP]: { x: YUKI_ROOM_ENTRY.x, y: YUKI_ROOM_EXIT.y },
};

function questLocation(): MapGoal | null {
  if (c?.map === YUKI_ROOM_MAP) return { map: YUKI_ROOM_MAP, ...(yukiRoomTrial(c)?.target ?? YUKI_ROOM_BOOK), lift: 20 };
  if (c?.map === CHINOIKE_ROOM_MAP) return { map: CHINOIKE_ROOM_MAP, ...(chinoikeRoomTrial(c)?.target ?? CHINOIKE_ROOM_BOOK), lift: 20 };
  if (c?.map === KURAMA_ROOM_MAP) return { map: KURAMA_ROOM_MAP, ...(kuramaRoomTrial(c)?.target ?? KURAMA_ROOM_BOOK), lift: 20 };
  const brace = c && kaguyaDrill(c);
  if (brace) return { map: KAGUYA_DRILL_MAP, ...brace.target, lift: 22 };
  const flow = c && cisternFlowTrial(c);
  if (flow) return { map: 'cisterna', ...flow.target, lift: 25 };
  const cargo = c && akimichiCargo(c);
  if (cargo) return { map: AKIMICHI_PATIO_MAP, ...cargo.target, lift: 18 };
  const watch = c && sarutobiPostTrial(c);
  if (watch) return { map: SARUTOBI_POST_MAP, ...watch.target, lift: 22 };
  const fuma = c && fumaPostTrial(c);
  if (fuma) return { map: FUMA_POST_MAP, ...fuma.target, lift: 22 };
  const supply = c && senjuAnnexTrial(c);
  if (supply) return supply.step === 'entregar' ? { map: 'hospital', ...HOSPITAL_DESK, lift: 27 }
    : { map: SENJU_ANNEX_MAP, ...(supply.step === 'embalar' ? SENJU_ANNEX_PACK : SENJU_ANNEX_REGISTER), lift: 18 };
  const round = c && uchihaLanternTrial(c);
  if (round) return round.count === round.order.length ? { map: UCHIHA_COURT_MAP, ...UCHIHA_COURT_DESK, lift: 17 } : null;
  const seal = c && sealRoomTrial(c);
  if (seal) return { map: SEAL_ROOM_MAP, ...seal.target, lift: 30 };
  const garden = c && aburameGardenTrial(c);
  if (garden) return garden.step === 'escolha' ? null : { map: ABURAME_GARDEN_MAP, ...garden.target, lift: 18 };
  if (c && inuzukaScentActive(c)) {
    const next = INUZUKA_SCENT_STATIONS.find(station => c!.flags[station.id] !== true) ?? INUZUKA_SCENT_BOARD;
    return { map: INUZUKA_YARD_MAP, ...next, lift: 17 };
  }
  if (!c || missionDeferred(c) || assignmentPaused(c)) return null;
  if (c.map === 'cisterna' || c.map === 'dojo-hyuga' || c.map === KAGUYA_DRILL_MAP) return null;
  if (valleyReportPending(c)) return { map: 'rua', ...VALE_REPORT, lift: 47 };
  if (c.map === 'torre') {
    const desk = towerMissionDesk(c);
    if (desk.kind === 'ativa' && desk.reportReady) return { map: 'torre', ...TOWER_DESK, lift: 25 };
  }
  const chapter = classicChapter(c);
  if (chapter) {
    if (chapter.area === c.map || chapter.area === 'rua') {
      const stops = chapterSpots(c, chapter);
      const multipleRoutes = chapter.id === 'ceu' && !forestRoute(c);
      const multipleGroups = chapter.id === 'invasao' && stops.every(({ id }) => id.startsWith('invasao-grupo-'));
      const multipleGuards = chapter.id === 'gaara' && stops.length > 1;
      const multipleClues = chapter.id === 'akatsuki' && pendingAkatsukiClues(c).length > 1;
      const rescueForks = chapter.id === 'som' && stops.length > 1 && !rescueRoute(c);
      const stop = multipleRoutes || multipleGroups || multipleGuards || multipleClues || rescueForks
        ? stops.reduce((nearest, candidate) => Math.hypot(candidate.x - c!.x, candidate.y - c!.y) < Math.hypot(nearest.x - c!.x, nearest.y - c!.y) ? candidate : nearest)
        : stops[0];
      const lift = stop?.id.startsWith('invasao-grupo-') ? 44 : stop && isChapterActor(c, stop.id) ? 47 : 17;
      return { map: chapter.area, x: stop?.x ?? chapter.x, y: stop?.y ?? chapter.y, lift };
    }
    return { ...IRUKA_POST, lift: 50 };
  }
  if (c.flags['classico-final']) return null;
  let goal: MapGoal | null = null;
  const session = academyMorning(c);
  const lessonPending = c.period === 0 && (session === 'lesson' || session === 'exam');
  const stage = geninStage(c);
  if (stage === 'concluida') {
    const trip = wavesStage(c);
    if (c.map === 'estrada') {
      if (trip === 'estrada') goal = { map: 'estrada', ...ROAD_TRACKS, lift: 16 };
      if (trip === 'acampamento') goal = { map: 'estrada', ...ROAD_CAMP, lift: 16 };
    } else if (trip !== 'pausa') goal = { map: 'rua', ...TAZUNA_SPOT, lift: 50 };
  } else if (stage === 'suprimentos') {
    const spot = pendingSupplies(c)[0];
    if (spot) {
      const ally = teamMembers(c)[SUPPLIES.indexOf(spot)];
      const withAlly = ally && c.npcs[ally]?.alive;
      goal = { map: 'campo', x: spot.x + (withAlly ? 23 : 0), y: spot.y - (withAlly ? 3 : 0), lift: withAlly ? 44 : 13 };
    }
  } else if (stage === 'busca') {
    if (c.flags['tora-rastro']) goal = { map: 'campo', ...toraSpot(c), lift: 15 };
    else goal = { map: 'campo', x: 318, y: 266, lift: 0, regional: true };
  }
  else if (stage === 'selo-pistas' && sealClueCount(c) < SEAL_CLUES.length) {
    const clue = SEAL_CLUES.find(({ id }) => !c!.flags[id])!;
    goal = { map: 'rua', x: clue.x, y: clue.y, lift: 15 };
  } else if (stage === 'patrulha-rota') {
    const spot = nextPatrolPost(c);
    goal = spot ? { map: 'campo', x: spot.x, y: spot.y, lift: 22 } : { map: 'campo', ...MAKI_SPOT, lift: 45 };
  } else if (stage === 'ondas') {
    goal = { map: 'rua', ...TAZUNA_SPOT, lift: 50 };
  } else if (stage) {
    const spot = mentorLocation(stage);
    if (spot) goal = { ...spot, lift: 53 };
  } else if (c.quest === 'matricula-ficha') goal = { map: 'rua', x: 308, y: 212, lift: 34 };
  else if (c.quest === 'matricula-entrega') {
    const ir = npcs.find((n) => n.id === 'iruka');
    goal = { map: 'rua', x: ir?.x ?? 458, y: ir?.y ?? 222, lift: 56 };
  } else if (lessonPending && c.map !== 'sala') goal = { map: 'rua', x: 450, y: 190, lift: 22 };
  else if (c.period === 2 && extraTrainingLeft(c) && c.map === 'campo') goal = { map: 'campo', x: 300, y: 196, lift: 32 };
  else if (c.period === 2) goal = { map: 'rua', x: 117, y: 434, lift: 30 };
  else if (c.period === 1 || (c.period === 0 && session === 'free' && retakeDay(c) !== null)) goal = { map: 'campo', x: 318, y: 266, lift: 0, regional: true };
  return goal;
}

/** A seta leva à passagem quando o objetivo fica em outra área. */
function questTarget(): { x: number; y: number; lift: number } | null {
  if (!c) return null;
  const goal = questLocation();
  if (!goal) return null;
  if (goal.regional && (c.map === goal.map || (geninStage(c) !== 'busca' && c.map !== 'rua'))) return null;
  if (goal.map !== c.map) {
    if (c.map === 'rua' && goal.map === 'campo') return { x: 22, y: 248, lift: 18 };
    if (c.map === 'hospital' && goal.map === SENJU_ANNEX_MAP) return { ...SENJU_ANNEX_DOOR, lift: 18 };
    const ex = EXIT_TO[c.map] ?? (map().exits[0]?.to === 'rua' ? { x: 16, y: 160 } : undefined);
    return ex ? { x: ex.x, y: ex.y, lift: 18 } : null;
  }
  if (Math.hypot(c.x - goal.x, c.y - goal.y) < 30) return null;
  return goal;
}

function arrowShape(x: number, y: number, angle: number) {
  g.save();
  g.translate(Math.round(x), Math.round(y));
  g.rotate(angle);
  g.beginPath();
  g.moveTo(7, 0); g.lineTo(-1, -7); g.lineTo(-1, -3); g.lineTo(-7, -3); g.lineTo(-7, 3); g.lineTo(-1, 3); g.lineTo(-1, 7);
  g.closePath();
  g.lineJoin = 'miter'; g.lineWidth = 3; g.strokeStyle = '#2b1a10'; g.stroke();
  g.fillStyle = '#f0c27a'; g.fill();
  g.fillStyle = '#fff1d2'; g.fillRect(-6, -2, 6, 1);
  g.restore();
}

function drawQuestArrow() {
  const t = busy ? null : questTarget();
  if (!t) return;
  const bob = calm.matches ? 0 : Math.round(Math.sin(clock * 5) * 2);
  const sx = t.x - Math.round(camera.x), sy = t.y - t.lift - Math.round(camera.y);
  const m = 16, w = cv.width, h = cv.height;
  if (sx > m && sx < w - m && sy > m + 20 && sy < h - m) { arrowShape(sx, sy - 6 + bob, Math.PI / 2); return; }
  // Fora da tela: seta na borda apontando para o alvo (8 direções, para manter o pixel nítido).
  const cx = w / 2, cy = h / 2;
  const raw = Math.atan2(sy - cy, sx - cx);
  const ang = Math.round(raw / (Math.PI / 4)) * (Math.PI / 4);
  const ex = Math.max(m, Math.min(w - m, cx + Math.cos(raw) * w));
  const ey = Math.max(m + 44, Math.min(h - m, cy + Math.sin(raw) * h));
  const pulse = calm.matches ? 0 : Math.round(Math.sin(clock * 6) * 2);
  arrowShape(ex - Math.cos(ang) * pulse, ey - Math.sin(ang) * pulse, ang);
}

// ——— Capa animada (mesmo canvas, atrás das telas de menu) ———
const coverCast = Object.entries(FIRST_MORNING).flatMap(([id, spot]) => spot ? [{ id, ...spot }] : []);
function paintCover() {
  const m = maps.rua;
  const span = Math.max(0, m.w - cv.width);
  const x = calm.matches ? span * 0.45 : span * (0.5 + Math.sin(clock * 0.06) * 0.42);
  const y = Math.max(0, Math.min(m.h - cv.height, 236 - cv.height * 0.6));
  const actors = coverCast.map((n) => ({ y: n.y, draw: () => drawActor(g, n.x, n.y, { role: CHARACTERS[n.id].role }, n.dir ?? 'down', idlePose(clock, n.x * 0.017, calm.matches)) }));
  paintWorld(g, m, { x, y }, cv.width, cv.height, actors, 0);
  g.setTransform(1, 0, 0, 1, 0, 0);
}

// ——— Menu ———
type Tab = 'ficha' | 'tecnicas' | 'relacoes' | 'diario' | 'calendario' | 'itens' | 'mapa' | 'sistema';
const TABS: [Tab, string][] = [['ficha', 'Ficha'], ['tecnicas', 'Técnicas'], ['relacoes', 'Relações'], ['diario', 'Diário'], ['calendario', 'Calendário'], ['itens', 'Itens'], ['mapa', 'Mapa'], ['sistema', 'Sistema']];
let tab: Tab = 'ficha';
let atlasGuide: (ClanGuide & { target: ClanGuideTarget }) | undefined;
function el(tag: string, cls = '', text = '') { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
function row(a: string, b: string) { const r = el('div', 'row'); r.append(el('span', '', a), el('b', '', b)); return r; }
function examScrollRow(label: string, status: string, kind: ExamScroll) {
  const item = row(label, status);
  const title = item.firstElementChild!;
  title.classList.add('scroll-journal-label');
  const icon = document.createElement('canvas');
  icon.width = 34; icon.height = 22;
  icon.setAttribute('aria-hidden', 'true');
  drawExamScroll(icon.getContext('2d')!, 17, 18, kind);
  title.prepend(icon);
  return item;
}
function bar(v: number) { const b = el('div', 'bar-mini'); const i = el('i'); i.style.width = Math.max(0, Math.min(100, v)) + '%'; b.append(i); return b; }

function openMenu() {
  if (!c || busy) return;
  held.clear();
  atlasGuide = undefined;
  $('menuName').textContent = c.profile.name;
  $('menuSub').textContent = `${c.rank} · Dia ${c.day} · ${PERIODS[c.period]} · ${c.ryo} ryō`;
  refreshMenuPortrait();
  renderMenu();
  $<HTMLDialogElement>('menu').showModal();
}
function refreshMenuPortrait() {
  const g = $<HTMLCanvasElement>('menuFace').getContext('2d')!;
  g.imageSmoothingEnabled = false;
  g.drawImage(portrait(playerActor()), 0, 0);
}

function bandanaPicker(camp: Campaign) {
  const card = el('section', 'bandana-picker');
  const controls = el('div', 'bandana-controls');
  const label = document.createElement('label');
  label.htmlFor = 'bandana-position';
  label.textContent = 'Posição da bandana';
  const picker = document.createElement('select');
  picker.id = label.htmlFor;
  for (const [position, name] of Object.entries(BAND_POSITIONS)) picker.add(new Option(name, position));
  picker.value = bandPositionOf(camp.profile);
  controls.append(label, picker);
  const preview = document.createElement('canvas');
  preview.width = 160;
  preview.height = 94;
  preview.setAttribute('role', 'img');
  preview.setAttribute('aria-label', 'Prévia do personagem de frente e de perfil');
  const g = preview.getContext('2d')!;
  g.scale(2, 2);
  g.imageSmoothingEnabled = false;
  const redraw = () => {
    g.clearRect(0, 0, 80, 47);
    const actor = playerActor();
    drawActor(g, 20, 44, actor, 'down', -1);
    drawActor(g, 60, 44, actor, 'right', -1);
  };
  picker.onchange = () => {
    const previous = bandPositionOf(camp.profile);
    const next = bandPositionOf({ bandPosition: picker.value });
    if (next === previous || c !== camp) return;
    camp.profile.bandPosition = next;
    if (!save()) {
      camp.profile.bandPosition = previous;
      picker.value = previous;
    }
    refresh();
    refreshMenuPortrait();
    redraw();
  };
  redraw();
  card.append(controls, preview);
  return card;
}

function gearBenefit(gear: (typeof GEAR)[GearId]) {
  return 'stat' in gear ? `+${gear.bonus} ${gear.stat}` : `−${Math.round(gear.reduction * 100)}% de dano recebido`;
}

function clanGuideShortcut(camp: Campaign) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'clan-guide-button';
  button.textContent = camp.profile.clan === 'Sem clã' ? 'Dicas de missões' : 'Dicas do clã';
  button.onclick = () => {
    tab = 'diario';
    atlasGuide = undefined;
    renderMenu();
    $('tabBody').scrollTop = 0;
    $('clan-guide-heading').focus();
  };
  return button;
}

function renderClanGuide(camp: Campaign) {
  const section = el('section', 'clan-guide');
  section.setAttribute('aria-labelledby', 'clan-guide-heading');
  const heading = el('h3', '', camp.profile.clan === 'Sem clã' ? 'Dicas de missões' : `Dicas do clã ${camp.profile.clan}`);
  heading.id = 'clan-guide-heading';
  heading.tabIndex = -1;
  section.append(heading);
  function appendGuide(guide: ClanGuide) {
    if (!guide.active && guide.title !== 'Missão de clã concluída') {
      section.append(row(guide.title, guide.status), el('p', 'muted', guide.detail));
    }
    const target = guide.target;
    if (target) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'clan-guide-button';
      button.textContent = `Ver no mapa · ${target.label}`;
      button.onclick = () => {
        atlasGuide = { ...guide, target };
        tab = 'mapa';
        renderMenu();
        $('tabBody').scrollTop = 0;
      };
      section.append(button);
    }
  }
  appendGuide(clanGuide(camp));
  const taijutsu = taijutsuGuide(camp);
  if (taijutsu) appendGuide(taijutsu);
  const residence = residenceGuide(camp);
  if (residence) appendGuide(residence);
  const grounds = naraGroundsGuide(camp);
  if (grounds) appendGuide(grounds);
  const flowers = flowerShopGuide(camp);
  if (flowers) appendGuide(flowers);
  const pavilion = akimichiPavilionGuide(camp);
  if (pavilion) appendGuide(pavilion);
  const kennel = inuzukaYardGuide(camp);
  if (kennel) appendGuide(kennel);
  const garden = aburameGardenGuide(camp);
  if (garden) appendGuide(garden);
  const sealRoom = sealRoomGuide(camp);
  if (sealRoom) appendGuide(sealRoom);
  const courtyard = uchihaCourtyardGuide(camp);
  if (courtyard) appendGuide(courtyard);
  const annex = senjuAnnexGuide(camp);
  if (annex) appendGuide(annex);
  const watch = sarutobiPostGuide(camp);
  if (watch) appendGuide(watch);
  const fuma = fumaPostGuide(camp);
  if (fuma) appendGuide(fuma);
  const flow = cisternFlowGuide(camp);
  if (flow) appendGuide(flow);
  const brace = kaguyaDrillGuide(camp);
  if (brace) appendGuide(brace);
  const echoes = kuramaRoomGuide(camp);
  if (echoes) appendGuide(echoes);
  const measurements = yukiRoomGuide(camp);
  if (measurements) appendGuide(measurements);
  const plates = chinoikeRoomGuide(camp);
  if (plates) appendGuide(plates);
  return section;
}

function renderMenu() {
  if (!c) return;
  const tabs = $('tabs');
  tabs.replaceChildren(...TABS.map(([id, label]) => { const b = el('button', '', label); b.setAttribute('aria-selected', String(id === tab)); b.onclick = () => { atlasGuide = undefined; tab = id; renderMenu(); $('tabBody').scrollTop = 0; if (id === 'mapa') tabs.querySelector<HTMLButtonElement>('[aria-selected=true]')?.focus(); }; return b; }));
  const body = $('tabBody');
  body.replaceChildren();
  if (tab === 'ficha') {
    const mastery = Object.values(c.jutsus).reduce((a, b) => a + b, 0);
    const effective = combatStats(c);
    const power = combatPower(effective, mastery);
    const bonus = power - combatPower(c.stats, mastery);
    body.append(el('p', 'muted', origin(c.profile)));
    const g2 = el('div', 'grid2');
    g2.append(row('Patente', c.rank), row('Nível', String(level(c))), row('Poder de combate', bonus ? `${power} (+${bonus})` : String(power)), row('Reputação', String(c.reputation)),
      row('Clã', c.profile.clan), row('Afinidade', c.profile.element), row('Aldeia natal', c.profile.village), row('Idade', `${c.age} anos`));
    body.append(g2, clanGuideShortcut(c));
    const gearId = equippedGear(c);
    if (gearId) {
      const gear = GEAR[gearId];
      body.append(row(gear.name, gearBenefit(gear)));
    }
    const companion = inuzukaCompanion(c);
    if (companion) body.append(row(`Companheiro · ${companion.name}`, `Vínculo ${companion.bond}%`));
    if (c.rank !== 'Estudante da Academia') body.append(bandanaPicker(c));
    body.append(el('h3', '', 'Atributos'));
    const g3 = el('div', 'grid2');
    const visibleStats: Stat[] = [...ACADEMY_STATS];
    if (Object.hasOwn(c.jutsus, MEDICAL_PALM)) visibleStats.push('Ninjutsu médico');
    if (sealRoomKnown(c) || campaignJutsus(c).some(j => j.category === 'Fūinjutsu')) visibleStats.push('Fūinjutsu');
    for (const s of visibleStats) {
      const d = el('div');
      const drill = trainingFor(s);
      const bonus = effective[s] - c.stats[s];
      d.append(row(s, bonus ? `${effective[s]} (+${bonus})` : String(effective[s])), bar(progressPercent(c, s)));
      if (drill) d.append(el('small', 'stat-training', drill.station));
      else if (s === 'Fūinjutsu' && sealRoomUnlocked(c)) d.append(el('small', 'stat-training', 'Sala dos Selos · Torre do Hokage'));
      g3.append(d);
    }
    body.append(g3);
  } else if (tab === 'tecnicas') {
    body.append(clanGuideShortcut(c));
    if (knowsByakuganScan(c)) {
      const card = el('div', 'card');
      card.append(row('Byakugan', 'Visão de campo'),
        el('p', 'muted', 'Use na leitura de rastros e em situações de reconhecimento. Custa 5 CH por uso.'));
      body.append(card);
    }
    if (hyugaDojoPracticeOptions(c).length && hyugaDojoOpen(c)) {
      body.append(el('p', 'muted', 'Prática de precisão com Neji pela manhã no Dojô Hyūga, a leste da Torre do Hokage.'));
    }
    const tomoe = sharinganStage(c);
    if (tomoe) {
      const card = el('div', 'card');
      const path = sharinganTrial(c);
      const copies = sharinganCopies(c);
      card.append(row('Sharingan', tomoe === 1 ? '1 tomoe' : `${tomoe} tomoe`));
      if (path) card.append(el('p', 'muted', path.notes.length ? path.notes.join(' ') : 'Reveja os movimentos na Pedra de meditação.'));
      if (copies.length) card.append(el('p', 'muted', 'Você registrou selos em duelo. Estude as técnicas na Pedra de meditação.'));
      body.append(card);
    }
    const watchfire = watchfireTrial(c);
    if (watchfire) {
      const card = el('div', 'card');
      card.append(row('Registro da família', 'Treino de Katon'), el('p', 'muted', 'Leve a sequência de selos ao posto de jutsus no Campo de Treino.'));
      if (watchfire.missing.length) card.append(el('p', 'muted', watchfire.missing.join(' · ')));
      body.append(card);
    }
    const known = campaignJutsus(c);
    if (!known.length) body.append(el('p', '', 'Nenhuma técnica aprendida ainda. As aulas de Iruka ensinam Henge, Kawarimi e Bunshin.'));
    for (const j of known) {
      const card = el('div', 'card');
      card.append(row(`${j.name} · rank ${j.rank}`, `${Math.round(c.jutsus[j.id])}%`), bar(c.jutsus[j.id]), el('p', 'muted', `${j.meaning}. ${j.description} Custo de combate ${techniqueCost(j)}.`));
      body.append(card);
    }
  } else if (tab === 'relacoes') {
    const members = teamMembers(c);
    const mentor = geninStage(c) ? senseiId(c) : '';
    const appointments = new Map(npcAgenda(c, lessonMode).map((appointment) => [appointment.id, appointment]));
    for (const id of new Set(['iruka', ...CLASSMATES, ...GUY_TEAM, 'guy', ...(mentor ? [mentor] : [])])) {
      const n = c.npcs[id], d = CHARACTERS[id], card = el('div', 'card');
      card.append(row(d.name + (d.original ? ' (original)' : ''), bondLabel(n.bond)),
        el('p', 'muted', `Amizade ${n.bond.amizade} · Rivalidade ${n.bond.rivalidade} · Respeito ${n.bond.respeito} · Confiança ${n.bond.confianca}`));
      if (n.alive && (n.talkedDay > 0 || members.includes(id) || id === mentor)) {
        const appointment = appointments.get(id);
        const place = appointment && c.seen.includes(appointment.map) ? maps[appointment.map].name : '';
        const duty = appointment?.duty && place ? ` · ${dutyDescription(appointment.duty)}` : '';
        card.append(row('Agora', place ? place + duty : 'Fora da rota conhecida'), row('Patente', n.rank));
        const graduation = npcGraduationLabel(c, id);
        if (graduation) card.append(row('Academia', graduation));
        for (const activity of n.activityHistory?.slice(0, 2) ?? []) {
          card.append(row(`Dia ${activity.day}`, npcActivityLabel(activity)));
        }
      }
      if (n.sparring) {
        const { wins, losses, submissions, last } = n.sparring;
        const plural = (count: number, singular: string, other: string) => `${count} ${count === 1 ? singular : other}`;
        const record = [plural(wins, 'vitória', 'vitórias'), plural(losses, 'derrota', 'derrotas')];
        if (submissions) record.push(plural(submissions, 'rendição', 'rendições'));
        card.append(row('Treinos entre vocês', record.join(' · ')),
          row(`Último treino · Dia ${last.day}`, SPAR_RESULT_LABELS[last.result]));
      }
      if (members.includes(id) && n.alive) {
        const affinity = supportAffinity(c, id);
        card.append(el('p', '', affinity
          ? `Apoio de equipe · Sinos +${affinity * 3} p.p. na faixa · Ronda −${affinity * 5} RES inicial da rival`
          : 'Apoio de equipe · Bônus com 20 de confiança e 20 de amizade ou respeito. O próximo nível exige 45 em ambos.'));
      }
      if (n.memory.length) card.append(el('p', 'muted', 'Lembra: ' + n.memory.slice(0, 3).join(' · ')));
      body.append(card);
    }
  } else if (tab === 'diario') {
    const clanJournal = renderClanGuide(c);
    const naraTrail = naraSafeTrail(c);
    if (naraTrail && naraGroundsStage(c) !== 'concluida') for (const route of naraTrailReads(c)) {
      clanJournal.append(row(NARA_TRAILS[route].label, NARA_TRAIL_NOTES[naraTrail][route]));
    }
    if (naraGroundsStage(c) === 'concluida') clanJournal.append(row(NARA_GROUNDS.title, naraGroundsLabel(c) ?? 'Concluída'));
    const delivered = flowerOrder(c);
    if (delivered && flowerShopStage(c) === 'concluida') {
      clanJournal.append(row(FLOWER_MISSION_TITLE, `Concluída · Entrega ao ${BOUQUETS[delivered].recipient}`));
    }
    body.append(clanJournal, row('Momento da campanha', WORLD_PHASE_LABELS[worldPhase(c)]));
    const stage = geninStage(c);
    const preferred = guyPreference(c);
    if (preferred && !stage) body.append(row('Preferência de equipe', `Time Guy · ${CHARACTERS[preferred].name}`));
    if (stage) {
      body.append(row('Sensei', CHARACTERS[senseiId(c)].name),
        row('Equipe', [c.profile.name, ...teamMembers(c).map((id) => CHARACTERS[id].name)].join(' · ')),
        el('p', '', objective(c)));
    }
    const offer = pendingMission(c);
    if (offer) body.append(row(MISSION_OFFERS[offer].name, missionDeferred(c) ? 'Adiada' : 'Disponível'));
    const assignment = activeAssignment(c);
    if (assignment) {
      const paused = assignmentPaused(c);
      const card = el('section', 'card');
      const status = paused ? 'Pausada' : assignment.ready
        ? assignment.mission.report ? 'Pronta para entregar ao sensei ou na Torre' : 'Pistas reunidas · Fale com o sensei'
        : 'Em andamento';
      card.append(row(assignment.mission.name, status));
      for (const objective of assignment.objectives) card.append(row(objective.label, objective.done ? 'Conferido' : 'Pendente'));
      const button = el('button', 'ghost', paused ? 'Retomar missão' : 'Pausar missão');
      button.onclick = () => {
        if (!c || !pauseAssignment(c, !paused)) return;
        placeNpcs();
        save();
        refresh();
        renderMenu();
        body.querySelector<HTMLButtonElement>('section.card button')?.focus();
      };
      card.append(button);
      body.append(card);
    }
    const mentoring = fieldMentoringProgress(c);
    if (mentoring && !taijutsuGuide(c)) body.append(row('Mentoria de taijutsu', mentoring));
    const relief = reliefPost(c);
    for (const mission of [ICHIRAKU_MISSION, bridgeShipment(c), RELIEF_RESUPPLY]) {
      const state = localMissionState<string>(c, mission);
      if (state === 'concluida') {
        const courtesy = mission.key === ICHIRAKU_MISSION.key && ichirakuCourtesy(c);
        body.append(row(mission.title, courtesy ? 'Concluída · Refeição de cortesia disponível' : 'Concluída'));
      } else if (state) {
        const step = mission.steps.find(({ id }) => id === state);
        const waiting = mission.key === RELIEF_RESUPPLY.key && state === 'posto' && relief?.state === 'fechado';
        if (step) body.append(row(mission.title, localMissionsSuspended(c, mission) ? 'Aguardando a situação em Konoha se estabilizar'
          : waiting ? 'O posto está fechado. Volte pela manhã com a caixa de curativos.' : step.label));
      }
    }
    if (c.seen.includes('torre') || c.map === 'rua') body.append(row(TOWER_DOOR.label, TOWER_ADMINISTRATION_LABELS[towerAdministration(c)]));
    if (relief) body.append(row(RELIEF_POST.label, reliefPostLabel(relief)));
    const ward = hospital(c);
    if (c.seen.includes('hospital') || c.map === 'rua') {
      const status = ward.state === 'reservado' ? 'Ala reservada para a emergência'
        : ward.state === 'fechado' ? 'Fechado · Abre pela manhã'
          : villageCareUsed(c) ? 'Atendimento gratuito de hoje já registrado'
            : ward.extended ? 'Aberto · Plantão também à noite' : 'Aberto · Manhã e tarde';
      body.append(row(HOSPITAL_DOOR.label, status));
    }
    const firstCareStep = firstCare(c);
    if (firstCareStep) body.append(row(FIRST_CARE_TITLE, firstCareLabel(firstCareStep)));
    const course = medicalCourseLabel(c);
    if (course) body.append(row(MEDICAL_COURSE, course));
    const herbs = herbMissionLabel(c);
    if (herbs) body.append(row(HERB_MISSION, herbs));
    const supply = woodsSupplyLabel(c);
    if (supply) body.append(row(WOODS_SUPPLY_TITLE, supply));
    const cistern = cisternJournal(c);
    if (cistern) body.append(row(CISTERN_NAME, cistern));
    const cylinder = hozukiCisternLabel(c);
    if (cylinder) {
      const card = el('div', 'card');
      card.append(row(HOZUKI_CISTERN.title, cylinder));
      const method = hozukiRecovery(c);
      if (method) card.append(el('p', 'muted', method === 'fresta'
        ? 'Cilindro recuperado com Hidratação Parcial.' : 'Cilindro recuperado na galeria seca.'), el('p', 'muted', HOZUKI_CYLINDER_NOTE));
      clanJournal.append(card);
    }
    const search = woodsSearchLabel(c);
    if (search && (c.profile.clan !== 'Sem clã' || woodsSearch(c) === 'concluida')) body.append(row(WOODS_SEARCH_TITLE, search));
    const mentorship = woodsMentorshipLabel(c);
    if (mentorship) body.append(row(WOODS_MENTORSHIP, mentorship));
    const legacy = legacyLabel(c);
    if (legacy) body.append(row(LEGACY_TITLE, memorialOpen(c) ? legacy : 'Retome no Campo de Treino quando Konoha estiver segura'));
    const family = uchihaRecordLabel(c);
    if (family) {
      const card = el('div', 'card');
      card.append(row(UCHIHA_RECORD.title, family));
      if (uchihaRecordStage(c) === 'pistas') {
        for (const note of uchihaRecordNotes(c)) card.append(el('p', 'muted', note.journal));
      }
      clanJournal.append(card);
    }
    const hyuga = hyugaPatrolLabel(c);
    if (hyuga) {
      const card = el('div', 'card');
      card.append(row(HYUGA_PATROL.title, hyuga));
      if (hyugaPatrolStage(c) === 'sondagem') {
        for (const note of hyugaPatrolNotes(c)) card.append(el('p', 'muted', note.evidence));
      }
      clanJournal.append(card);
    }
    const uzumaki = uzumakiArchiveLabel(c);
    if (uzumaki) {
      const card = el('div', 'card');
      card.append(row(UZUMAKI_ARCHIVE.title, uzumaki));
      if (uzumakiArchiveStage(c) === 'fecho') card.append(el('p', 'muted', UZUMAKI_NOTE));
      clanJournal.append(card);
    }
    const nara = naraCrossingLabel(c);
    if (nara) {
      const card = el('div', 'card');
      card.append(row(NARA_CROSSING.title, nara));
      const stage = naraCrossingStage(c);
      if (stage === 'travessia') card.append(el('p', 'muted', NARA_LOOKOUT_NOTE));
      if (stage === 'relato') {
        const post = naraSuccessfulPost(c);
        if (post) card.append(el('p', 'muted', `Posição usada · ${post.label}`));
      }
      clanJournal.append(card);
    }
    const signal = yamanakaSignalLabel(c);
    if (signal) {
      const card = el('div', 'card');
      card.append(row(YAMANAKA_SIGNAL.title, signal));
      const stage = yamanakaSignalStage(c);
      if (stage === 'escuta') card.append(el('p', 'muted', YAMANAKA_SIGNAL_NOTE));
      if (stage === 'aviso') card.append(el('p', 'muted', YAMANAKA_SIGNAL_FINDING));
      if (stage === 'relato') card.append(el('p', 'muted', yamanakaReport(c) === 'mensagem' ? 'Resposta enviada pela baliza.' : 'Aviso registrado no livro do abrigo.'));
      clanJournal.append(card);
    }
    const scouts = aburameScoutLabel(c);
    if (scouts) {
      const card = el('div', 'card');
      card.append(row(ABURAME_SCOUT.title, scouts));
      const stage = aburameScoutStage(c);
      if (stage === 'sondagem') {
        card.append(el('p', 'muted', `Porções disponíveis da colônia · ${aburameCapacity(c)}`));
        for (const note of aburameScoutNotes(c)) card.append(el('p', 'muted', aburameNeedsPrep(c, note) ? note.caution : note.clear));
      }
      if (stage === 'relato' || stage === 'concluida') {
        const route = aburameChosenRoute(c);
        if (route) card.append(el('p', 'muted', `Passagem confirmada · ${route.name}`));
      }
      clanJournal.append(card);
    }
    const scentPatrol = inuzukaPatrolLabel(c);
    if (scentPatrol) {
      const card = el('div', 'card');
      card.append(row(INUZUKA_PATROL.title, scentPatrol));
      if (inuzukaPatrolStage(c) === 'faro') {
        for (const trail of inuzukaPatrolScentNotes(c)) {
          card.append(el('p', 'muted', `${trail.name} · ${inuzukaScentIsFresh(c, trail) ? trail.fresh : trail.old}`));
        }
      }
      const report = inuzukaPatrolReport(c);
      if (report) card.append(el('p', 'muted', `${report.trail.name} · ${report.choice === 'dupla'
        ? 'Bolsa recuperada pelo jogador e seu companheiro.' : 'Local sinalizado para a guarda.'}`));
      clanJournal.append(card);
    }
    const medicineDelivery = senjuDeliveryLabel(c);
    if (medicineDelivery) {
      clanJournal.append(row(SENJU_DELIVERY.title, medicineDelivery));
      const bridge = senjuDeliveryRoute(c);
      if (bridge) clanJournal.append(el('p', 'muted', bridge.landing.label));
    }
    const stretcher = kaguyaRescueLabel(c);
    if (stretcher) {
      const card = el('div', 'card');
      card.append(row(KAGUYA_RESCUE.title, stretcher));
      const method = kaguyaRescueMethod(c);
      if (method) card.append(el('p', 'muted', method === 'espora'
        ? 'Maca solta com a Espora Óssea.' : 'Maca solta com a corda e a cunha da ronda.'));
      clanJournal.append(card);
    }
    const emberSignal = sarutobiSignalLabel(c);
    if (emberSignal) {
      const card = el('div', 'card');
      card.append(row(SARUTOBI_SIGNAL.title, emberSignal));
      if (sarutobiSignalStage(c) === 'sinal') card.append(el('p', 'muted', sarutobiTailwind(c).note));
      const report = sarutobiSignalReport(c);
      if (report) card.append(el('p', 'muted', `${report.post.label} · ${report.method === 'direto'
        ? 'Sinal enviado a favor do vento.' : 'Sinal conduzido com o anteparo.'}`));
      clanJournal.append(card);
    }
    const echo = kuramaEchoLabel(c);
    if (echo) {
      const card = el('div', 'card');
      card.append(row(KURAMA_ECHO.title, echo));
      if (kuramaEchoStage(c) !== 'concluida') {
        for (const probe of kuramaEchoNotes(c)) card.append(el('p', 'muted', kuramaEchoClue(c, probe)));
      }
      clanJournal.append(card);
    }
    const returnCourse = fumaFieldLabel(c);
    if (returnCourse) clanJournal.append(row(FUMA_FIELD.title, returnCourse));
    const expedition = chinoikeExpeditionLabel(c);
    if (expedition) {
      const card = el('div', 'card');
      card.append(row(CHINOIKE_EXPEDITION.title, expedition));
      if (chinoikeExpeditionStage(c) === 'lacres') {
        card.append(el('p', 'muted', chinoikeLedgerNote(c)));
        for (const seal of CHINOIKE_SEALS) {
          const state = chinoikeSealState(c, seal);
          if (state !== 'intacto') card.append(row(seal.label, state === 'replica' ? 'Cópia de treino' : 'Reforço enfraquecido'));
        }
      }
      clanJournal.append(card);
    }
    const supplyTrail = akimichiTrailLabel(c);
    if (supplyTrail) {
      const card = el('div', 'card');
      card.append(row(AKIMICHI_TRAIL.title, supplyTrail));
      const method = akimichiTrailMethod(c);
      if (method) card.append(el('p', 'muted', method === 'calco'
        ? 'Passagem liberada com o calço da patrulha.' : 'Passagem liberada com o impulso do Tanque Humano.'));
      clanJournal.append(card);
    }
    const floodMark = yukiSurveyLabel(c);
    if (floodMark) {
      const card = el('div', 'card');
      card.append(row(YUKI_SURVEY.title, floodMark));
      const support = yukiReinforcement(c);
      if (support) card.append(el('p', 'muted', support === 'guarda' ? 'Gelo reforçado com a Guarda Cristalina.'
        : 'Gelo preso ao apoio com as amarras da ronda.'));
      clanJournal.append(card);
    }
    const evacuation = invasionRoute(c);
    if (evacuation) {
      body.append(row('Evacuação de Konoha', `${evacuationCount(c)}/${GROUP_IDS.length} · ${INVASION_ROUTES[evacuation].label}`));
      for (const group of GROUP_IDS) body.append(row(INVASION_GROUPS[group].point.label, groupSafe(c, group)
        ? 'No posto de socorro' : escortGroup(c) === group ? 'Em escolta' : 'Aguardando'));
    }
    const chapter = classicChapter(c);
    if (chapter?.id === 'gaara') {
      const pending = pendingSunaGuards(c);
      for (const guard of SUNA_GUARDS) body.append(row(guard.label, pending.some(({ id }) => id === guard.id) ? 'A consultar' : 'Consultado'));
    }
    const gaara = c.flags['classico-gaara'];
    if (gaara) body.append(row('Fronteira da Areia', gaara === 'acordo' ? 'Acordo com Gaara' : 'Passagem liberada após o duelo'));
    if (chapter?.id === 'tsunade') body.append(row(sunaLead(c).label, sunaLeadReady(c) ? 'Pista obtida · Casa de chá' : 'A visitar'));
    if (chapter?.id === 'akatsuki') {
      for (const clue of AKATSUKI_CLUES) body.append(row(clue.label, c.flags[clue.id] ? 'Pista registrada' : 'A consultar'));
      const route = akatsukiRoute(c);
      if (route) {
        const status = { aguardando: 'Aguardando a retirada', escolta: 'Em escolta', seguro: 'Com a guarda' };
        body.append(row('Plano de retirada', AKATSUKI_ROUTES[route].label), row('Naruto', status[narutoSafety(c)]));
      }
    } else {
      const result = c.flags['classico-akatsuki'];
      if (result === 'becos' || result === 'cobertura') body.append(row('Visitantes ao anoitecer', AKATSUKI_ROUTES[result].label));
    }
    const rescue = rescueRoute(c);
    if (chapter?.id === 'som') {
      const guide = rescueGuide(c);
      if (c.flags['resgate-equipe']) body.append(row('Companhia na busca', guide ? CHARACTERS[guide].name : 'Você segue na frente'));
      if (rescue) body.append(row('Rota de resgate', FOREST_ROUTES[rescue].label));
      if (c.flags['resgate-rastro']) body.append(row('Rastro do Som', 'Confirmado'));
      if (c.flags['resgate-preparo']) body.append(row('Aproximação', 'Sentinela distraído · −8 RES no duelo'));
      body.append(row('Quarteto do Som', `${rescueWins(c)} de ${SOUND_FOUR.length} enfrentados`));
    } else if (rescue && c.flags['classico-som']) body.append(row('Equipe de resgate', FOREST_ROUTES[rescue].label));
    const ending = valleyEnding(c);
    if (ending) {
      body.append(row('Vale do Fim', VALE_ENDINGS[ending]));
      if (valleyReportPending(c)) body.append(row('Relato à Academia', 'Pendente'));
      if (c.flags['vale-relato-entregue']) body.append(row('Relato à Academia', 'Entregue'));
    }
    const written = c.flags['chunin-escrita-melhor'];
    if (typeof written === 'number') body.append(row('Prova escrita Chūnin',
      `${written}/${WRITTEN_QUESTIONS} · ${writtenPassed(c) ? 'Aprovada' : 'Pode refazer'}`));
    const forest = forestRoute(c);
    if (forest) body.append(row('Rota da Floresta da Morte', FOREST_ROUTES[forest].label));
    const scrolls = forestScrollStatus(c);
    if (scrolls) {
      const status = { 'em-posse': 'Em posse', entregue: 'Entregue à torre' };
      const earthMethod = c.flags['chunin-floresta-terra'] === 'troca' ? ' · obtido em troca'
        : c.flags['chunin-floresta-terra'] === 'duelo' ? ' · obtido em duelo' : '';
      body.append(examScrollRow('Pergaminho do Céu', scrolls.heaven === 'pendente' ? 'A recuperar' : status[scrolls.heaven], 'ceu'),
        examScrollRow('Pergaminho da Terra', scrolls.earth === 'pendente' ? 'A obter' : status[scrolls.earth] + earthMethod, 'terra'));
      if (scrolls.spare) body.append(examScrollRow('Pergaminho do Céu avulso', scrolls.spare === 'trocado' ? 'Usado na troca' : 'Em posse', 'reserva'));
    }
    const ol = el('ol', 'log');
    for (const l of c.log.slice(0, 60)) ol.append(el('li', '', `Dia ${l.day} · ${l.text}`));
    body.append(ol);
  } else if (tab === 'calendario') {
    body.append(row('Hoje', `Dia ${c.day} · ${WEEKDAYS[(c.day - 1) % 7]} · ${PERIODS[c.period]}`),
      row('Momento da campanha', WORLD_PHASE_LABELS[worldPhase(c)]));
    if (c.rank !== 'Estudante da Academia' && c.period === 0) {
      const afternoon = el('button', 'ghost', 'Avançar para a tarde') as HTMLButtonElement;
      afternoon.onclick = () => { if (advanceToAfternoon()) $<HTMLDialogElement>('menu').close(); };
      const actions = el('div', 'agenda-actions');
      actions.append(afternoon);
      body.append(actions);
    }
    body.append(el('h3', '', 'Aulas da Academia'));
    for (const l of LESSONS) body.append(row(`Dia ${l.day} · ${l.title}`, c.lessonsDone.includes(l.day) ? 'feita' : l.day < c.day ? 'perdida' : 'a fazer'));
    const ex = c.flags['exame:player'];
    body.append(row(`Dia ${EXAM_DAY} · Exame de graduação`, ex === 'aprovado' ? 'aprovado' : ex === 'reprovado' ? `repescagem no dia ${retakeDay(c)}` : 'a fazer'));
    if (c.events['repescagem-colegas'] || (c.day <= CLASS_RETAKE_DAY && c.events['exame-colegas'] && eligibleClassRetakes(c).length)) {
      body.append(row(`Dia ${CLASS_RETAKE_DAY} · Repescagem da turma`, c.events['repescagem-colegas'] ? 'Encerrada' : 'Agendada'));
    }
  } else if (tab === 'itens') {
    body.append(row('Ryō', String(c.ryo)));
    if (Object.keys(GEAR).some((id) => c!.inventory[id])) body.append(el('h3', '', 'Equipamento ativo'));
    for (const [id, gear] of Object.entries(GEAR)) {
      if (!c.inventory[id]) continue;
      const active = id === equippedGear(c);
      const card = el('div', 'card');
      const button = el('button', '', active ? 'Desequipar' : 'Equipar');
      button.onclick = () => {
        if (!c) return;
        if (active) delete c.flags.equipado; else c.flags.equipado = id;
        dirty = true;
        save();
        renderMenu();
      };
      card.append(row(gear.name, gearBenefit(gear)), button);
      body.append(card);
    }
    for (const [id, n] of Object.entries(c.inventory)) {
      if (id === TRACKING_SCROLL.id && n > 0) {
        body.append(row(TRACKING_SCROLL.name, 'Mais tempo para observar as pegadas no treino de rastreio'));
      } else if (id === WOODS_RESIN.id && n > 0) {
        body.append(row(WOODS_RESIN.name, `× ${n} · ${WOODS_RESIN.perCompress} por compressa no Hospital`));
      } else if (n > 0 && !Object.hasOwn(GEAR, id)) {
        body.append(row(id === WOODS_COMPRESS.id ? WOODS_COMPRESS.name : ITEMS[id]?.name ?? id, `× ${n}`));
      }
    }
    if ((c.inventory[WOODS_COMPRESS.id] ?? 0) > 0) {
      const compress = el('button', '', `Usar compressa de Kaede (até +${WOODS_COMPRESS.hp} PV)`) as HTMLButtonElement;
      compress.disabled = c.hp >= maxVitals(c.stats).hp;
      compress.onclick = () => {
        if (!c || blockedWrites) return;
        const recovered = useWoodsCompress(c);
        if (!recovered) return;
        save();
        refresh();
        toast(`+${recovered} PV`);
        renderMenu();
      };
      body.append(el('br'), compress);
    }
    if ((c.inventory.onigiri ?? 0) > 0) {
      const b = el('button', '', 'Comer onigiri (+12 resistência)') as HTMLButtonElement;
      b.onclick = () => { if (!c) return; c.inventory.onigiri--; c.stamina = Math.min(maxVitals(c.stats).stamina, c.stamina + 12); dirty = true; refresh(); renderMenu(); };
      body.append(el('br'), b);
    }
  } else if (tab === 'mapa') {
    renderMapAtlas(body, {
      maps, player: c, objective: objective(c), goal: questLocation(), missionSpots, serviceSpots,
      guide: atlasGuide,
      walkingClosure: (from, to) => walkingExitClosure(c!, from, to),
      passages: [
        { from: 'rua', to: 'sala', door: maps.rua.spots.find(spot => spot.id === 'academia')!, closure: academyEntranceClosure(c) ?? (academyMorning(c) === 'free' ? 'Hoje o Campo de Treino está livre.' : undefined) },
        { from: 'rua', to: 'torre', door: TOWER_DOOR, closure: towerEntranceClosure(c) },
        { from: 'rua', to: 'hospital', door: HOSPITAL_DOOR, closure: hospitalEntranceClosure(c) },
        ...CLAN_ENTRANCES.map(({ from, to, door, closure }) => ({ from, to, door, closure: closure(c!) })),
        ...(cisternEntranceKnown(c) ? [{
          from: 'bosque' as const, to: 'cisterna' as const, door: { ...CISTERN_MOUTH, label: CISTERN_NAME },
          closure: cisternEntranceAvailable(c) ? undefined : 'A entrada da cisterna reabre quando a patrulha liberar a trilha.',
        }] : []),
      ],
      paint: (g, area) => paintWorld(g, area, { x: 0, y: 0 }, area.w, area.h, [], 0, false),
    });
  } else if (tab === 'sistema') {
    const wrap = el('div', 'btnrow');
    const b1 = el('button', '', 'Salvar agora') as HTMLButtonElement; b1.onclick = () => save(true);
    const b2 = el('button', '', zoomCloser ? 'Afastar câmera' : 'Aproximar câmera') as HTMLButtonElement; b2.onclick = () => { zoomCloser = !zoomCloser; size(); camera = limits(); renderMenu(); };
    const b3 = el('button', '', 'Voltar às campanhas') as HTMLButtonElement; b3.onclick = () => { save(); $<HTMLDialogElement>('menu').close(); openSlots(); };
    const b4 = el('button', '', `Música: ${audio.music ? 'ligada' : 'desligada'}`) as HTMLButtonElement; b4.onclick = () => { audio.setMusic(!audio.music); renderMenu(); };
    const b5 = el('button', '', `Efeitos: ${audio.sfxOn ? 'ligados' : 'desligados'}`) as HTMLButtonElement; b5.onclick = () => { audio.setSfx(!audio.sfxOn); renderMenu(); };
    const backup = el('button', '', 'Exportar save') as HTMLButtonElement;
    backup.onclick = () => { if (c) exportSave(c, slot); };
    wrap.append(b1, backup, b4, b5, b2, b3);
    body.append(wrap, el('p', 'muted', `Versão ${GAME_VERSION} · Dificuldade ${LABELS[c.settings.difficulty]} · ${LABELS[c.settings.fidelity]} · Tempo de jogo ${Math.round(c.playtime / 60)} min.`));
  }
}
$('btnMenu').onclick = openMenu;
$('closeMenu').onclick = () => $<HTMLDialogElement>('menu').close();

// ——— Entrada ———
const DIRS: Record<string, string> = { w: 'up', a: 'left', s: 'down', d: 'right', arrowup: 'up', arrowdown: 'down', arrowleft: 'left', arrowright: 'right' };
let choiceIndex = 0;
function markChoice(i: number) {
  const list = [...$('choices').querySelectorAll<HTMLButtonElement>('button')];
  if (!list.length) return;
  choiceIndex = (i + list.length) % list.length;
  list.forEach((b, k) => b.setAttribute('aria-current', String(k === choiceIndex)));
  list[choiceIndex].focus();
}
function menuKeys(e: KeyboardEvent, box: HTMLElement) {
  const k = e.key.toLowerCase();
  const list = menuButtons(box);
  const active = document.activeElement;
  if (active instanceof HTMLButtonElement && !box.contains(active) && active.closest('#s-slots') && [' ', 'enter'].includes(k)) return;
  if (DIRS[k] === 'up' || DIRS[k] === 'left') { e.preventDefault(); setCurrent(box, menuIndex - 1); list[menuIndex]?.focus(); audio.sfx('hover'); }
  else if (DIRS[k] === 'down' || DIRS[k] === 'right') { e.preventDefault(); setCurrent(box, menuIndex + 1); list[menuIndex]?.focus(); audio.sfx('hover'); }
  else if ((k === 'enter' || k === 'e' || k === ' ') && !e.repeat) {
    e.preventDefault();
    (active instanceof HTMLButtonElement && list.includes(active) ? active : list[menuIndex])?.click();
  }
}
function createKeys(e: KeyboardEvent) {
  const k = e.key;
  if (document.activeElement === $('f_name') && !['ArrowUp', 'ArrowDown', 'Enter', 'Escape'].includes(k)) return;
  const opts = CREATE_TABS[createTab].opts;
  const tabFocus = $('ctabs').contains(document.activeElement);
  if ((tabFocus && k === 'ArrowLeft') || k === 'q' || k === 'PageUp') { e.preventDefault(); selectCreateTab((createTab + CREATE_TABS.length - 1) % CREATE_TABS.length, true); }
  else if ((tabFocus && k === 'ArrowRight') || k === 'e' || k === 'PageDown') { e.preventDefault(); selectCreateTab((createTab + 1) % CREATE_TABS.length, true); }
  else if (k === 'ArrowUp' || k === 'ArrowDown') {
    e.preventDefault();
    const step = k === 'ArrowUp' ? -1 : 1;
    createRow = (createRow + step + opts.length) % opts.length;
    $('rows').querySelectorAll('.opt')[createRow]?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
    audio.sfx('hover');
  }
  else if (k === 'ArrowLeft' || k === 'a') { e.preventDefault(); cycleOpt(-1); audio.sfx('tick'); }
  else if (k === 'ArrowRight' || k === 'd') { e.preventDefault(); cycleOpt(1); audio.sfx('tick'); }
  else if (k === 'Escape') { e.preventDefault(); openSlots(); }
}
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || deleteDialog.open) return;
  const k = e.key.toLowerCase();
  if (screen === 'title') { menuKeys(e, $('mainmenu')); return; }
  if (screen === 'slots') { if (k === 'escape') openTitle(); else menuKeys(e, $('slots')); return; }
  if (screen === 'create') { createKeys(e); return; }
  if ($<HTMLDialogElement>('menu').open) return;
  if (mini) {
    const hasButtonFocus = e.target instanceof HTMLButtonElement && $('mini').contains(e.target);
    if (k === 'escape' && !miniCancel.hidden) { e.preventDefault(); miniCancel.click(); }
    else if ((k === 'e' || k === ' ' || k === 'enter') && !e.repeat
      && (!hasButtonFocus || (mini.presentation && (k === 'e' || (k === ' ' && e.target === miniAction))))) {
      e.preventDefault();
      mini.press(true);
    }
    else if (/^[1-4]$/.test(k) && mini.choose && !e.repeat) { e.preventDefault(); mini.choose(Number(k) - 1); renderMiniOptions(); }
    return;
  }
  if (battleScene) {
    const list = [...document.querySelectorAll<HTMLButtonElement>('#battle .cmds button:not(:disabled)')];
    const i = list.indexOf(document.activeElement as HTMLButtonElement);
    const cols = Math.max(1, Math.round(($('battle').querySelector('.cmds') as HTMLElement).clientWidth / 156));
    const mv = { arrowleft: -1, a: -1, arrowright: 1, d: 1, arrowup: -cols, w: -cols, arrowdown: cols, s: cols }[k];
    if (mv && list.length) { e.preventDefault(); list[Math.max(0, Math.min(list.length - 1, (i < 0 ? 0 : i + mv)))].focus(); }
    else if (k === 'e' && list.length && !e.repeat) { e.preventDefault(); (i >= 0 ? list[i] : list[0]).click(); }
    return;
  }
  if (dialogResolve) {
    const atChoices = dialogChoices.length > 0 && dialogIndex >= dialogLines.length - 1;
    if (atChoices) {
      if (/^[1-9]$/.test(k) && dialogChoices[Number(k) - 1]) { e.preventDefault(); audio.sfx('confirm'); closeDialog(dialogChoices[Number(k) - 1].id); }
      else if (DIRS[k] === 'up') { e.preventDefault(); markChoice(choiceIndex - 1); audio.sfx('hover'); }
      else if (DIRS[k] === 'down') { e.preventDefault(); markChoice(choiceIndex + 1); audio.sfx('hover'); }
      else if ((k === 'e' || k === 'enter' || k === ' ') && !e.repeat) { e.preventDefault(); audio.sfx('confirm'); closeDialog(dialogChoices[choiceIndex].id); }
    } else if ((k === 'e' || k === 'enter' || k === ' ') && !e.repeat) { e.preventDefault(); advanceDialog(); }
    return;
  }
  if (k === 'escape') { e.preventDefault(); openMenu(); return; }
  if (DIRS[k]) {
    e.preventDefault();
    if (DIRS[k] === 'left') {
      if (e.repeat && turningAtForestExit) return;
      turningAtForestExit = false;
    }
    held.add(DIRS[k]);
  }
  else if ((k === 'e' || k === 'enter' || k === ' ') && !e.repeat) { e.preventDefault(); void interact(); }
});
window.addEventListener('keyup', (e) => {
  held.delete(DIRS[e.key.toLowerCase()]);
  const k = e.key.toLowerCase();
  if (mini && (k === 'e' || k === ' ' || k === 'enter')) mini.press(false);
});
miniAction.onpointerdown = (event) => {
  if (!mini) return;
  event.preventDefault();
  miniAction.setPointerCapture(event.pointerId);
  mini.press(true);
};
miniAction.onlostpointercapture = () => mini?.press(false);
miniAction.onpointerup = () => mini?.press(false);
miniAction.onpointercancel = () => mini?.press(false);
miniAction.onclick = (event) => {
  if (event.detail === 0) { mini?.press(true); mini?.press(false); }
};
$('app').addEventListener('pointerdown', (e) => { if (mini && !mini.presentation && !(e.target instanceof HTMLButtonElement)) mini.press(true); });
window.addEventListener('pointerup', () => mini?.press(false));
window.addEventListener('blur', () => held.clear());
document.querySelectorAll<HTMLButtonElement>('[data-d]').forEach((b) => {
  b.onpointerdown = (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); held.add(b.dataset.d!); };
  b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => held.delete(b.dataset.d!);
});
$('use').onpointerdown = (e) => { if (mini) { e.preventDefault(); mini.press(true); } };
$('use').onclick = () => void (mini ? undefined : dialogResolve ? (dialogChoices.length && dialogIndex >= dialogLines.length - 1 ? undefined : advanceDialog()) : interact());
$('talk').onclick = (e) => { if (!(e.target instanceof HTMLButtonElement)) advanceDialog(); };

// ——— Laço principal ———
function loop(ms: number) {
  const dt = Math.min((ms - last) / 1000, 0.045);
  last = ms;
  if (!document.hidden) {
    clock += dt;
    if (screen === 'game' && c) {
      if (battleScene) { battleScene.setSize(cv.width, cv.height); battleScene.update(dt); battleScene.render(g, cv.width, cv.height); }
      else {
        if (!$<HTMLDialogElement>('menu').open && !mini) update(dt);
        paint();
        if (mini) { miniTick(dt); mini?.render(g, cv.width, cv.height); }
      }
    } else {
      paintCover();
      if (screen === 'create') drawPreview();
    }
  }
  requestAnimationFrame(loop);
}
size();
spritesReady.then(() => { openTitle(); requestAnimationFrame(loop); });

// Gancho de testes automáticos (só no modo de desenvolvimento).
if (import.meta.env.DEV) {
  Object.assign(window, {
    __game: {
      get c() { return c; },
      teleport(map: MapId, x: number, y: number) { enterMap(map, x, y, 'down', false); },
      interact: () => interact(),
      advance: () => advanceDialog(),
      choose: (id: string) => closeDialog(id),
      get dialog() { return dialogResolve ? { lines: dialogLines, index: dialogIndex, choices: dialogChoices } : null; },
      get contact() { return contact; },
      get landmarks() { return { npcs: npcs.map(({ id, x, y }) => ({ id, x, y })), spots: worldSpots(), exits: map().exits }; },
      walkable(x: number, y: number) { return !blocked(map(), x, y) && !npcs.some((n) => Math.abs(x - n.x) < 8 && Math.abs(y - n.y) < 5); },
      battle: (id: string) => runBattle(id, 'Treino de luta'),
      train: (k: 'troncos' | 'alvos' | 'meditacao') => trainSpot(k),
      get mini() { return mini; },
      exam: () => runExam(),
      bench() { const t = performance.now(); for (let i = 0; i < 120; i++) { update(1 / 60); paint(); } return (performance.now() - t) / 120; },
    },
  });
}

// ——— Som ———
const unlockAudio = () => audio.unlock();
window.addEventListener('pointerdown', unlockAudio);
window.addEventListener('keydown', unlockAudio);
document.addEventListener('visibilitychange', () => audio.visible(!document.hidden));
let hovered: Element | null = null;
document.addEventListener('pointerover', (e) => {
  if (e.pointerType !== 'mouse') return;
  const b = (e.target as Element).closest('button');
  if (b && b !== hovered && !(b as HTMLButtonElement).disabled) { hovered = b; audio.sfx('hover'); }
  else if (!b) hovered = null;
});
document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest('button') as HTMLButtonElement | null;
  if (!b || b.disabled || b.dataset.d) return;
  audio.sfx(b.dataset.back || b.id === 'closeMenu' ? 'back' : 'confirm');
}, true);
