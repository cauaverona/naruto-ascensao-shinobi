export const NARA_LOOKOUT = { id: 'nara-observacao', x: 273, y: 68, r: 17, label: 'Marco de observação da ponte' };
export const NARA_POSTS = [
  { id: 'nara-ponte-oeste', x: 365, y: 116, r: 17, label: 'Cabeceira oeste', lane: 0 },
  { id: 'nara-ponte-leste', x: 476, y: 117, r: 17, label: 'Cabeceira leste', lane: 6 },
] as const;
export type NaraPost = typeof NARA_POSTS[number];
export const NARA_LAST_STEP = 6;
export const NARA_CAST_REACH = 2;
export const NARA_LOOKOUT_NOTE = 'O mensageiro ergue a faixa azul debaixo dos dois pilares. Entre eles, o vão iluminado separa as sombras das cabeceiras.';

export function naraInReach(post: NaraPost, step: number) {
  const gap = Math.abs(step - post.lane);
  return gap > 0 && gap <= NARA_CAST_REACH;
}

export function naraUnderCover(step: number) {
  return step === 2 || step === 4;
}

export function naraCastResult(post: NaraPost, step: number) {
  const reached = naraInReach(post, step);
  return { reached, passed: reached && naraUnderCover(step) };
}
