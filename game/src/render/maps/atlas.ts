import type { MapId } from '../../data/characters';
import type { GameMap, Spot } from './types';
import type { ClanGuide, ClanGuideTarget } from '../../systems/clan-guide';

export interface MapGoal {
  map: MapId;
  x: number;
  y: number;
  lift: number;
  regional?: boolean;
}

type MarkerKind = 'player' | 'objective' | 'exit' | 'closed' | 'place' | 'mission';
interface Marker {
  id: string;
  name: string;
  kind: MarkerKind;
  x: number;
  y: number;
  to?: MapId;
  closure?: string;
}

export interface AtlasPassage {
  from: MapId;
  to: MapId;
  door: Pick<Spot, 'id' | 'label' | 'x' | 'y'>;
  closure?: string;
}

interface AtlasInput {
  maps: Record<MapId, GameMap>;
  player: { map: MapId; x: number; y: number; seen: string[] };
  objective: string;
  goal: MapGoal | null;
  guide?: ClanGuide & { target: ClanGuideTarget };
  passages: readonly AtlasPassage[];
  walkingClosure(from: MapId, to: MapId): string | undefined;
  missionSpots(map: MapId): Spot[];
  serviceSpots?: (map: MapId) => Spot[];
  paint(g: CanvasRenderingContext2D, area: GameMap): void;
}

const KONOHA: MapId[] = ['rua', 'campo', 'sala', 'torre', 'hospital', 'bosque'];
const LEGEND: Record<MarkerKind, string> = {
  player: 'Você', objective: 'Objetivo', exit: 'Passagem', closed: 'Acesso suspenso', place: 'Local', mission: 'Missão',
};

function node<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

export function nextAtlasPassage(passages: readonly AtlasPassage[], from: MapId, to: MapId): AtlasPassage | undefined {
  if (from === to) return;
  const visited = new Set<MapId>([from]);
  const queue = [{ map: from, first: undefined as AtlasPassage | undefined }];
  for (const { map, first } of queue) {
    for (const passage of passages) {
      if (passage.from !== map || passage.closure || visited.has(passage.to)) continue;
      const step = first ?? passage;
      if (passage.to === to) return step;
      visited.add(passage.to);
      queue.push({ map: passage.to, first: step });
    }
  }
}

function mapPassages(input: AtlasInput, area: GameMap): AtlasPassage[] {
  return [
    ...area.exits.map(({ rect, to, label }) => ({
      from: area.id, to, closure: input.walkingClosure(area.id, to),
      door: { id: `saida-${to}`, label, x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 },
    })),
    ...input.passages.filter(({ from }) => from === area.id),
  ];
}

function markersFor(input: AtlasInput, area: GameMap, passages: readonly AtlasPassage[]): Marker[] {
  const { goal, player } = input;
  const mission = input.missionSpots(area.id);
  const exits: Marker[] = passages.filter(({ from }) => from === area.id)
    .map(({ to, door: { id, label, x, y }, closure }) => closure
      ? { id, name: label, kind: 'closed', x, y, closure }
      : { id, name: label, kind: 'exit', to, x, y });
  const points: Marker[] = [
    ...exits,
    ...[...area.spots, ...(input.serviceSpots?.(area.id) ?? [])].filter(({ id }) => !exits.some((exit) => exit.id === id))
      .map(({ id, label, x, y }): Marker => ({ id, name: label, kind: 'place', x, y })),
    ...mission.map(({ id, label, x, y }): Marker => ({ id, name: label, kind: 'mission', x, y })),
  ];
  const target = input.guide?.target;
  const guide = target?.map === area.id ? target.spot : undefined;
  if (guide && !points.some(point => point.id === guide.id)) {
    points.push({ id: guide.id, name: guide.label, kind: 'mission', x: guide.x, y: guide.y });
  }
  if (goal?.map === area.id && !goal.regional) {
    const guideId = target?.map === area.id ? target.spot?.id ?? target.spotId : undefined;
    const nearby = points.findIndex((point) => point.id !== guideId && point.kind !== 'exit' && point.kind !== 'closed' && Math.hypot(point.x - goal.x, point.y - goal.y) < 17);
    const objective: Marker = { id: 'objetivo', name: 'Objetivo atual', kind: 'objective', x: goal.x, y: goal.y };
    if (nearby >= 0) points.splice(nearby, 1, { ...objective, name: points[nearby].name });
    else points.unshift(objective);
  }
  if (player.map === area.id) points.unshift({ id: 'jogador', name: 'Sua posição', kind: 'player', x: player.x, y: player.y });
  return points;
}

export function renderMapAtlas(root: HTMLElement, input: AtlasInput) {
  const nav = node('nav', 'atlas-areas');
  nav.setAttribute('aria-label', 'Áreas de Konoha');
  const content = node('section', 'atlas-area');
  const areaButtons = new Map<MapId, HTMLButtonElement>();
  const passages = Object.values(input.maps).flatMap(area => mapPassages(input, area));
  const guide = input.guide;
  const guidedDoor = guide && passages.find(({ from, door }) => from === guide.target.map
    && door.id === (guide.target.spot?.id ?? guide.target.spotId));
  const next = guide && !guidedDoor?.closure ? nextAtlasPassage(passages, input.player.map, guide.target.map) : undefined;
  const showArea = (id: MapId, selectedId?: string) => {
    const area = input.maps[id];
    for (const [mapId, button] of areaButtons) button.setAttribute('aria-pressed', String(mapId === id));
    const heading = node('header', 'atlas-heading');
    const title = node('h3', '', area.name);
    title.tabIndex = -1;
    heading.append(title, node('p', '', id === input.player.map ? 'Área atual' : area.region));
    const layout = node('div', 'atlas-layout');
    const mapColumn = node('div', 'atlas-art');
    const board = node('div', 'atlas-board');
    const canvas = node('canvas');
    canvas.width = 384;
    canvas.height = Math.round(canvas.width * area.h / area.w);
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', `Mapa ilustrado de ${area.name}`);
    const image = document.createElement('canvas');
    image.width = area.w; image.height = area.h;
    input.paint(image.getContext('2d')!, area);
    const g = canvas.getContext('2d')!;
    g.imageSmoothingEnabled = false;
    g.drawImage(image, 0, 0, canvas.width, canvas.height);
    board.append(canvas);

    const detail = node('p', 'atlas-detail');
    detail.setAttribute('aria-live', 'polite');
    const panel = node('aside', 'atlas-panel');
    const goal = node('div', 'atlas-goal');
    goal.append(node('strong', '', 'Objetivo atual'), node('p', '', input.objective));
    if (input.goal && input.goal.map !== id) {
      const go = node('button', 'atlas-go', `Ver ${input.maps[input.goal.map].name}`);
      go.type = 'button';
      go.onclick = () => showArea(input.goal!.map);
      goal.append(go);
    }
    const list = node('div', 'atlas-places');
    const controls: { marker: Marker; pin: HTMLButtonElement; row: HTMLButtonElement }[] = [];
    const highlight = (marker: Marker) => {
      for (const control of controls) {
        const active = control.marker.id === marker.id;
        control.pin.classList.toggle('is-active', active);
        if (control.marker.to) control.row.classList.toggle('is-active', active);
        else control.row.setAttribute('aria-pressed', String(active));
      }
      detail.textContent = marker.closure ?? (marker.kind === 'objective' ? input.objective : `${LEGEND[marker.kind]} · ${marker.name}`);
    };
    const activate = (marker: Marker) => marker.to ? showArea(marker.to) : highlight(marker);
    const marks = markersFor(input, area, passages);
    for (const marker of marks) {
      const pin = node('button', `atlas-pin atlas-${marker.kind}`);
      pin.type = 'button';
      pin.style.left = `${Math.max(3, Math.min(97, marker.x / area.w * 100))}%`;
      pin.style.top = `${Math.max(5, Math.min(95, marker.y / area.h * 100))}%`;
      pin.tabIndex = -1;
      pin.title = marker.name;
      pin.setAttribute('aria-label', marker.name);
      pin.append(node('span'));
      pin.onclick = () => activate(marker);
      const row = node('button', 'atlas-point');
      row.type = 'button';
      if (!marker.to) row.setAttribute('aria-pressed', 'false');
      row.append(node('i', `atlas-key atlas-${marker.kind}`), node('span', '', marker.closure ? `${marker.name} · Fechado` : marker.name));
      if (marker.to) {
        const arrow = node('b', '', '↗');
        arrow.setAttribute('aria-hidden', 'true');
        row.append(arrow);
      }
      row.onclick = () => activate(marker);
      controls.push({ marker, pin, row });
      board.append(pin);
      list.append(row);
    }
    const legend = node('div', 'atlas-legend');
    for (const kind of Object.keys(LEGEND) as MarkerKind[]) {
      if (!marks.some((mark) => mark.kind === kind)) continue;
      const item = node('span');
      item.append(node('i', `atlas-key atlas-${kind}`), document.createTextNode(LEGEND[kind]));
      legend.append(item);
    }
    mapColumn.append(board, legend, detail);
    if (guide) {
      const route = node('div', 'atlas-goal atlas-guide');
      route.append(node('strong', '', guide.title), node('p', 'atlas-guide-status', guide.status), node('p', '', guide.detail));
      if (guidedDoor?.closure) {
        route.append(node('p', '', guidedDoor.closure));
      } else if (next) {
        const step = node('button', 'atlas-go', `Próxima passagem · ${next.door.label}`);
        step.type = 'button';
        step.onclick = () => showArea(next.from, next.door.id);
        route.append(step);
      } else if (guide.target.map !== input.player.map) {
        route.append(node('p', '', 'Nenhuma rota aberta até a área indicada.'));
      }
      if (id !== guide.target.map) {
        const view = node('button', 'atlas-go', `Ver destino · ${guide.target.label}`);
        view.type = 'button';
        view.onclick = () => showArea(guide.target.map);
        route.append(view);
      }
      panel.append(route);
    }
    panel.append(goal, node('h4', '', 'Pontos no mapa'), list);
    layout.append(mapColumn, panel);
    content.replaceChildren(heading, layout);
    const target = guide?.target;
    const point = selectedId ?? (target?.map === id ? target.spot?.id ?? target.spotId : undefined);
    const selected = controls.find(control => control.marker.id === point);
    if (selected) highlight(selected.marker);
    content.parentElement?.scrollTo({ top: 0 });
    const focus = selectedId ? title : areaButtons.get(id) ?? title;
    focus.focus({ preventScroll: true });
  };
  for (const id of Object.keys(input.maps) as MapId[]) {
    if (!KONOHA.includes(id) && !input.passages.some(entrance => entrance.to === id && !entrance.closure)
      && id !== input.player.map && !input.player.seen?.includes(id)) continue;
    const button = node('button', '', input.maps[id].name);
    button.type = 'button';
    button.onclick = () => showArea(id);
    areaButtons.set(id, button);
    nav.append(button);
  }
  root.append(nav, content);
  showArea(guide?.target.map ?? input.player.map);
}
