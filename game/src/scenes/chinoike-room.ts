import { mirrorPlateMark, PLATE_DIRECTIONS, type PlateDirection, type PlateMode } from '../data/chinoike-room';
import { ovalpx, poly, px, type G } from '../render/gfx';
import type { Minigame } from './minigames';

const INDICATORS = ['↑', '→', '↓', '←'] as const;
const VECTORS = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const;

function markArt(g: G, x: number, y: number, mark: PlateDirection, color: string) {
  ovalpx(g, x, y, 12, 12, '#514043');
  ovalpx(g, x, y, 10, 10, '#846852');
  ovalpx(g, x, y, 8, 8, '#63504b');
  const [dx, dy] = VECTORS[mark];
  poly(g, [[x + dx * 8, y + dy * 8], [x - dy * 3, y + dx * 3], [x + dy * 3, y - dx * 3]], color);
  px(g, x - 1, y - 1, 3, 3, '#e0c28d');
}

export class ChinoikePlateTrial implements Minigame {
  readonly title = 'Ajuste das chapas';
  readonly presentation = 'chinoike-room';
  readonly help: string;
  options: NonNullable<Minigame['options']>;
  readonly copy: PlateDirection[] = [0, 0, 0];
  done = false;
  score = 0;

  constructor(private readonly marks: readonly PlateDirection[], private readonly mode: PlateMode) {
    this.help = mode === 'verso' ? 'A chapa está vista pelo verso. Troque Leste e Oeste. Norte e Sul ficam onde estão.'
      : 'Gire cada peça até reproduzir a direção da chapa de referência.';
    this.options = this.controls();
  }

  private controls(): NonNullable<Minigame['options']> {
    return [...this.copy.map((mark, index) => ({
      label: `Girar peça ${index + 1} ${INDICATORS[mark]}`,
      sub: `Chapa: ${PLATE_DIRECTIONS[this.marks[index]]} · Cópia: ${PLATE_DIRECTIONS[mark]}`,
    })), { label: 'Conferir impressão', sub: '4 · Aplicar o molde' }];
  }

  update() {}
  press() {}

  choose(index: number) {
    if (this.done) return;
    if (index === 3) {
      this.score = Number(this.marks.every((mark, i) => this.copy[i] === (this.mode === 'verso' ? mirrorPlateMark(mark) : mark)));
      this.done = true;
    } else if (index >= 0 && index < 3) {
      this.copy[index] = ((this.copy[index] + 1) % 4) as PlateDirection;
      this.options = this.controls();
    }
  }

  status() {
    if (this.done) return this.score ? 'As marcas se encaixaram' : 'A cera marcou fora das ranhuras';
    return this.mode === 'verso' ? 'Olhar Escarlate · Chapa vista pelo verso' : 'Chapa de referência em cima · Cópia embaixo';
  }

  render(g: G, w: number, h: number) {
    const compact = innerHeight <= 490 && innerWidth > innerHeight;
    const space = Math.round(w * (compact ? .52 : 1)), width = Math.min(181, space - 16);
    const x = Math.round((space - width) / 2), y = Math.max(12, Math.round(h * (compact ? .15 : .13)));
    px(g, 0, 0, w, h, 'rgba(30,22,25,.6)');
    px(g, x, y, width, 86, '#3f3134');
    px(g, x + 2, y + 2, width - 4, 82, '#a78361');
    px(g, x + 5, y + 5, width - 10, 76, '#67504b');
    px(g, x + 8, y + 41, width - 16, 2, this.mode === 'verso' ? '#b57265' : '#b89a70');
    for (let i = 0; i < 3; i++) {
      const cx = x + Math.round(width * (.2 + i * .3));
      markArt(g, cx, y + 24, this.marks[i], this.mode === 'verso' ? '#ed9b86' : '#dbc08a');
      markArt(g, cx, y + 62, this.copy[i], '#b2c5a6');
    }
  }
}
