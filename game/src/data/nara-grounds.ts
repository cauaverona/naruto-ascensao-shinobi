export const NARA_GROUNDS_TITLE = 'Bosque dos Cervos';
export const NARA_WARDEN = { id: 'nara-bosque-ren', x: 315, y: 249, r: 18, label: 'Ren · Bosque dos Cervos' };
export const NARA_SHELTER = { x: 308, y: 234 };
export const NARA_WARDEN_FEET = { x: 326, y: 242 };
export const NARA_SHELTER_WALL = { x: NARA_SHELTER.x - 16, y: NARA_SHELTER.y - 7, w: 32, h: 6 };

export const NARA_TRAILS = {
  norte: { id: 'nara-bosque-aceiro', x: 193, y: 108, r: 15, label: 'Fita do aceiro norte' },
  sul: { id: 'nara-bosque-baixada', x: 194, y: 289, r: 15, label: 'Estaca da baixada' },
} as const;
export type NaraTrail = keyof typeof NARA_TRAILS;

export const NARA_TRAIL_NOTES: Record<NaraTrail, Record<NaraTrail, string>> = {
  norte: {
    norte: 'A fita está seca e a borda do caminho tem pegadas de sandálias. O último vigia passou sem sair da trilha.',
    sul: 'Há cascos pequenos e marcas fundas no barro. Uma corça e seu filhote descem para beber aqui.',
  },
  sul: {
    norte: 'Galhos novos cobrem metade da passagem. Para contornar, seria preciso sair do aceiro e entrar na mata dos cervos.',
    sul: 'A água já baixou. As pegadas de sandálias cruzam pelo cascalho seco da borda.',
  },
};
