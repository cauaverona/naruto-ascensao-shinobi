export const CISTERN_FLOW_RACK = { id: 'cisterna-mesa-vazao', label: 'Bancada de vazão', x: 126, y: 196, r: 17 };
export const CISTERN_FLOW_WEIR = { id: 'cisterna-canais-de-teste', label: 'Canais de teste', x: 318, y: 188, r: 17 };

export interface CisternFlowReading {
  level: number;
  drift: number;
}

export const FLOW_CHANNELS = [
  { label: 'Canal estreito', sub: 'Vazão baixa', color: '#87b5a3', pipes: 1 },
  { label: 'Canal médio', sub: 'Vazão média', color: '#95c9bd', pipes: 2 },
  { label: 'Canal largo', sub: 'Vazão alta', color: '#bdede0', pipes: 3 },
] as const;
