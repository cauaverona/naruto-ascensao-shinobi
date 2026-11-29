import type { Spot } from '../render/maps/types';

export const FOREST_AMBUSH = { id: 'torre-orochimaru', label: 'Orochimaru na clareira', x: 594, y: 165, r: 22 } satisfies Spot;
export const ITACHI_ENCOUNTER = { id: 'akatsuki-itachi', label: 'Itachi junto à praça', x: 478, y: 263, r: 22 } satisfies Spot;

export const TSUNADE_CONTACTS = [
  { id: 'suna-jiraiya', actor: 'jiraiya', label: 'Jiraiya na estrada', x: 209, y: 169, r: 22 },
  { id: 'suna-shizune', actor: 'shizune', label: 'Shizune na saída da casa de chá', x: 319, y: 163, r: 20 },
  { id: 'suna-kabuto', actor: 'kabuto', label: 'Kabuto na passagem de serviço', x: 548, y: 169, r: 22 },
] as const satisfies readonly (Spot & { actor: string })[];

export const SOUND_FOUR = [
  { id: 'jirobo', name: 'Jirōbō', x: 525, y: 108,
    warning: 'As pedras tremem antes de subir. Prepare a guarda e avance só quando ele baixar os braços.' },
  { id: 'kidomaru', name: 'Kidōmaru', x: 581, y: 170,
    warning: 'A teia dá espaço para ele mirar. Encurte a distância sem gastar toda a resistência.' },
  { id: 'tayuya', name: 'Tayuya', x: 621, y: 209,
    warning: 'Quando a flauta parar, aproveite para agir. Defender reduz o impacto do genjutsu.' },
  { id: 'sakon', name: 'Sakon e Ukon', x: 668, y: 216,
    warning: 'Os dois alternam a ofensiva. Resista à investida e pressione quando se recombinarem.' },
] as const;

export type SoundId = (typeof SOUND_FOUR)[number]['id'];
