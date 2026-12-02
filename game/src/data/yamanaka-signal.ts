export const YAMANAKA_LISTEN_POSTS = [
  { id: 'yamanaka-pedra', x: 295, y: 159, r: 17, label: 'Pedra de escuta', exposed: false },
  { id: 'yamanaka-clareira', x: 339, y: 202, r: 16, label: 'Clareira aberta', exposed: true },
] as const;
export const YAMANAKA_RETURN_POSTS = [
  { id: 'yamanaka-responder', x: 328, y: 318, r: 17, label: 'Baliza de resposta', route: 'mensagem' },
  { id: 'yamanaka-registrar', x: 628, y: 155, r: 17, label: 'Livro de ronda do abrigo', route: 'livro' },
] as const;
export type YamanakaReport = typeof YAMANAKA_RETURN_POSTS[number]['route'];

export const YAMANAKA_SIGNAL_NOTE = 'Compare três canais em duas escutas. Confirme o único que mantém a mesma sequência.';
export const YAMANAKA_SIGNAL_FINDING = 'A ronda desviou da margem baixa. O aviso deve orientar quem ainda estiver a caminho da ponte sul.';
