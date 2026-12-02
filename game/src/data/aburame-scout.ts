export const ABURAME_ROUTES = [
  {
    id: 'norte', name: 'Ponte norte',
    launch: { id: 'aburame-envio-norte', x: 309, y: 75, r: 17, label: 'Raízes da trilha norte' },
    crossing: { id: 'aburame-verificar-norte', x: 493, y: 117, r: 17, label: 'Saída da ponte norte' },
    caution: 'Os insetos voltaram com barro úmido. Há tábuas soltas na saída norte. Confira a borda e marque as tábuas firmes.',
    clear: 'Os insetos trouxeram pó seco da saída norte. As tábuas estão firmes até a margem leste.',
  },
  {
    id: 'sul', name: 'Ponte sul',
    launch: { id: 'aburame-envio-sul', x: 311, y: 323, r: 17, label: 'Raízes da trilha sul' },
    crossing: { id: 'aburame-verificar-sul', x: 484, y: 318, r: 17, label: 'Saída da ponte sul' },
    caution: 'Fragmentos de cascalho vieram nas asas. Na saída sul há pedras soltas. Confira os apoios e marque as pedras firmes.',
    clear: 'Os insetos trouxeram areia fina da saída sul. O cascalho assentou e a passagem está firme.',
  },
] as const;

export type AburameRoute = typeof ABURAME_ROUTES[number];
export const ABURAME_RETURN = { id: 'aburame-retorno', x: 215, y: 190, r: 17, label: 'Pedra de retorno da colônia' };
