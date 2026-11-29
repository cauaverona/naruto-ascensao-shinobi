import type { SoundId } from '../data/classic-encounters';

export const SOUND_DIALOGUE: Record<SoundId, { opening: string; after: string }> = {
  jirobo: {
    opening: 'A pressa deixou sua equipe espalhada. Esta trilha acaba quando eu decidir.',
    after: 'O chão cedeu. Mais adiante, Kidōmaru já deve ter encontrado um lugar para armar a teia.',
  },
  kidomaru: {
    opening: 'Eu pude contar seus passos desde o riacho. Vamos ver se você percebe onde termina a trilha e começa a teia.',
    after: 'Você fechou a distância mais rápido do que eu esperava. Tayuya ouviu a confusão. Ela já sabe que você vem.',
  },
  tayuya: {
    opening: 'Fiquem em silêncio. Se ouvirem uma segunda flauta lá no fundo da mata, já vão estar seguindo o caminho errado.',
    after: 'Você esperou a pausa em vez de seguir o som. Agora o Sasuke deve estar perto da saída.',
  },
  sakon: {
    opening: 'Vocês deixaram o resto do grupo para trás? Então meu irmão vai conhecer quem sobrou.',
    after: 'A dupla recuou para os troncos. O caminho para o Vale está livre.',
  },
};
