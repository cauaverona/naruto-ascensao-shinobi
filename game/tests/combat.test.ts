import { describe, it, expect } from 'vitest';
import { makeFighter, startBattle, resolveRound, available, type Action, type Battle } from '../src/combat/engine';
import { chooseAction, duelIntent } from '../src/combat/ai';
import { CHARACTERS } from '../src/data/characters';
import { STORY_OPPONENTS } from '../src/data/classic';
import { baseStats } from '../src/data/stats';
import {
  ENCOUNTER_JUTSUS, GUARD_BREAK, HYOTON, HYOTON_GUARD, MEDICAL_PALM, SAND_SURGE, SHARINGAN_FOCUS, SHARINGAN_READING, WATER_SHARK,
} from '../src/data/jutsus';
import {
  ABURAME_SWARM, AKIMICHI_EXPANSION, AKIMICHI_ROLL, CHINOIKE_GAZE, FUMA_RETURN, HOZUKI_WATER, INUZUKA_DASH, KAGUYA_SPUR,
  KURAMA_VEIL, NARA_SHADOW, SARUTOBI_EMBERS, SENJU_BREATH, UZUMAKI_SEAL, YAMANAKA_PULSE,
} from '../src/data/clan-techniques';
import { Rng } from '../src/core/rng';
import { UCHIHA_WATCHFIRE } from '../src/data/uchiha-legacy';
import { HYUGA_KAITEN, HYUGA_PALMS } from '../src/data/hyuga-patrol';

function duel(seed = 1): Battle {
  const a = makeFighter({ id: 'p', name: 'Jogador', role: 'player', stats: baseStats(4), jutsus: { bunshin: 100, kawarimi: 100, henge: 100 } }, 0);
  const s = CHARACTERS.sasuke;
  const b = makeFighter({ id: 'sasuke', name: 'Sasuke', role: 'sasuke', stats: s.stats, jutsus: s.jutsus, personality: s.personality }, 1);
  return startBattle(a, b, seed, 0);
}

describe('combate', () => {
  function clanDuel(id: string, distance: Battle['distance']) {
    const battle = duel(5);
    battle.distance = distance;
    const [player, rival] = battle.fighters;
    player.jutsus[id] = 100;
    player.stats['Controle de chakra'] = 15;
    player.stats.Velocidade = 12;
    rival.stats.Velocidade = 3;
    return { battle, player, rival, move: { type: 'jutsu', id } as const };
  }

  it('limita a colônia em combate às porções que ficaram com o Aburame durante o reconhecimento', () => {
    const base = duel(5);
    const player = makeFighter({ id: 'p', name: 'Jogador', role: 'player', stats: baseStats(7),
      jutsus: { [ABURAME_SWARM]: 100 }, insectCapacity: 1 }, 0);
    const battle = startBattle(player, base.fighters[1], 5, 1);
    expect(player).toMatchObject({ insects: 1, insectCapacity: 1 });
    resolveRound(battle, [{ type: 'jutsu', id: ABURAME_SWARM }, { type: 'defend' }]);
    expect(player.insects).toBe(0);
    expect(resolveRound(battle, [{ type: 'focus' }, { type: 'defend' }])).toContainEqual({ t: 'swarm-regroup', who: 0 });
    expect(player.insects).toBe(1);
    expect(resolveRound(battle, [{ type: 'focus' }, { type: 'defend' }]).some(e => e.t === 'swarm-regroup')).toBe(false);

    const away = makeFighter({ id: 'p', name: 'Jogador', role: 'player', stats: baseStats(7),
      jutsus: { [ABURAME_SWARM]: 100 }, insectCapacity: 0 }, 0);
    const alone = startBattle(away, base.fighters[1], 5, 1);
    expect(available(alone, 0).find(option => option.action.type === 'jutsu' && option.action.id === ABURAME_SWARM))
      .toMatchObject({ ok: false, why: 'Colônia em reconhecimento' });
    away.chakra -= 5;
    expect(resolveRound(alone, [{ type: 'focus' }, { type: 'defend' }]).some(e => e.t === 'swarm-regroup')).toBe(false);
    expect(away.insects).toBe(0);
  });

  it('ativa o Kaiten antes de um rival mais rápido e afasta um golpe corpo a corpo totalmente absorvido', () => {
    const { battle, player, rival, move } = clanDuel(HYUGA_KAITEN, 0);
    player.stats.Velocidade = 2;
    rival.stats.Velocidade = 15;
    rival.stats.Força = 2;
    rival.stats.Taijutsu = 2;
    const { hp, chakra, stamina } = player;
    const result = resolveRound(battle, [move, { type: 'taijutsu' }]);
    expect(result[0]).toEqual({ t: 'act', who: 0, label: 'Oito Trigramas: Kaiten' });
    expect(result.some(e => e.t === 'kaiten-block' && e.amount > 0)).toBe(true);
    expect(result).toContainEqual({ t: 'move', who: 1, distance: 1 });
    expect(player).toMatchObject({ hp, chakra: chakra - 10, stamina: stamina - 4 });
    expect(player.status.kaiten).toBeUndefined();
    expect(battle.lastPublic[0]).toBe('defend');
  });

  it('absorve arremessos sem empurrar, preserva o excesso de dano e expira mesmo sem receber golpe', () => {
    const { battle, player, rival, move } = clanDuel(HYUGA_KAITEN, 2);
    player.stats.Velocidade = 2;
    rival.stats.Velocidade = 15;
    rival.stats.Bukijutsu = 24;
    rival.items.shuriken = 2;
    const result = resolveRound(battle, [move, { type: 'shuriken' }]);
    expect(result).toContainEqual({ t: 'kaiten-block', who: 0, amount: 20 });
    expect(result.some(e => e.t === 'hit' && e.who === 0 && e.amount > 0)).toBe(true);
    expect(battle.distance).toBe(2);
    resolveRound(battle, [move, { type: 'defend' }]);
    expect(player.status.kaiten).toBeUndefined();
    const after = resolveRound(battle, [{ type: 'defend' }, { type: 'shuriken' }]);
    expect(after.some(e => e.t === 'kaiten-block')).toBe(false);
  });

  it('absorve menos contra ninjutsu e deixa o genjutsu passar', () => {
    for (const id of ['gokakyu', KURAMA_VEIL]) {
      const { battle, player, rival, move } = clanDuel(HYUGA_KAITEN, 1);
      player.stats.Velocidade = 2;
      rival.stats.Velocidade = 15;
      rival.stats['Controle de chakra'] = 15;
      rival.stats.Genjutsu = 12;
      rival.stats.Ninjutsu = 16;
      rival.jutsus[id] = 100;
      const result = resolveRound(battle, [move, { type: 'jutsu', id }]);
      expect(result.some(e => e.t === 'hit' && e.who === 0)).toBe(true);
      if (id === 'gokakyu') expect(result).toContainEqual({ t: 'kaiten-block', who: 0, amount: 10 });
      else {
        expect(result.some(e => e.t === 'kaiten-block')).toBe(false);
        expect(result).toContainEqual({ t: 'blur', who: 0 });
      }
    }
  });

  it('bloqueia o giro sem fôlego, sem chakra ou enquanto estiver preso pela sombra', () => {
    const { battle, player, move } = clanDuel(HYUGA_KAITEN, 1);
    const option = () => available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === move.id);
    player.stamina = 4;
    expect(option()?.why).toBe('Fôlego insuficiente');
    player.stamina = 15;
    player.chakra = 9;
    expect(option()?.why).toBe('Chakra insuficiente');
    player.chakra = 30;
    player.status.rootedUntil = 2;
    expect(option()?.why).toBe('Giro bloqueado pela sombra');
    resolveRound(battle, [move, { type: 'defend' }]);
    expect(player.chakra).toBe(30);
    expect(player.used[HYUGA_KAITEN]).toBeUndefined();
  });

  it('as Duas Palmas drenam chakra e interrompem a concentração até o fim da próxima rodada', () => {
    const { battle, rival, move } = clanDuel(HYUGA_PALMS, 0);
    const chakra = rival.chakra - 5;
    rival.chakra = chakra;
    const events = resolveRound(battle, [move, { type: 'focus' }]);
    expect(events).toContainEqual({ t: 'tenketsu', who: 1, drained: 4 });
    expect(events.some(event => event.t === 'focus' && event.who === 1)).toBe(false);
    expect(rival.chakra).toBe(chakra - 4);
    rival.jutsus.bunshin = 100;
    expect(available(battle, 1).find(item => item.action.type === 'focus')?.ok).toBe(false);
    expect(available(battle, 1).find(item => item.action.type === 'jutsu' && item.action.id === 'bunshin')?.ok).toBe(true);
    resolveRound(battle, [{ type: 'defend' }, { type: 'defend' }]);
    expect(available(battle, 1).find(item => item.action.type === 'focus')?.ok).toBe(true);
  });

  it('as Duas Palmas exigem contato e uma defesa evita o bloqueio dos tenketsus', () => {
    for (const distance of [0, 1] as const) {
      const { battle, rival, move } = clanDuel(HYUGA_PALMS, distance);
      const chakra = rival.chakra;
      expect(available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === HYUGA_PALMS)?.ok).toBe(distance === 0);
      expect(resolveRound(battle, [move, { type: 'defend' }]).some(event => event.t === 'tenketsu')).toBe(false);
      expect(rival.chakra).toBe(chakra);
    }
  });

  it('os tenketsus impedem a IA de anunciar concentração e preservam o restante do estilo do rival', () => {
    const { battle, rival } = clanDuel(HYUGA_PALMS, 0);
    rival.id = 'zabuza';
    battle.round = 1;
    expect(duelIntent(battle, 1)?.action.type).toBe('focus');
    rival.status.focusLockedUntil = 4;
    expect(duelIntent(battle, 1)).toBeUndefined();
    expect(chooseAction(battle, 1, new Rng(5)).type).not.toBe('focus');
    battle.round = 3;
    expect(duelIntent(battle, 1)?.action).toEqual({ type: 'taijutsu', heavy: true });
  });

  it('a Chama de Vigília consome chakra e dissipa uma cópia em média distância antes de atacar', () => {
    const { battle, player, rival, move } = clanDuel(UCHIHA_WATCHFIRE, 2);
    const chakra = player.chakra;
    rival.status.clones = 1;
    const defend = { type: 'defend' } as const;
    resolveRound(battle, [move, defend]);
    expect(rival.status.clones).toBe(1);
    expect(player.chakra).toBe(chakra);
    battle.distance = 1;
    battle.rng = 5;
    const events = resolveRound(battle, [move, defend]);
    expect(events).toContainEqual({ t: 'technique', who: 0, jutsu: UCHIHA_WATCHFIRE });
    expect(events).toContainEqual({ t: 'clone-pop', who: 1 });
    expect(rival.status.clones).toBe(0);
    expect(player.chakra).toBe(chakra - 9);
  });

  it('confirma a abertura do primeiro tomoe só quando o golpe acerta o rival', () => {
    const { battle, player, move } = clanDuel(SHARINGAN_READING, 1);
    resolveRound(battle, [move, { type: 'defend' }]);
    expect(player.readingLanded).toBe(true);
    const substituted = clanDuel(SHARINGAN_READING, 1);
    substituted.rival.status.substitution = true;
    resolveRound(substituted.battle, [substituted.move, { type: 'defend' }]);
    expect(substituted.player.readingLanded).toBe(false);
  });

  it('mantém a visão ativa por duas rodadas seguintes e registra ataques observados', () => {
    const { battle, player, move } = clanDuel(SHARINGAN_FOCUS, 1);
    const { chakra } = player;
    player.sharinganTier = 2;
    expect(resolveRound(battle, [move, { type: 'kunai' }])).toContainEqual({ t: 'technique', who: 0, jutsu: move.id });
    expect(player.chakra).toBe(chakra - 7);
    expect(player.status.sharingan?.tomoe).toBe(2);
    expect(player.sawAttack).toBe(true);
    expect(available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === move.id)?.why).toBe('Já está ativo');
    resolveRound(battle, [{ type: 'defend' }, { type: 'defend' }]);
    expect(player.status.sharingan).toBeDefined();
    resolveRound(battle, [{ type: 'defend' }, { type: 'defend' }]);
    expect(player.status.sharingan).toBeUndefined();
  });

  it('o terceiro tomoe registra selos públicos permitidos enquanto a visão está ativa', () => {
    const { battle, player, rival, move } = clanDuel(SHARINGAN_FOCUS, 1);
    player.sharinganTier = 3;
    rival.stats['Controle de chakra'] = 15;
    Object.assign(rival.jutsus, { gokakyu: 100, kawarimi: 100 });
    const events = resolveRound(battle, [move, { type: 'jutsu', id: 'gokakyu' }]);
    expect(events).toContainEqual({ t: 'observe-jutsu', who: 0, id: 'gokakyu' });
    expect(player.observedTechniques).toEqual(['gokakyu']);
    resolveRound(battle, [{ type: 'defend' }, { type: 'jutsu', id: 'kawarimi' }]);
    expect(rival.status.substitution).toBe(true);
    expect(player.observedTechniques).toEqual(['gokakyu']);
  });

  it('o terceiro tomoe resiste à interferência do genjutsu sem zerar o dano', () => {
    const { battle, player, rival, move } = clanDuel(SHARINGAN_FOCUS, 1);
    player.sharinganTier = 3;
    player.stats.Velocidade = 20;
    rival.stats.Velocidade = 15;
    rival.stats.Percepção = 12;
    rival.stats['Controle de chakra'] = 15;
    rival.jutsus[KURAMA_VEIL] = 100;
    const second = structuredClone(battle);
    second.fighters[0].sharinganTier = 2;
    const actions = [move, { type: 'jutsu', id: KURAMA_VEIL }] as const;
    expect(resolveRound(battle, [...actions])).toContainEqual({ t: 'resist-illusion', who: 0 });
    expect(player.hp).toBeLessThan(player.hpMax);
    expect(player.status.blurredUntil).toBeUndefined();
    expect(resolveRound(second, [...actions])).toContainEqual({ t: 'blur', who: 0 });
  });

  it('a sombra Nara prende o rival que tenta recuar e solta depois da rodada seguinte', () => {
    const { battle, player, rival, move } = clanDuel(NARA_SHADOW, 1);
    const chakra = player.chakra;
    expect(resolveRound(battle, [move, { type: 'retreat' }])).toContainEqual({ t: 'root', who: 1 });
    expect(battle.distance).toBe(1);
    expect(player.chakra).toBe(chakra - 7);
    expect(available(battle, 1).find(item => item.action.type === 'advance')?.ok).toBe(false);
    expect(rival.status.rootedUntil).toBe(2);
    const ai = chooseAction(battle, 1, new Rng(1));
    expect(['advance', 'retreat', 'taijutsu']).not.toContain(ai.type);
    resolveRound(battle, [{ type: 'defend' }, { type: 'defend' }]);
    expect(rival.status.rootedUntil).toBeUndefined();
  });

  it('a expansão Akimichi gasta os dois recursos e empurra um alvo sem guarda', () => {
    const { battle, player, move } = clanDuel(AKIMICHI_EXPANSION, 0);
    const { stamina, chakra } = player;
    expect(resolveRound(battle, [move, { type: 'focus' }])).toContainEqual({ t: 'move', who: 1, distance: 1 });
    expect(battle.distance).toBe(1);
    expect(player.stamina).toBe(stamina - 7);
    expect(player.chakra).toBe(chakra - 4);
    const guarded = clanDuel(AKIMICHI_EXPANSION, 0);
    resolveRound(guarded.battle, [guarded.move, { type: 'defend' }]);
    expect(guarded.battle.distance).toBe(0);
  });

  it('o Tanque Humano ganha potência quando sobram 8 RES e aproxima com um acerto limpo', () => {
    const withReserve = clanDuel(AKIMICHI_ROLL, 1);
    const withoutReserve = clanDuel(AKIMICHI_ROLL, 1);
    withReserve.player.stamina = 18;
    withoutReserve.player.stamina = 17;
    const chakra = withReserve.player.chakra;
    const focus = { type: 'focus' } as const;
    const strong = resolveRound(withReserve.battle, [withReserve.move, focus]);
    const weak = resolveRound(withoutReserve.battle, [withoutReserve.move, focus]);
    const strongHit = strong.find(e => e.t === 'hit');
    const weakHit = weak.find(e => e.t === 'hit');
    expect(strongHit?.who).toBe(1);
    expect(weakHit?.who).toBe(1);
    expect(strongHit?.amount).toBeGreaterThan(weakHit!.amount);
    expect(strong.some(e => e.t === 'text' && e.text.includes('fôlego restante'))).toBe(true);
    expect(weak.some(e => e.t === 'text' && e.text.includes('fôlego restante'))).toBe(false);
    expect(strong).toContainEqual({ t: 'move', who: 0, distance: 0, dash: true });
    expect(withReserve.player).toMatchObject({ chakra: chakra - 6, stamina: 9 });
    expect(withoutReserve.player).toMatchObject({ chakra: chakra - 6, stamina: 8 });
  });

  it('a guarda impede o avanço do Tanque Humano, que exige distância média, fôlego e movimento livre', () => {
    const { battle, player, move } = clanDuel(AKIMICHI_ROLL, 1);
    const option = () => available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === move.id);
    player.stamina = 9;
    expect(option()?.why).toBe('Fôlego insuficiente');
    player.stamina = 18;
    player.status.rootedUntil = 1;
    expect(option()?.why).toBe('Preso pela sombra');
    delete player.status.rootedUntil;
    for (const distance of [0, 2] as const) {
      battle.distance = distance;
      expect(option()?.why).toBe('Fora do alcance');
    }
    battle.distance = 1;
    const events = resolveRound(battle, [move, { type: 'defend' }]);
    expect(events.some(e => e.t === 'hit' && e.who === 1 && e.guarded)).toBe(true);
    expect(battle.distance).toBe(1);
  });

  it('o pulso Yamanaka interrompe técnicas de chakra e expõe o usuário até o fim da rodada seguinte', () => {
    const { battle, player, rival, move } = clanDuel(YAMANAKA_PULSE, 0);
    rival.jutsus.bunshin = 100;
    const chakra = rival.chakra;
    const events = resolveRound(battle, [move, { type: 'jutsu', id: 'bunshin' }]);
    expect(events).toContainEqual({ t: 'silence', who: 1 });
    expect(events).toContainEqual({ t: 'exposed', who: 0 });
    expect(rival.chakra).toBe(chakra);
    expect(rival.status.clones).toBe(0);
    const unexposed = structuredClone(battle);
    delete unexposed.fighters[0].status.exposedUntil;
    const actions = [{ type: 'defend' }, { type: 'taijutsu' }] as const;
    resolveRound(battle, [...actions]);
    resolveRound(unexposed, [...actions]);
    expect(player.hp).toBeLessThan(unexposed.fighters[0].hp);
    expect(player.status.exposedUntil).toBeUndefined();
    expect(rival.status.silencedUntil).toBeUndefined();
  });

  it('o selo Uzumaki desfaz truques visíveis sem revelar a substituição preparada', () => {
    const { battle, player, rival, move } = clanDuel(UZUMAKI_SEAL, 2);
    const option = () => available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === move.id);
    rival.status.substitution = true;
    expect(option()?.ok).toBe(false);
    rival.status.clones = 3;
    rival.status.disguised = true;
    expect(option()?.ok).toBe(true);
    const chakra = player.chakra;
    expect(resolveRound(battle, [move, { type: 'defend' }])).toContainEqual({ t: 'dispel', who: 1 });
    expect(player.chakra).toBe(chakra - 6);
    expect(rival.status).toMatchObject({ clones: 0, disguised: false, substitution: true });
    expect(option()?.ok).toBe(false);
  });
  it('a colônia Aburame consome enxame, transfere chakra e pode ser reagrupada mesmo com chakra cheio', () => {
    const { battle, player, rival, move } = clanDuel(ABURAME_SWARM, 1);
    player.insects = 1;
    const chakra = player.chakra;
    const rivalChakra = rival.chakra;
    resolveRound(battle, [move, { type: 'kunai' }]);
    expect(player.chakra).toBe(chakra - 1);
    expect(rival.chakra).toBe(rivalChakra - 5);
    expect(player.insects).toBe(0);
    expect(available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === move.id)?.why).toBe('Reagrupe o enxame');
    player.chakra = player.chakraMax;
    expect(available(battle, 0).find(item => item.action.type === 'focus')?.ok).toBe(true);
    expect(resolveRound(battle, [{ type: 'focus' }, { type: 'defend' }])).toContainEqual({ t: 'swarm-regroup', who: 0 });
    expect(player.insects).toBe(1);
  });

  it('a dupla Inuzuka fecha a distância e causa mais dano com vínculo maior', () => {
    const { battle, player, rival, move } = clanDuel(INUZUKA_DASH, 1);
    const option = () => available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === move.id);
    expect(option()?.why).toBe('Companheiro indisponível');
    player.companion = { name: 'Sumi', bond: 20 };
    const practiced = structuredClone(battle);
    practiced.fighters[0].companion!.bond = 100;
    expect(resolveRound(battle, [move, { type: 'kunai' }])).toContainEqual({ t: 'move', who: 0, distance: 0, dash: true });
    resolveRound(practiced, [move, { type: 'kunai' }]);
    expect(practiced.fighters[1].hp).toBeLessThan(rival.hp);
    expect(battle.distance).toBe(0);
    expect(option()?.why).toBe('Fora do alcance');
  });

  it('o Segundo Fôlego Senju recupera RES uma vez e só quando necessário', () => {
    const { battle, player, move } = clanDuel(SENJU_BREATH, 2);
    const option = () => available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === move.id);
    expect(option()?.why).toBe('Fôlego cheio');
    player.stamina = 8;
    expect(resolveRound(battle, [move, { type: 'defend' }])).toContainEqual({ t: 'stamina-recovery', who: 0, amount: 12 });
    expect(player.stamina).toBe(21);
    expect(option()?.why).toBe('Já usada neste duelo');
  });

  it('a brasa Sarutobi reduz a reserva física do rival', () => {
    const { battle, rival, move } = clanDuel(SARUTOBI_EMBERS, 1);
    const stamina = rival.stamina;
    expect(resolveRound(battle, [move, { type: 'focus' }])).toContainEqual({ t: 'text', text: 'Sasuke perdeu 6 RES com a brasa.' });
    expect(rival.stamina).toBe(stamina - 3);
  });

  it('a espora Kaguya cobra PV e fôlego sem permitir que o custo derrube o usuário', () => {
    const { battle, player, move } = clanDuel(KAGUYA_SPUR, 0);
    const option = () => available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === move.id);
    player.hp = 4;
    expect(option()?.why).toBe('PV insuficientes');
    resolveRound(battle, [move, { type: 'defend' }]);
    expect(player.hp).toBe(4);
    player.hp = 5;
    const before = player.stamina;
    resolveRound(battle, [move, { type: 'focus' }]);
    expect(player.hp).toBe(1);
    expect(player.stamina).toBe(before - 4);
  });

  it('a hidratação Hōzuki fica ativa após um ninjutsu e amortece só o primeiro golpe físico', () => {
    const { battle, player, rival, move } = clanDuel(HOZUKI_WATER, 1);
    rival.jutsus.gokakyu = 100;
    rival.stats['Controle de chakra'] = 15;
    const cast = resolveRound(battle, [move, { type: 'jutsu', id: 'gokakyu' }]);
    expect(cast).not.toContainEqual({ t: 'liquid-impact', who: 0 });
    expect(player.status.liquefiedUntil).toBe(2);
    rival.stats.Velocidade = 15;
    rival.stats.Percepção = 15;
    battle.rng = 5;
    const dry = structuredClone(battle);
    delete dry.fighters[0].status.liquefiedUntil;
    const actions = [{ type: 'defend' }, { type: 'kunai' }] as const;
    resolveRound(dry, [...actions]);
    expect(resolveRound(battle, [...actions])).toContainEqual({ t: 'liquid-impact', who: 0 });
    expect(player.hp).toBeGreaterThan(dry.fighters[0].hp);
    expect(player.status.liquefiedUntil).toBeUndefined();
  });

  it('o véu Kurama deixa a próxima tentativa de acerto sob efeito de genjutsu', () => {
    const { battle, rival, move } = clanDuel(KURAMA_VEIL, 1);
    expect(resolveRound(battle, [move, { type: 'focus' }])).toContainEqual({ t: 'blur', who: 1 });
    expect(rival.status.blurredUntil).toBe(2);
    resolveRound(battle, [{ type: 'defend' }, { type: 'kunai' }]);
    expect(rival.status.blurredUntil).toBeUndefined();
  });

  it('o olhar Chinoike só abre quando o rival chega ao limite de PV', () => {
    const { battle, rival, move } = clanDuel(CHINOIKE_GAZE, 1);
    const option = () => available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === move.id);
    rival.hp = Math.floor(rival.hpMax * 0.55) + 1;
    expect(option()?.why).toBe('O rival ainda tem PV demais');
    rival.hp -= 1;
    expect(option()?.ok).toBe(true);
    expect(resolveRound(battle, [move, { type: 'focus' }])).toContainEqual({ t: 'disrupt', who: 1 });
  });

  it('a shuriken Fūma requer munição e só retorna depois de acertar um alvo aberto', () => {
    const { battle, player, move } = clanDuel(FUMA_RETURN, 2);
    player.items.shuriken = 0;
    const option = () => available(battle, 0).find(item => item.action.type === 'jutsu' && item.action.id === move.id);
    expect(option()?.why).toBe('Sem shuriken');
    player.items.shuriken = 1;
    const guarded = structuredClone(battle);
    expect(resolveRound(battle, [move, { type: 'focus' }])).toContainEqual({ t: 'text', text: 'A shuriken voltou para Jogador.' });
    expect(player.items.shuriken).toBe(1);
    resolveRound(guarded, [move, { type: 'defend' }]);
    expect(guarded.fighters[0].items.shuriken).toBe(0);
  });
  it('faz a barreira Yuki absorver um golpe uma vez, sem renovar a barreira ativa', () => {
    const battle = duel(5);
    const [me, rival] = battle.fighters;
    rival.stats.Velocidade = 12;
    rival.stats.Taijutsu = 10;
    me.jutsus[HYOTON_GUARD] = 60;
    const move = { type: 'jutsu', id: HYOTON_GUARD } as const;
    const defend = { type: 'defend' } as const;
    const strike = { type: 'taijutsu' } as const;
    const { chakra, hp } = me;
    expect(resolveRound(battle, [move, defend])).toContainEqual({ t: 'technique', who: 0, jutsu: HYOTON_GUARD });
    expect(me.chakra).toBe(chakra - 8);
    expect(me.status.iceGuard?.capacity).toBe(13);
    expect(available(battle, 0).find(option => option.action.type === 'jutsu' && option.action.id === HYOTON_GUARD))
      .toMatchObject({ ok: false, why: 'Já está ativo' });

    const expiring = structuredClone(battle);
    resolveRound(expiring, [defend, defend]);
    expect(expiring.fighters[0].status.iceGuard).toBeUndefined();

    const exposed = structuredClone(battle);
    delete exposed.fighters[0].status.iceGuard;
    resolveRound(exposed, [defend, strike]);
    expect(resolveRound(battle, [defend, strike])).toContainEqual({
      t: 'ice-block', who: 0, amount: Math.min(13, hp - exposed.fighters[0].hp),
    });
    expect(me.hp).toBe(Math.min(hp, exposed.fighters[0].hp + 13));
    expect(me.status.iceGuard).toBeUndefined();
  });

  it('cobra fôlego pela técnica de Guy, respeita alcance e preserva 80% do dano sob guarda', () => {
    const battle = duel(5);
    const [me, rival] = battle.fighters;
    me.jutsus[GUARD_BREAK] = 40;
    me.stats.Taijutsu = 5;
    me.stats.Velocidade = 12;
    me.stats.Percepção = 8;
    me.chakra = 0;
    const move = { type: 'jutsu', id: GUARD_BREAK } as const;
    const option = () => available(battle, 0).find(({ action }) => action.type === 'jutsu' && action.id === GUARD_BREAK);
    battle.distance = 1;
    expect(option()).toMatchObject({ ok: false, why: 'Fora do alcance' });
    battle.distance = 0;
    me.stamina = 6;
    expect(option()).toMatchObject({ ok: false, why: 'Fôlego insuficiente' });
    expect(resolveRound(battle, [move, { type: 'defend' }]).some(event => event.t === 'technique')).toBe(false);
    expect(me.stamina).toBe(7);
    expect(option()?.ok).toBe(true);
    const events = resolveRound(battle, [move, { type: 'defend' }]);
    expect(events).toContainEqual({ t: 'technique', who: 0, jutsu: GUARD_BREAK });
    expect(events).not.toContainEqual({ t: 'seals', who: 0 });
    expect(rival.hpMax - rival.hp).toBe(Math.round((9 + 5 + 2) * 0.8));
    expect(me.stamina).toBe(1);
    expect(me.chakra).toBe(0);
  });

  it('cura o próprio usuário em qualquer zona, conserva a iniciativa e cobra chakra uma vez por duelo', () => {
    const battle = duel();
    const [me, opponent] = battle.fighters;
    const technique = { type: 'jutsu', id: MEDICAL_PALM } as const;
    const option = () => available(battle, 0).find(({ action }) => action.type === 'jutsu' && action.id === MEDICAL_PALM);
    const chakra = me.chakra;
    me.jutsus[MEDICAL_PALM] = 35;
    expect(option()).toMatchObject({ ok: false, why: 'PV cheios' });
    me.hp = me.hpMax - 5;
    me.chakra = 8;
    expect(option()).toMatchObject({ ok: false, why: 'Chakra insuficiente' });
    expect(resolveRound(battle, [technique, { type: 'defend' }]).some(event => event.t === 'recover')).toBe(false);
    me.chakra = chakra;
    battle.distance = 2;
    expect(option()?.ok).toBe(true);
    const events = resolveRound(battle, [technique, { type: 'defend' }]);
    expect(events).toContainEqual({ t: 'recover', who: 0, amount: 5 });
    expect(me.hp).toBe(me.hpMax);
    expect(me.chakra).toBe(chakra - 9);
    expect(opponent.hp).toBe(opponent.hpMax);
    expect(battle.distance).toBe(2);
    me.hp -= 4;
    expect(option()).toMatchObject({ ok: false, why: 'Já usada neste duelo' });
    expect(resolveRound(battle, [technique, { type: 'defend' }]).some(event => event.t === 'recover')).toBe(false);
    expect(me.chakra).toBe(chakra - 9);
  });

  function storyDuel(id: 'haku' | 'zabuza' | 'floresta' | 'gaara' | 'invasao' | 'akatsuki' | keyof typeof ENCOUNTER_JUTSUS, seed: number) {
    const stats = { ...baseStats(3), Velocidade: 4, 'Controle de chakra': 4, ...(id === 'gaara' ? { Chakra: 2, Taijutsu: 6 } : {}) };
    if (id === 'akatsuki') Object.assign(stats, { Vitalidade: 4, Taijutsu: 5 });
    if (Object.hasOwn(ENCOUNTER_JUTSUS, id)) Object.assign(stats, { Vitalidade: 5, Taijutsu: 5 });
    const player = makeFighter({
      id: 'player', name: 'Genin', role: 'player', stats, items: { kunai: 4, shuriken: 6 },
      jutsus: { bunshin: 55, kawarimi: 50 },
    }, 0);
    const opponent = STORY_OPPONENTS[id];
    return startBattle(player, makeFighter({
      id, name: opponent.name, role: 'player', stats: { ...baseStats(3), ...opponent.stats }, jutsus: opponent.techniques ?? {},
    }, 1), seed, 1);
  }

  it('avisa Katon, arremesso e abertura no Vale e mantém a IA comum nos treinos contra Sasuke', () => {
    const spar = duel();
    expect(duelIntent(spar, 1)).toBeUndefined();
    let won = 0;
    for (let seed = 1; seed <= 80; seed++) {
      const player = makeFighter({
        id: 'p', name: 'Genin', role: 'player', stats: { ...baseStats(4), Taijutsu: 6, 'Controle de chakra': 5 },
        jutsus: { kawarimi: 70 },
      }, 0);
      const sasuke = CHARACTERS.sasuke;
      const final = makeFighter({
        id: 'sasuke-vale', name: 'Sasuke', role: 'sasuke', stats: sasuke.stats,
        personality: sasuke.personality, jutsus: { ...sasuke.jutsus, gokakyu: 70 },
      }, 1);
      const battle = startBattle(player, final, seed, 1), rng = new Rng(seed ^ 531);
      while (!battle.over) {
        const intent = duelIntent(battle, 1), enemy = chooseAction(battle, 1, rng);
        if (intent) expect(enemy).toEqual(intent.action);
        if (battle.round === 0) expect(enemy).toEqual({ type: 'jutsu', id: 'gokakyu' });
        if (battle.round === 1) expect(enemy).toEqual({ type: 'shuriken' });
        if (battle.round === 2) expect(enemy).toEqual({ type: 'focus' });
        let action: Action = { type: 'taijutsu' };
        const prepareSub = !player.status.substitution && player.chakra >= 5;
        if (enemy.type === 'retreat' && prepareSub) action = { type: 'jutsu', id: 'kawarimi' };
        else if (player.stamina < 4 || (!player.status.substitution && (enemy.type === 'jutsu' && enemy.id === 'gokakyu' || enemy.type === 'shuriken' || enemy.type === 'taijutsu' && enemy.heavy))) action = { type: 'defend' };
        resolveRound(battle, [action, enemy]);
      }
      if (battle.over.winner === 0) won++;
    }
    expect(won).toBeGreaterThanOrEqual(50);
  });

  it.each(['haku', 'zabuza'] as const)('antecipa as ações especiais e permite vencer %s com recursos de Genin', id => {
    let wins = 0;
    let unguardedWins = 0;
    for (let seed = 1; seed <= 80; seed++) {
      const battle = storyDuel(id, seed);
      const rng = new Rng(seed ^ 531);
      while (!battle.over) {
        const intent = duelIntent(battle, 1);
        const theirs = chooseAction(battle, 1, rng);
        if (intent) expect(theirs).toEqual(intent.action);
        const me = battle.fighters[0];
        let action: Action = { type: 'taijutsu' };
        if (intent?.action.type === 'taijutsu' || intent?.action.type === 'jutsu' || me.stamina < 4) action = { type: 'defend' };
        else if (battle.distance === 2 && me.items.shuriken > 0) action = { type: 'shuriken' };
        resolveRound(battle, [action, theirs]);
      }
      if (battle.over.winner === 0) wins++;
      if (id === 'zabuza') {
        const unguarded = storyDuel(id, seed);
        const opponentRng = new Rng(seed ^ 531);
        while (!unguarded.over) resolveRound(unguarded, [{ type: 'taijutsu' }, chooseAction(unguarded, 1, opponentRng)]);
        if (unguarded.over.winner === 0) unguardedWins++;
      }
    }
    expect(wins).toBeGreaterThanOrEqual(55);
    if (id === 'zabuza') expect(wins - unguardedWins).toBeGreaterThanOrEqual(15);
  });

  it('deixa o Genin explorar as aberturas do batedor e dissipar cópias com arremessos', () => {
    let wins = 0;
    for (let seed = 1; seed <= 80; seed++) {
      const battle = storyDuel('floresta', seed);
      const rng = new Rng(seed ^ 531);
      expect(duelIntent(battle, 1)?.action).toEqual({ type: 'jutsu', id: 'bunshin' });
      while (!battle.over) {
        const me = battle.fighters[0], enemy = battle.fighters[1];
        const action: Action = me.stamina < 4 ? { type: 'defend' }
          : (enemy.status.clones || battle.distance === 2) && me.items.shuriken ? { type: 'shuriken' }
          : { type: 'taijutsu' };
        resolveRound(battle, [action, chooseAction(battle, 1, rng)]);
      }
      if (battle.over.winner === 0) wins++;
    }
    expect(wins).toBeGreaterThanOrEqual(55);
  });

  it('anuncia a guarda, a investida e a abertura de Gaara e deixa um Genin aproveitar o ritmo', () => {
    let tacticalWins = 0, attackWins = 0;
    for (let seed = 1; seed <= 80; seed++) {
      const battle = storyDuel('gaara', seed);
      const rng = new Rng(seed ^ 0x9e3779b9);
      expect(duelIntent(battle, 1)?.action.type).toBe('defend');
      while (!battle.over) {
        const intent = duelIntent(battle, 1), opponent = chooseAction(battle, 1, rng);
        if (intent) expect(opponent).toEqual(intent.action);
        if (battle.round === 1) expect(intent?.action).toEqual({ type: 'jutsu', id: SAND_SURGE });
        if (battle.round === 2) expect(intent?.action.type).toBe('focus');
        const me = battle.fighters[0];
        const mine: Action = intent?.action.type === 'defend' && !me.status.substitution && me.chakra >= 5
          ? { type: 'jutsu', id: 'kawarimi' }
          : (intent?.action.type === 'defend' || me.stamina < 4 || (intent?.action.type === 'jutsu' && !me.status.substitution))
            ? { type: 'defend' } : { type: 'taijutsu' };
        resolveRound(battle, [mine, opponent]);
      }
      if (battle.over.winner === 0) tacticalWins++;
      const attacking = storyDuel('gaara', seed), attackRng = new Rng(seed ^ 0x9e3779b9);
      while (!attacking.over) resolveRound(attacking, [{ type: 'taijutsu' }, chooseAction(attacking, 1, attackRng)]);
      if (attacking.over.winner === 0) attackWins++;
    }
    expect(tacticalWins).toBeGreaterThanOrEqual(55);
    expect(tacticalWins).toBeGreaterThan(attackWins);
  });

  it('Gaara pode lançar areia de longe e sua guarda reduz o dano', () => {
    let cast = false, guardedHit = false;
    for (let seed = 1; seed <= 40; seed++) {
      const battle = storyDuel('gaara', seed);
      const guard = resolveRound(battle, [{ type: 'taijutsu' }, { type: 'defend' }]);
      guardedHit ||= guard.some(e => e.t === 'hit' && e.who === 1 && e.guarded);
      battle.distance = 2;
      const sand = duelIntent(battle, 1)?.action;
      expect(sand).toEqual({ type: 'jutsu', id: SAND_SURGE });
      const events = resolveRound(battle, [{ type: 'defend' }, sand!]);
      cast ||= events.some(e => e.t === 'technique' && e.jutsu === SAND_SURGE);
    }
    expect(guardedHit && cast).toBe(true);
  });

  it('Kisame anuncia o Suikōdan com espaço e chakra para lançar', () => {
    const battle = storyDuel('akatsuki', 8);
    battle.round = 4;
    battle.distance = 2;
    expect(duelIntent(battle, 1)?.action).toEqual({ type: 'jutsu', id: WATER_SHARK });
    battle.distance = 0;
    expect(duelIntent(battle, 1)).toBeUndefined();
  });

  it('avisa os arremessos do invasor e permite avançar com atributos de Genin', () => {
    let wins = 0;
    for (let seed = 1; seed <= 80; seed++) {
      const battle = storyDuel('invasao', seed), rng = new Rng(seed ^ 531);
      expect(duelIntent(battle, 1)?.action.type).toBe('shuriken');
      while (!battle.over) {
        const intent = duelIntent(battle, 1);
        const opponent = chooseAction(battle, 1, rng);
        if (intent) expect(opponent).toEqual(intent.action);
        const player = battle.fighters[0];
        const mine: Action = player.stamina < 4 || (intent?.action.type === 'shuriken' && battle.distance === 2)
          ? { type: 'defend' } : { type: 'taijutsu' };
        resolveRound(battle, [mine, opponent]);
      }
      if (battle.over.winner === 0) wins++;
    }
    expect(wins).toBeGreaterThanOrEqual(55);
  });
  it('cumpre os avisos de Kisame e permite usar a abertura depois da lâmina pesada', () => {
    let wins = 0;
    for (let seed = 1; seed <= 80; seed++) {
      const battle = storyDuel('akatsuki', seed), rng = new Rng(seed ^ 531);
      while (!battle.over) {
        const intent = duelIntent(battle, 1), enemy = chooseAction(battle, 1, rng);
        if (intent) expect(enemy).toEqual(intent.action);
        if (battle.round === 0) expect(enemy).toEqual({ type: 'jutsu', id: 'bunshin' });
        if (battle.round === 1) expect(enemy).toEqual({ type: 'taijutsu', heavy: true });
        if (battle.round === 2) expect(enemy).toEqual({ type: 'focus' });
        const player = battle.fighters[0];
        let move: Action = { type: 'taijutsu' };
        if (enemy.type === 'jutsu' && !player.status.substitution && player.chakra >= 5) move = { type: 'jutsu', id: 'kawarimi' };
        else if (((enemy.type === 'taijutsu' && enemy.heavy || enemy.type === 'jutsu' && enemy.id === WATER_SHARK)
          && !player.status.substitution) || player.stamina < 4) move = { type: 'defend' };
        else if (battle.fighters[1].status.clones && player.items.shuriken > 0) move = { type: 'shuriken' };
        resolveRound(battle, [move, enemy]);
      }
      if (battle.over.winner === 0) wins++;
    }
    expect(wins).toBeGreaterThanOrEqual(55);
  });
  const encounterIds = Object.keys(ENCOUNTER_JUTSUS) as (keyof typeof ENCOUNTER_JUTSUS)[];
  it.each(encounterIds)('%s usa sua técnica própria e deixa um Genin reagir aos avisos', id => {
    let wins = 0, usedTechnique = false;
    const technique = ENCOUNTER_JUTSUS[id];
    for (let seed = 1; seed <= 40; seed++) {
      const battle = storyDuel(id, seed), rng = new Rng(seed ^ 531);
      while (!battle.over) {
        const intent = duelIntent(battle, 1), enemy = chooseAction(battle, 1, rng);
        if (intent) expect(enemy).toEqual(intent.action);
        if (battle.round === 0) expect(enemy).toEqual(id === 'jirobo' ? { type: 'defend' } : { type: 'jutsu', id: technique.id });
        const player = battle.fighters[0];
        const move: Action = intent?.action.type === 'jutsu' && !player.status.substitution || player.stamina < 4
          ? { type: 'defend' } : { type: 'taijutsu' };
        const events = resolveRound(battle, [move, enemy]);
        usedTechnique ||= events.some(e => e.t === 'technique' && e.jutsu === technique.id);
      }
      if (battle.over.winner === 0) wins++;
    }
    expect(usedTechnique).toBe(true);
    expect(wins).toBeGreaterThanOrEqual(27);
  });

  it('faz Kiba pressionar e Shino manter alcance mesmo com atributos iguais', () => {
    const habits = (id: string) => Array.from({ length: 16 }, (_, i) => {
      const battle = duel(1);
      const fighter = battle.fighters[1];
      fighter.id = id;
      fighter.personality = undefined;
      fighter.stats = baseStats(3);
      battle.distance = 2;
      return chooseAction(battle, 1, new Rng(i + 1)).type;
    });
    expect(habits('kiba').filter((action) => action === 'taijutsu' || action === 'advance').length).toBeGreaterThan(8);
    expect(habits('shino').filter((action) => action === 'shuriken').length).toBeGreaterThan(8);
  });

  it('ativa a guarda antes de um atacante mais rápido e encerra a proteção na mesma rodada', () => {
    const battle = duel(7);
    battle.fighters[0].stats.Velocidade = 20;
    battle.fighters[1].stats.Velocidade = 1;
    const defended = resolveRound(battle, [{ type: 'taijutsu' }, { type: 'defend' }]);
    expect(defended.find((event) => event.t === 'act')).toMatchObject({ who: 1, label: 'Defender' });
    expect(defended.find((event) => event.t === 'hit')).toMatchObject({ who: 1, guarded: true });
    expect(battle.fighters[1].status.defending).toBe(false);
    const exposed = resolveRound(battle, [{ type: 'taijutsu' }, { type: 'focus' }]);
    expect(exposed.find((event) => event.t === 'hit')).toMatchObject({ who: 1, guarded: false });
  });

  it.each([['advance', 0], ['retreat', 2]] as const)('mantém a distância válida quando os dois escolhem %s', (type, zone) => {
    const battle = duel();
    battle.distance = 1;
    battle.fighters[0].stats.Velocidade = 20;
    const stamina = battle.fighters[1].stamina;
    const events = resolveRound(battle, [{ type }, { type }]);
    expect(battle.distance).toBe(zone);
    expect(events.filter((event) => event.t === 'move')).toMatchObject([{ who: 0, distance: zone }]);
    expect(battle.fighters[1].stamina).toBe(stamina);
  });

  it('usa taijutsu de longe para aproximar e permite golpear da distância média', () => {
    const battle = duel(7);
    battle.distance = 2;
    const stamina = battle.fighters[0].stamina;
    const move = resolveRound(battle, [{ type: 'taijutsu' }, { type: 'defend' }]);
    expect(battle.distance).toBe(1);
    expect(battle.fighters[0].stamina).toBe(stamina - 1);
    expect(move.some((event) => event.t === 'strike')).toBe(false);
    const strike = resolveRound(battle, [{ type: 'taijutsu' }, { type: 'defend' }]);
    expect(battle.distance).toBe(0);
    expect(strike.some((event) => event.t === 'strike')).toBe(true);
  });
  it('Katon tem alcance, gasta chakra no disparo e emite evento visual', () => {
    const battle = duel(5);
    const fighter = battle.fighters[0];
    fighter.jutsus.gokakyu = 100;
    const option = () => available(battle, 0).find(({ action }) => action.type === 'jutsu' && action.id === 'gokakyu');
    expect(option()?.ok).toBe(false);
    expect(option()?.why).toBe('Fora do alcance');
    const chakra = fighter.chakra;
    resolveRound(battle, [{ type: 'jutsu', id: 'gokakyu' }, { type: 'defend' }]);
    expect(fighter.chakra).toBe(chakra);
    expect(fighter.used.gokakyu).toBeUndefined();
    battle.distance = 1;
    expect(option()?.ok).toBe(true);
    let cast = false;
    for (let seed = 1; seed <= 20; seed++) {
      const attempt = duel(seed);
      attempt.distance = 1;
      const player = attempt.fighters[0];
      player.jutsus.gokakyu = 100;
      const before = player.chakra;
      const events = resolveRound(attempt, [{ type: 'jutsu', id: 'gokakyu' }, { type: 'defend' }]);
      if (!events.some((event) => event.t === 'technique')) continue;
      expect(player.chakra).toBeLessThan(before);
      cast = true;
      break;
    }
    expect(cast).toBe(true);
  });
  it('Hyōton causa geada num acerto aberto e a iniciativa consome o efeito em uma rodada', () => {
    let found = false;
    for (let seed = 1; seed <= 35 && !found; seed++) {
      const b = duel(seed);
      b.fighters[0].jutsus[HYOTON] = 100;
      b.fighters[0].stats['Controle de chakra'] = 15;
      const action = { type: 'jutsu', id: HYOTON } as const;
      expect(available(b, 0).find(({ action }) => action.type === 'jutsu' && action.id === HYOTON)?.ok).toBe(false);
      b.distance = 1;
      const events = resolveRound(b, [action, { type: 'focus' }]);
      if (!events.some((event) => event.t === 'chill')) continue;
      expect(events).toContainEqual({ t: 'technique', who: 0, jutsu: HYOTON });
      expect(events).toContainEqual({ t: 'chill', who: 1 });
      expect(b.fighters[1].status.chilled).toBe(true);
      b.fighters[0].stats.Velocidade = 4;
      b.fighters[1].stats.Velocidade = 5;
      const closeRoll = Array.from({ length: 50 }, (_, i) => i + 1).find((seed) => {
        const rng = new Rng(seed);
        return Math.abs(rng.next() - rng.next()) < 0.25;
      });
      expect(closeRoll).toBeDefined();
      if (closeRoll === undefined) break;
      b.rng = closeRoll;
      const thawed = structuredClone(b);
      thawed.fighters[1].status.chilled = false;
      const focus = { type: 'focus' } as const;
      expect(resolveRound(thawed, [focus, focus])[0]).toMatchObject({ t: 'act', who: 1 });
      expect(resolveRound(b, [focus, focus])[0]).toMatchObject({ t: 'act', who: 0 });
      expect(b.fighters[1].status.chilled).toBe(false);
      found = true;
    }
    expect(found).toBe(true);
  });

  it('a guarda evita a geada, inclusive quando Estilhaços de Gelo acerta', () => {
    let blocked = false;
    for (let seed = 1; seed <= 20 && !blocked; seed++) {
      const b = duel(seed);
      b.distance = 1;
      b.fighters[0].jutsus[HYOTON] = 100;
      const events = resolveRound(b, [{ type: 'jutsu', id: HYOTON }, { type: 'defend' }]);
      if (!events.some((event) => event.t === 'hit' && event.guarded)) continue;
      expect(events.some((event) => event.t === 'chill')).toBe(false);
      expect(b.fighters[1].status.chilled).toBe(false);
      blocked = true;
    }
    expect(blocked).toBe(true);
  });

  it('substituição anula o golpe e deixa o defensor atrás do atacante', () => {
    const b = duel(7);
    b.fighters[0].status.substitution = true;
    b.fighters[0].stats.Velocidade = 1;
    const hp = b.fighters[0].hp;
    let ev = resolveRound(b, [{ type: 'defend' }, { type: 'taijutsu' }]);
    // Pode errar; repete até o golpe conectar.
    for (let i = 0; i < 20 && !ev.some((e) => e.t === 'substitute'); i++) {
      b.fighters[0].status.substitution = true;
      ev = resolveRound(b, [{ type: 'defend' }, { type: 'taijutsu' }]);
    }
    expect(ev.some((e) => e.t === 'substitute')).toBe(true);
    expect(b.fighters[0].status.behind).toBe(true);
    expect(b.fighters[1].knowledge).toContain('kawarimi');
    expect(b.fighters[0].hp).toBeLessThanOrEqual(hp);
  });

  it('clones ilusórios absorvem golpes e somem sem causar dano', () => {
    let popped = 0;
    for (let seed = 1; seed < 40; seed++) {
      const b = duel(seed);
      b.fighters[0].status.clones = 3;
      b.fighters[1].stats.Percepção = 1;
      const ev = resolveRound(b, [{ type: 'defend' }, { type: 'taijutsu' }]);
      if (ev.some((e) => e.t === 'clone-pop')) {
        popped++;
        expect(b.fighters[0].status.clones).toBe(2);
        expect(ev.some((e) => e.t === 'hit' && e.who === 0)).toBe(false);
      }
    }
    expect(popped).toBeGreaterThan(15);
  });

  it('técnica falha sem domínio e gasta chakra', () => {
    let fails = 0;
    for (let seed = 1; seed < 30; seed++) {
      const b = duel(seed);
      b.fighters[0].jutsus.bunshin = 0;
      b.fighters[0].stats['Controle de chakra'] = 1;
      const ch = b.fighters[0].chakra;
      const ev = resolveRound(b, [{ type: 'jutsu', id: 'bunshin' }, { type: 'defend' }]);
      expect(b.fighters[0].chakra).toBe(ch - 4);
      if (ev.some((e) => e.t === 'fail')) fails++;
    }
    expect(fails).toBeGreaterThan(10);
  });

  it('a luta termina por nocaute ou tempo e é determinística pela semente', () => {
    const run = () => {
      const b = duel(99);
      const rng = new Rng(5);
      while (!b.over) resolveRound(b, [chooseAction(b, 0, rng), chooseAction(b, 1, rng)]);
      return [b.over.winner, b.round, b.fighters[0].hp, b.fighters[1].hp].join(':');
    };
    expect(run()).toBe(run());
  });

  it('render-se encerra a luta', () => {
    const b = duel();
    resolveRound(b, [{ type: 'yield' }, { type: 'defend' }]);
    expect(b.over).toEqual({ winner: 1, reason: 'yield' });
  });

  it('a IA não lê a substituição oculta do jogador', () => {
    // Mesmo estado público, com e sem substituição preparada: a escolha tem de ser idêntica.
    for (let seed = 1; seed < 30; seed++) {
      const a = duel(seed), b = duel(seed);
      b.fighters[0].status.substitution = true;
      expect(chooseAction(a, 1, new Rng(seed))).toEqual(chooseAction(b, 1, new Rng(seed)));
    }
  });

  it('sem kunai a ação fica indisponível', () => {
    const b = duel();
    b.fighters[0].items.kunai = 0;
    expect(available(b, 0).find((o) => o.action.type === 'kunai')?.ok).toBe(false);
  });
});
