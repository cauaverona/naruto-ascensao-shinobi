export const INUZUKA_TRAILS = [
  {
    id: 'norte', name: 'Margem norte',
    scent: { id: 'inuzuka-faro-norte', x: 179, y: 129, r: 17, label: 'Pegadas na argila' },
    bank: { id: 'inuzuka-margem-norte', x: 472, y: 116, r: 17, label: 'Busca na margem norte' },
    fresh: 'Na argila, as marcas cortam as gotas da chuva. O cheiro de cânfora segue para a ponte.',
    old: 'A água cobriu as marcas na argila. O cheiro de cânfora para antes da ponte.',
  },
  {
    id: 'sul', name: 'Margem sul',
    scent: { id: 'inuzuka-faro-sul', x: 258, y: 323, r: 17, label: 'Rastro entre as folhas' },
    bank: { id: 'inuzuka-margem-sul', x: 517, y: 316, r: 17, label: 'Busca na margem sul' },
    fresh: 'As folhas foram viradas depois da chuva. O cheiro de cânfora segue para a ponte.',
    old: 'As folhas grudaram na lama durante a chuva. O cheiro de cânfora para antes da ponte.',
  },
] as const;

export type InuzukaTrail = typeof INUZUKA_TRAILS[number];
