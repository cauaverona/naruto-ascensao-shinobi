export const CHINOIKE_LEDGER = { id: 'chinoike-livro', x: 345, y: 216, r: 17, label: 'Livro de rotas da expedição' };
export const CHINOIKE_SEALS = [
  { id: 'chinoike-chapa-clareira', x: 309, y: 169, r: 17, label: 'Chapa da clareira', grooves: 1, mark: 'uma ranhura no bronze' },
  { id: 'chinoike-chapa-cedro', x: 558, y: 304, r: 17, label: 'Chapa da trilha do cedro', grooves: 2, mark: 'duas ranhuras no bronze' },
] as const;

export type ChinoikeSeal = typeof CHINOIKE_SEALS[number];
