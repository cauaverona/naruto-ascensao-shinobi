export const SARUTOBI_WINDSOCK = { id: 'sarutobi-fita', x: 207, y: 212, r: 17, label: 'Fita de vento da ronda' };
export const SARUTOBI_BEACON = { id: 'sarutobi-resposta', x: 501, y: 122, r: 16, label: 'Lanterna de resposta da ronda' };
export const SARUTOBI_POSTS = [
  {
    id: 'sarutobi-braseiro-norte', x: 264, y: 72, r: 17, label: 'Braseiro da encosta',
    wind: 'encosta', note: 'A fita aponta para a encosta. A fumaça do braseiro da encosta sai para o leito aberto do riacho.',
  },
  {
    id: 'sarutobi-braseiro-sul', x: 365, y: 319, r: 17, label: 'Braseiro da margem baixa',
    wind: 'margem', note: 'A fita aponta para a margem baixa. A fumaça do braseiro perto da ponte sul sai para o leito aberto do riacho.',
  },
] as const;

export type SarutobiPost = typeof SARUTOBI_POSTS[number];
