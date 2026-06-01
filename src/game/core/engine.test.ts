import { applyAction, createInitialGameState } from '@/game/core/engine';

const forceCardToHand = (state = createInitialGameState(), definitionId: string) => {
  const draft = structuredClone(state);
  const player = draft.players.player;
  const index = player.deck.findIndex((card) => card.definitionId === definitionId);
  const [card] = player.deck.splice(index, 1);
  player.hand.push(card);
  return draft;
};

describe('game engine', () => {
  it('creates opening hands and initial player turn', () => {
    const state = createInitialGameState();

    expect(state.players.player.hand).toHaveLength(3);
    expect(state.players.ai.hand).toHaveLength(3);
    expect(state.turn.currentPlayer).toBe('player');
    expect(state.players.player.currentResource).toBe(1);
  });

  it('plays a unit and spends mana', () => {
    let state = createInitialGameState();
    state = forceCardToHand(state, 'ember-scout');
    const card = state.players.player.hand.find((item) => item.definitionId === 'ember-scout');
    state.players.player.currentResource = 5;

    const next = applyAction(state, {
      type: 'PLAY_CARD',
      playerId: 'player',
      cardInstanceId: card!.instanceId,
    });

    expect(next.players.player.board.some((unit) => unit.definitionId === 'ember-scout')).toBe(true);
    expect(next.players.player.currentResource).toBe(4);
  });

  it('forces attacks to respect guard units', () => {
    const state = createInitialGameState();
    state.players.player.board = [
      {
        instanceId: 'player-attacker',
        definitionId: 'storm-adept',
        ownerId: 'player',
        name: '风暴学徒',
        type: 'unit',
        cost: 3,
        attack: 3,
        health: 2,
        maxHealth: 2,
        keywords: ['charge'],
        text: 'test',
        art: '',
        effects: [],
        canAttack: true,
        summoningSickness: false,
      },
    ];
    state.players.ai.board = [
      {
        instanceId: 'ai-guard',
        definitionId: 'bronze-guardian',
        ownerId: 'ai',
        name: '铜誓守卫',
        type: 'unit',
        cost: 2,
        attack: 2,
        health: 3,
        maxHealth: 3,
        keywords: ['guard'],
        text: 'test',
        art: '',
        effects: [],
        canAttack: true,
        summoningSickness: false,
      },
    ];

    const blocked = applyAction(state, {
      type: 'ATTACK',
      playerId: 'player',
      attackerId: 'player-attacker',
      target: { type: 'hero', playerId: 'ai' },
    });

    expect(blocked).toBe(state);
  });
});
