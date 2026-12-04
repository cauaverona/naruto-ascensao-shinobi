import { describe, expect, it, vi } from 'vitest';
import type { Actor } from '../src/render/sprites';
import { FUMA_STATIONS } from '../src/data/fuma-return';
import { NARA_POSTS } from '../src/data/nara-crossing';
import { FumaReturnTrial } from '../src/scenes/fuma-return';
import { JukenDojoTrial } from '../src/scenes/juken-dojo';
import { KaitenDojoTrial } from '../src/scenes/kaiten-dojo';
import { AkimichiDrill } from '../src/scenes/akimichi-drill';
import { YamanakaListenTrial } from '../src/scenes/yamanaka-signal';
import { NaraCrossingTrial, WoodsSubstitutionTrial, WoodsTrackingTrial } from '../src/scenes/woods-trials';

vi.mock('../src/render/sprites', () => ({ drawActor: vi.fn() }));

describe('Provas de campo na Floresta de Konoha', () => {
  it('a prova Fūma só aprova o arco que passa pelo anel com a recepção na faixa oposta', () => {
    for (const [stationIndex, station] of FUMA_STATIONS.entries()) {
      const trial = (arc: number, catchLane: number) => {
        let launched = 0;
        const game = new FumaReturnTrial(station, { role: 'player' }, true, () => { launched++; return true; });
        game.choose(arc);
        game.choose(arc);
        game.update(1);
        if (game.options) {
          game.choose(catchLane);
          game.update(1);
        }
        expect(launched).toBe(1);
        expect(game.done).toBe(true);
        return game.score;
      };
      expect(trial(stationIndex, 1 - stationIndex)).toBe(1);
      expect(trial(stationIndex, stationIndex)).toBe(0);
      expect(trial(1 - stationIndex, stationIndex)).toBe(0);
    }
  });
  it('repete a travessia sem cronômetro e só confirma o lançamento dentro do alcance e da cobertura', () => {
    const trial = new NaraCrossingTrial(NARA_POSTS[0], { role: 'player' }, true, true);
    trial.update(90);
    expect(trial.status()).toMatch(/Passo 1\/7.*Fora do alcance/);
    for (let i = 0; i < 6; i++) trial.choose(0);
    expect(trial.options?.[0].label).toBe('Repetir a travessia');
    trial.choose(0);
    trial.choose(0);
    expect(trial.status()).toMatch(/Ao alcance.*Sem cobertura/);
    trial.choose(0);
    expect(trial.status()).toMatch(/Ao alcance.*Faixa azul sob o pilar/);
    trial.choose(1);
    expect(trial).toMatchObject({ done: true, score: 1, castStep: 2 });
    trial.choose(0);
    expect(trial.castStep).toBe(2);
  });
  it('permite observar com pouco chakra e bloqueia o lançamento', () => {
    const trial = new NaraCrossingTrial(NARA_POSTS[1], { role: 'player' }, true, false);
    for (let i = 0; i < 4; i++) trial.choose(0);
    expect(trial.status()).toMatch(/Ao alcance.*Faixa azul sob o pilar/);
    expect(trial.options).toHaveLength(1);
    trial.choose(1);
    expect(trial.done).toBe(false);
  });
  it('permite observar sem cronômetro e exige revisão antes de mostrar o próximo trecho', () => {
    const order = [0.9, 0.4, 0, 0.99];
    const trial = new WoodsTrackingTrial(() => order.shift()!, () => {});
    expect(trial.options?.[2].detail).toMatch(/voltado para o fundo/);
    trial.update();
    trial.choose(1);
    expect(trial.options).toBeUndefined();
    expect(trial.status()).toMatch(/Rastro errado/);
    trial.choose(2);
    trial.press(true);
    expect(trial.status()).toContain('2/4');
    expect(trial.options?.[1].detail).toMatch(/voltado para o fundo/);
    trial.choose(1);
    trial.press(true);
    trial.choose(0);
    trial.press(true);
    trial.choose(2);
    expect(trial.done).toBe(true);
    expect(trial.score).toBe(0.75);
    trial.press(true);
    expect(trial.options).toBeUndefined();
  });

  it('conta cedo, tarde e defesa limpa e aguarda o jogador entre arremessos', () => {
    const player: Actor = { role: 'player' };
    const mentor: Actor = { role: 'gen' };
    const trial = new WoodsSubstitutionTrial(player, mentor, {} as HTMLCanvasElement, true, () => {});
    trial.update(10);
    expect(trial.status()).toContain('Prepare-se');
    trial.press(true);
    trial.press(true);
    expect(trial.status()).toContain('Cedo demais');
    trial.update(8);
    expect(trial.status()).toContain('Cedo demais');
    trial.press(true);
    trial.update(4);
    expect(trial.status()).toContain('Atrasou');
    for (const time of [1.36, 1.49, 1.32]) {
      trial.update(0.4);
      trial.press(true);
      trial.update(time);
      expect(trial.status()).toContain('Agora!');
      trial.press(true);
      expect(trial.status()).toContain('Troca limpa');
    }
    expect(trial.done).toBe(true);
    expect(trial.score).toBe(0.6);
  });
});

describe('Prática de Jūken no dojô', () => {
  it('espera o jogador preparar cada arremesso e exige três rotações no momento certo', () => {
    const trial = new KaitenDojoTrial({ role: 'player' }, true);
    trial.update(60);
    expect(trial.status()).toBe('Prepare a base para o primeiro saco');
    trial.press(true);
    trial.press(true);
    expect(trial.status()).toContain('Girou cedo demais');
    for (const seconds of [1.13, 1.2, 1.04]) {
      trial.update(30);
      trial.press(true);
      trial.update(seconds);
      expect(trial.status()).toContain('Agora, gire!');
      trial.press(true);
    }
    expect(trial).toMatchObject({ done: true, score: 0.75 });
  });
  it('guarda duas sequências sem limite para memorização e avalia cada palma na ordem', () => {
    const trial = new JukenDojoTrial(() => 0, true);
    trial.update(90);
    expect(trial.status()).toContain('Alto esquerdo, depois Baixo direito');
    trial.choose(0);
    expect(trial.status()).not.toMatch(/Alto esquerdo/);
    trial.choose(3);
    trial.choose(3);
    expect(trial.status()).toContain('Alto direito, depois Baixo esquerdo');
    trial.choose(0);
    trial.choose(1);
    trial.choose(2);
    expect(trial.status()).toBe('3/4 palmas nas marcas certas');
    expect(trial).toMatchObject({ score: 0.75, done: true });
  });
});

describe('Circuito da expansão', () => {
  it.each([[1, 0, 1, 0, 0, 1], [0, 0, 1, 1, 0, 1]])
    ('permite mais de uma estratégia para distribuir o fôlego (%j)', (...choices) => {
      const trial = new AkimichiDrill({ role: 'player' }, true);
      trial.update(100);
      expect(trial.status()).toContain('Trecho 1/6');
      for (const choice of choices) trial.choose(choice);
      expect(trial).toMatchObject({ done: true, score: 0.75 });
      expect(trial.status()).toContain('3/4 fardos');
    });

  it('cobra expansão em desvio sem dar ponto e impede rolar quando faltar fôlego', () => {
    const trial = new AkimichiDrill({ role: 'player' }, true);
    trial.choose(1);
    trial.choose(1);
    expect(trial.status()).toMatch(/Trecho 3\/6.*Fôlego 0\/10.*1\/4 fardos/);
    expect(trial.options).toHaveLength(1);
    trial.choose(1);
    expect(trial.status()).toContain('Trecho 3/6');
    for (let i = 0; i < 4; i++) trial.choose(0);
    expect(trial).toMatchObject({ done: true, score: 0.25 });
  });
});

describe('Escuta Yamanaka', () => {
  it('compara as sequências sem passar o tempo e aplica a ajuda somente na clareira', () => {
    const cover = new YamanakaListenTrial(() => 0, false);
    const open = new YamanakaListenTrial(() => 0, true);
    expect(cover.status()).toMatch(/Escuta 1\/4.*Norte: Folha e Meia-lua/);
    cover.choose(0);
    open.choose(0);
    expect(cover.options?.[1].sub).toBe('Meia-lua e Meia-lua');
    expect(open.options?.[1].sub).toBe('Folha e Meia-lua → Meia-lua e Meia-lua');
    expect(open.options?.[0].sub).toBe('Folha e Meia-lua → Folha e Meia-lua');
    open.choose(1);
    for (let i = 0; i < 3; i++) {
      open.update();
      open.choose(0);
      open.choose(0);
    }
    expect(open).toMatchObject({ done: true, score: 0.75 });
  });
});
