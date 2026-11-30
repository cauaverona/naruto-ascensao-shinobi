import { describe, expect, it, vi } from 'vitest';
import type { Actor } from '../src/render/sprites';
import { WoodsSubstitutionTrial, WoodsTrackingTrial } from '../src/scenes/woods-trials';

vi.mock('../src/render/sprites', () => ({ drawActor: vi.fn() }));

describe('Provas de campo na Floresta de Konoha', () => {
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
