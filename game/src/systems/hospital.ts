import { JUTSUS, MEDICAL_PALM } from '../data/jutsus';
import { maxVitals, type Stat } from '../data/stats';
import { addLog, type Campaign } from '../state/campaign';
import { narutoSafety } from './akatsuki';
import { worldPhase } from './narrative';
import { learn, train } from './progression';
import { recordVillageCare, villageCareUsed } from './relief-post';

export const FIRST_CARE_TITLE = 'Primeiros Cuidados';
export const HOSPITAL_MINIMUM = 0.45;
const FIRST_CARE_XP = 40;

export function hospital(c: Campaign) {
  const phase = worldPhase(c);
  const returned = c.flags['classico-tsunade'];
  const extended = returned === 'aliados' || returned === 'relatorio';
  const state = phase === 'invasao' || (phase === 'retorno' && narutoSafety(c) === 'escolta') ? 'reservado'
    : c.period === 2 && !extended ? 'fechado' : 'aberto';
  return { state, extended } as const;
}

export function hospitalCare(c: Campaign) {
  const ward = hospital(c);
  if (c.map !== 'hospital' || ward.state !== 'aberto' || villageCareUsed(c)) return;
  const max = maxVitals(c.stats);
  return {
    hp: Math.max(0, Math.min(ward.extended ? 36 : 28, max.hp - c.hp)),
    chakra: Math.max(0, Math.min(ward.extended ? 14 : 6, max.chakra - c.chakra)),
  };
}

export function receiveHospitalCare(c: Campaign) {
  const treatment = hospitalCare(c);
  if (!treatment || !recordVillageCare(c, treatment, 'Você recebeu atendimento no Hospital de Konoha.')) return;
  return treatment;
}

const FIRST_CARE_KEY = 'hospital-primeiros-cuidados';
const FIRST_CARE_STEPS = {
  observacao: 'Converse com o morador na ala de observação.',
  pratica: 'Faça o exercício de controle de chakra na mesa da ala leste.',
  retorno: 'Volte à recepção e conte a Kaede como foi o exercício.',
  concluida: 'Concluída',
} as const;
type FirstCare = keyof typeof FIRST_CARE_STEPS;

export function firstCare(c: Campaign) {
  const previous = c.flags[FIRST_CARE_KEY];
  if (typeof previous === 'string' && Object.hasOwn(FIRST_CARE_STEPS, previous)) return previous as FirstCare;
}

export function firstCareLabel(stage: FirstCare) { return FIRST_CARE_STEPS[stage]; }

export function canStartFirstCare(c: Campaign) {
  const outcome = c.flags['classico-invasao'];
  return (outcome === 'evacuar' || outcome === 'defender') && !firstCare(c) && hospital(c).state === 'aberto';
}

function advanceFirstCare(c: Campaign, expected: FirstCare | undefined, next: FirstCare) {
  if (c.map !== 'hospital' || hospital(c).state !== 'aberto' || firstCare(c) !== expected) return false;
  c.flags[FIRST_CARE_KEY] = next;
  return true;
}

export function startFirstCare(c: Campaign) {
  if (!canStartFirstCare(c) || !advanceFirstCare(c, undefined, 'observacao')) return false;
  addLog(c, 'Missão de Konoha aceita: Primeiros Cuidados.');
  return true;
}

export function hearHospitalPatient(c: Campaign) { return advanceFirstCare(c, 'observacao', 'pratica'); }

export function recordHospitalPractice(c: Campaign, score: number) {
  return Number.isFinite(score) && score >= HOSPITAL_MINIMUM && score <= 1
    && advanceFirstCare(c, 'pratica', 'retorno');
}

export function finishFirstCare(c: Campaign) {
  if (!advanceFirstCare(c, 'retorno', 'concluida')) return;
  const before = c.xp;
  const controlPoints = train(c, 'Controle de chakra', 0.8);
  c.xp += FIRST_CARE_XP;
  addLog(c, 'Missão de Konoha concluída: Primeiros Cuidados. Kaede anotou o exercício de controle.');
  return { xp: c.xp - before, controlPoints };
}

export const MEDICAL_COURSE = 'Formação médica';
export const MEDICAL_CALIBRATION_SCORE = 0.55;
export const MEDICAL_EXAM_SCORE = 0.65;
export const MEDICAL_EXAM_COST = 6;
const MEDICAL_COURSE_KEY = 'hospital-formacao-medica';

export function medicalRequirements(c: Campaign) {
  return Object.entries(JUTSUS[MEDICAL_PALM].requirements)
    .filter(([stat, value]) => c.stats[stat as Stat] < value)
    .map(([stat, value]) => stat + ' ' + value);
}

export function medicalCourse(c: Campaign) {
  if (Object.hasOwn(c.jutsus, MEDICAL_PALM)) return 'formado';
  if (!hospital(c).extended || firstCare(c) !== 'concluida') return 'indisponivel';
  if (medicalRequirements(c).length) return 'requisitos';
  const stage = c.flags[MEDICAL_COURSE_KEY];
  if (stage === 'calibracao' || stage === 'avaliacao') return stage;
  return 'inscricao';
}

export function medicalCourseLabel(c: Campaign) {
  const stage = medicalCourse(c);
  if (stage === 'indisponivel') return;
  if (stage === 'requisitos') return 'Treine ' + medicalRequirements(c).join(' e ') + ' para se inscrever.';
  if (stage === 'inscricao') return 'Fale com Kaede na recepção do Hospital de Konoha.';
  if (stage === 'calibracao') return 'Faça a calibração na mesa de controle de chakra.';
  if (stage === 'avaliacao') return 'Faça a avaliação da Palma de Cura na mesa de controle de chakra.';
  return 'Concluída · Palma de Cura aprendida';
}

function inMedicalClass(c: Campaign) { return c.map === 'hospital' && hospital(c).state === 'aberto'; }

export function enrollMedicalCourse(c: Campaign) {
  if (!inMedicalClass(c) || medicalCourse(c) !== 'inscricao') return false;
  c.flags[MEDICAL_COURSE_KEY] = 'calibracao';
  addLog(c, 'Kaede abriu uma formação médica supervisionada no Hospital.');
  return true;
}

export function recordMedicalCalibration(c: Campaign, score: number) {
  if (!inMedicalClass(c) || medicalCourse(c) !== 'calibracao' || score < MEDICAL_CALIBRATION_SCORE
    || !Number.isFinite(score) || score > 1) return false;
  c.flags[MEDICAL_COURSE_KEY] = 'avaliacao';
  return true;
}

export function recordMedicalExam(c: Campaign, score: number) {
  if (!inMedicalClass(c) || medicalCourse(c) !== 'avaliacao' || c.chakra < MEDICAL_EXAM_COST
    || !Number.isFinite(score) || score < 0 || score > 1) return;
  const remainingChakra = c.chakra - MEDICAL_EXAM_COST;
  const passed = score >= MEDICAL_EXAM_SCORE;
  if (passed) {
    const { hp, stamina } = c;
    learn(c, MEDICAL_PALM, 35);
    train(c, 'Ninjutsu médico', 1);
    // A avaliação desenvolve técnica, com os recursos consumidos apenas na prova.
    c.hp = hp;
    c.stamina = stamina;
    c.flags[MEDICAL_COURSE_KEY] = 'formado';
    addLog(c, 'Concluiu a formação médica com Kaede e aprendeu Palma de Cura.');
  }
  c.chakra = remainingChakra;
  return { passed };
}
