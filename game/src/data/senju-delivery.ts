export const SENJU_LOAD = { id: 'senju-carga', x: 154, y: 159, r: 17, label: 'Caixa de remédios da ronda' };
export const SENJU_SHELTER = { id: 'senju-abrigo', x: 622, y: 155, r: 17, label: 'Mesa de recebimento da ronda' };
export const SENJU_CROSSINGS = [
  {
    id: 'senju-ponte-norte', x: 374, y: 119, r: 16, label: 'Acesso à ponte norte', cost: 9,
    briefing: 'A ponte norte encurta o percurso até o abrigo. As tábuas úmidas exigem mais firmeza para manter a caixa nivelada.',
    action: 'Firmar a caixa e seguir pela ponte norte',
    landing: { id: 'senju-saida-norte', x: 464, y: 120, r: 12, label: 'Saída da ponte norte' },
  },
  {
    id: 'senju-ponte-sul', x: 371, y: 317, r: 16, label: 'Acesso à ponte sul', cost: 5,
    briefing: 'Pela ponte sul, a trilha sobe devagar. A travessia exige menos fôlego e deixa as mãos livres para recolher uma compressa da reserva.',
    action: 'Ajustar a alça e seguir pela ponte sul',
    landing: { id: 'senju-saida-sul', x: 470, y: 317, r: 12, label: 'Saída da ponte sul' },
  },
] as const;
