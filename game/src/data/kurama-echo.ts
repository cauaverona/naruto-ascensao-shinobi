export const KURAMA_PROBES = [
  { id: 'kurama-escuta-norte', x: 253, y: 70, r: 17, label: 'Marco de escuta da encosta', clue: 'selo' },
  { id: 'kurama-escuta-sul', x: 326, y: 323, r: 17, label: 'Marco de escuta da margem baixa', clue: 'nos' },
] as const;

export const KURAMA_SOURCES = [
  { id: 'kurama-eco-norte', x: 503, y: 119, r: 17, label: 'Estaca da ponte norte', seal: 'folha', knots: 1 },
  { id: 'kurama-eco-sul', x: 494, y: 314, r: 17, label: 'Estaca da ponte sul', seal: 'folha', knots: 2 },
  { id: 'kurama-eco-encosta', x: 608, y: 243, r: 17, label: 'Estaca do caminho do abrigo', seal: 'onda', knots: 2 },
] as const;

export type KuramaProbe = typeof KURAMA_PROBES[number];
export type KuramaSource = typeof KURAMA_SOURCES[number];

export function kuramaKnotsLabel(source: KuramaSource) {
  return source.knots === 1 ? 'um nó na corda' : 'dois nós na corda';
}
