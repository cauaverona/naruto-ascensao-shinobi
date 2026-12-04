import { ABURAME_GARDEN_DOOR, ABURAME_GARDEN_ENTRY, ABURAME_GARDEN_MAP } from '../data/aburame-garden';
import { AKIMICHI_PATIO_DOOR, AKIMICHI_PATIO_ENTRY, AKIMICHI_PATIO_MAP } from '../data/akimichi-pavilion';
import { CHINOIKE_ROOM_DOOR, CHINOIKE_ROOM_ENTRY, CHINOIKE_ROOM_MAP } from '../data/chinoike-room';
import { chinoikeRoomOpen } from './chinoike-room';
import { FUMA_POST_DOOR, FUMA_POST_ENTRY, FUMA_POST_MAP } from '../data/fuma-post';
import { FUMA_FIELD } from './fuma-return';
import { fumaPostUnlocked } from './fuma-post';
import { HYUGA_DOJO_DOOR, HYUGA_DOJO_ENTRY } from '../data/hyuga-dojo';
import { INUZUKA_YARD_DOOR, INUZUKA_YARD_ENTRY, INUZUKA_YARD_MAP } from '../data/inuzuka-yard';
import { KAGUYA_DRILL_DOOR, KAGUYA_DRILL_ENTRY, KAGUYA_DRILL_MAP } from '../data/kaguya-drill';
import { kaguyaRoomOpen } from './kaguya-drill';
import { KURAMA_ROOM_DOOR, KURAMA_ROOM_ENTRY, KURAMA_ROOM_MAP } from '../data/kurama-room';
import { kuramaRoomOpen } from './kurama-room';
import { SARUTOBI_POST_DOOR, SARUTOBI_POST_ENTRY, SARUTOBI_POST_MAP } from '../data/sarutobi-post';
import { SENJU_ANNEX_DOOR, SENJU_ANNEX_ENTRY, SENJU_ANNEX_MAP } from '../data/senju-annex';
import { UCHIHA_COURT_DOOR, UCHIHA_COURT_ENTRY, UCHIHA_COURT_MAP } from '../data/uchiha-courtyard';
import { SEAL_ROOM_DOOR, SEAL_ROOM_ENTRY, SEAL_ROOM_MAP } from '../data/uzumaki-room';
import { YUKI_ROOM_DOOR, YUKI_ROOM_ENTRY, YUKI_ROOM_MAP } from '../data/yuki-room';
import { yukiRoomOpen } from './yuki-room';
import type { MapId } from '../data/characters';
import type { Campaign } from '../state/campaign';
import { hospital } from './hospital';
import { towerAdministration } from './hokage-tower';
import { hyugaDojoOpen } from './hyuga-dojo';
import { woodsPatrolClosed } from './konoha-forest';
import { sarutobiPostOpen } from './sarutobi-post';
import { senjuAnnexOpen } from './senju-annex';
import { uchihaCourtyardOpen } from './uchiha-courtyard';

interface ClanEntrance {
  from: MapId;
  to: MapId;
  door: { id: string; label: string; x: number; y: number; r: number };
  entry: { x: number; y: number; dir: 'up' | 'down' | 'left' | 'right' };
  closure(c: Campaign): string | undefined;
}

const WATCH_ALERT = 'A guarda suspendeu as visitas durante o alerta. Volte quando liberar a ronda.';
const AFTER_ASSIGNMENTS = 'A entrada abre depois das primeiras missões da equipe Genin.';
const patrolClosure = (c: Campaign) => woodsPatrolClosed(c) ? WATCH_ALERT : undefined;

export const CLAN_ENTRANCES: readonly ClanEntrance[] = [
  {
    from: 'rua', to: 'dojo-hyuga', door: HYUGA_DOJO_DOOR, entry: HYUGA_DOJO_ENTRY,
    closure: c => hyugaDojoOpen(c) ? undefined : patrolClosure(c) ?? 'O dojô recebe shinobi depois da graduação.',
  },
  { from: 'rua', to: AKIMICHI_PATIO_MAP, door: AKIMICHI_PATIO_DOOR, entry: AKIMICHI_PATIO_ENTRY, closure: patrolClosure },
  { from: 'rua', to: INUZUKA_YARD_MAP, door: INUZUKA_YARD_DOOR, entry: INUZUKA_YARD_ENTRY, closure: patrolClosure },
  { from: 'bosque', to: ABURAME_GARDEN_MAP, door: ABURAME_GARDEN_DOOR, entry: ABURAME_GARDEN_ENTRY, closure: patrolClosure },
  {
    from: 'bosque', to: FUMA_POST_MAP, door: FUMA_POST_DOOR, entry: FUMA_POST_ENTRY,
    closure: c => patrolClosure(c) ?? (!fumaPostUnlocked(c) ? AFTER_ASSIGNMENTS
      : FUMA_FIELD.suspended(c) ? 'A trilha do posto aguarda a passagem da escolta.' : undefined),
  },
  {
    from: 'rua', to: UCHIHA_COURT_MAP, door: UCHIHA_COURT_DOOR, entry: UCHIHA_COURT_ENTRY,
    closure: c => uchihaCourtyardOpen(c) ? undefined : patrolClosure(c) ?? AFTER_ASSIGNMENTS,
  },
  {
    from: 'torre', to: SEAL_ROOM_MAP, door: SEAL_ROOM_DOOR, entry: SEAL_ROOM_ENTRY,
    closure: c => towerAdministration(c) === 'emergencia' ? WATCH_ALERT : undefined,
  },
  {
    from: SEAL_ROOM_MAP, to: YUKI_ROOM_MAP, door: YUKI_ROOM_DOOR, entry: YUKI_ROOM_ENTRY,
    closure: c => yukiRoomOpen(c) ? undefined : patrolClosure(c) ?? AFTER_ASSIGNMENTS,
  },
  {
    from: SEAL_ROOM_MAP, to: CHINOIKE_ROOM_MAP, door: CHINOIKE_ROOM_DOOR, entry: CHINOIKE_ROOM_ENTRY,
    closure: c => chinoikeRoomOpen(c) ? undefined : patrolClosure(c) ?? AFTER_ASSIGNMENTS,
  },
  {
    from: 'torre', to: KURAMA_ROOM_MAP, door: KURAMA_ROOM_DOOR, entry: KURAMA_ROOM_ENTRY,
    closure: c => kuramaRoomOpen(c) ? undefined : patrolClosure(c) ?? AFTER_ASSIGNMENTS,
  },
  {
    from: 'torre', to: SARUTOBI_POST_MAP, door: SARUTOBI_POST_DOOR, entry: SARUTOBI_POST_ENTRY,
    closure: c => sarutobiPostOpen(c) ? undefined : patrolClosure(c) ?? AFTER_ASSIGNMENTS,
  },
  {
    from: 'hospital', to: KAGUYA_DRILL_MAP, door: KAGUYA_DRILL_DOOR, entry: KAGUYA_DRILL_ENTRY,
    closure: c => kaguyaRoomOpen(c) ? undefined : hospital(c).state === 'aberto'
      ? AFTER_ASSIGNMENTS
      : 'A Sala de Resgate reabre quando a recepção do Hospital voltar a atender.',
  },
  {
    from: 'hospital', to: SENJU_ANNEX_MAP, door: SENJU_ANNEX_DOOR, entry: SENJU_ANNEX_ENTRY,
    closure: c => senjuAnnexOpen(c) ? undefined : hospital(c).state === 'aberto'
      ? AFTER_ASSIGNMENTS
      : 'O anexo reabre quando a recepção do hospital voltar a atender.',
  },
];
