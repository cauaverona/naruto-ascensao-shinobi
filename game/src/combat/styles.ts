interface Style {
  title: string;
  strike: string;
  accent: string;
  opener: 'pressao' | 'guarda' | 'alcance' | 'finta';
}

export const DUEL_STYLES: Record<string, Style> = {
  haku: { title: 'Gelo e jogo de distância', strike: 'Palma veloz', accent: '#c3e7ec', opener: 'alcance' },
  zabuza: { title: 'Pressão na neblina', strike: 'Corte da lâmina pesada', accent: '#b8c5c9', opener: 'pressao' },
  floresta: { title: 'Cópias e arremessos', strike: 'Finta do batedor', accent: '#b8b993', opener: 'alcance' },
  gaara: { title: 'Guarda de areia', strike: 'Investida de areia', accent: '#d4b075', opener: 'guarda' },
  invasao: { title: 'Arremessos e recuos', strike: 'Corte de contenção', accent: '#b2b4a4', opener: 'alcance' },
  akatsuki: { title: 'Cópias e lâmina pesada', strike: 'Varredura da lâmina', accent: '#9ab2d4', opener: 'finta' },
  orochimaru: { title: 'Serpentes e pressão', strike: 'Bote rápido', accent: '#bb9bd5', opener: 'finta' },
  jiraiya: { title: 'Treino de Rasengan', strike: 'Palma de treino', accent: '#a3d4ee', opener: 'pressao' },
  kabuto: { title: 'Precisão médica', strike: 'Corte curto', accent: '#a5e2cb', opener: 'finta' },
  itachi: { title: 'Olhar e genjutsu', strike: 'Passo oculto', accent: '#d68aa6', opener: 'finta' },
  jirobo: { title: 'Guarda e pedra', strike: 'Impacto do ombro', accent: '#dbb18c', opener: 'guarda' },
  kidomaru: { title: 'Teia e arremessos', strike: 'Golpe em sequência', accent: '#e5d1b4', opener: 'alcance' },
  tayuya: { title: 'Flauta e ilusões', strike: 'Golpe de flauta', accent: '#c9a4d4', opener: 'alcance' },
  sakon: { title: 'Ofensiva em dupla', strike: 'Golpe duplo', accent: '#bdabc9', opener: 'pressao' },
  naruto: { title: 'Pressão e improviso', strike: 'Investida turbulenta', accent: '#f0a75d', opener: 'pressao' },
  sasuke: { title: 'Fintas e arremessos', strike: 'Chute de giro', accent: '#a7b8ee', opener: 'finta' },
  'sasuke-vale': { title: 'Katon e pressão na margem', strike: 'Chute de giro', accent: '#d99b87', opener: 'finta' },
  sakura: { title: 'Guarda e leitura', strike: 'Golpe de resposta', accent: '#eca3b2', opener: 'guarda' },
  ino: { title: 'Fintas e brechas', strike: 'Passo cruzado', accent: '#c8ace7', opener: 'finta' },
  shikamaru: { title: 'Distância e iscas', strike: 'Rasteira de corte', accent: '#c3c98a', opener: 'alcance' },
  choji: { title: 'Guarda firme', strike: 'Ombro de avanço', accent: '#e4ae7c', opener: 'guarda' },
  kiba: { title: 'Fechamento rápido', strike: 'Bote em arco', accent: '#e18d71', opener: 'pressao' },
  hinata: { title: 'Contra-ataque preciso', strike: 'Palma curta', accent: '#e5d3ef', opener: 'guarda' },
  shino: { title: 'Controle de alcance', strike: 'Corte de aproximação', accent: '#a4c295', opener: 'alcance' },
  emi: { title: 'Passos e fintas', strike: 'Giro lateral', accent: '#e2b383', opener: 'finta' },
  'rock-lee': { title: 'Taijutsu e velocidade', strike: 'Redemoinho da Folha', accent: '#a6ce72', opener: 'pressao' },
  neji: { title: 'Precisão e contra-ataque', strike: 'Palma de precisão', accent: '#d7dfef', opener: 'guarda' },
  tenten: { title: 'Arremessos à distância', strike: 'Passo do arremesso', accent: '#ebafaf', opener: 'alcance' },
  maki: { title: 'Guarda da ronda', strike: 'Chute de contenção', accent: '#e0ad74', opener: 'guarda' },
  daichi: { title: 'Corpo a corpo', strike: 'Direto de avanço', accent: '#cb9b80', opener: 'pressao' },
};
