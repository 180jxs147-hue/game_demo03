import { applyAction, isCardPlayable } from '@/game/core/engine';
import type { AttackTarget, CardInstance, GameAction, GameState } from '@/game/core/types';

const scoreCard = (card: CardInstance) => {
  let score = card.cost * 3 + card.attack * 2 + card.health;

  if (card.keywords.includes('charge')) {
    score += 4;
  }

  if (card.keywords.includes('guard')) {
    score += 3;
  }

  if (card.effects.some((effect) => effect.effectType === 'damageAllEnemyUnits')) {
    score += 6;
  }

  if (card.effects.some((effect) => effect.effectType === 'damageHero')) {
    score += 4;
  }

  return score;
};

const chooseAttackTarget = (state: GameState, attacker: CardInstance): AttackTarget => {
  const opponent = state.players.player;
  const guards = opponent.board.filter((unit) => unit.keywords.includes('guard'));
  const defenders = guards.length > 0 ? guards : opponent.board;

  if (guards.length === 0 && attacker.attack >= opponent.heroHealth) {
    return { type: 'hero', playerId: 'player' };
  }

  if (defenders.length === 0) {
    return { type: 'hero', playerId: 'player' };
  }

  const killable = defenders
    .filter((unit) => unit.health <= attacker.attack)
    .sort((left, right) => right.attack - left.attack || left.health - right.health);

  if (killable.length > 0) {
    return { type: 'unit', playerId: 'player', unitId: killable[0].instanceId };
  }

  const bestTrade = defenders
    .slice()
    .sort((left, right) => right.attack - left.attack || left.health - right.health)[0];

  if (!bestTrade || (guards.length === 0 && attacker.health > bestTrade.attack + 1)) {
    return { type: 'hero', playerId: 'player' };
  }

  return { type: 'unit', playerId: 'player', unitId: bestTrade.instanceId };
};

export const planAiTurn = (initialState: GameState): GameAction[] => {
  const actions: GameAction[] = [];
  let simulatedState = initialState;

  while (true) {
    const playable = simulatedState.players.ai.hand
      .filter((card) => isCardPlayable(simulatedState, 'ai', card))
      .sort((left, right) => scoreCard(right) - scoreCard(left));

    if (playable.length === 0) {
      break;
    }

    const nextCard = playable[0];
    const playAction: GameAction = {
      type: 'PLAY_CARD',
      playerId: 'ai',
      cardInstanceId: nextCard.instanceId,
    };

    const nextState = applyAction(simulatedState, playAction);
    if (nextState === simulatedState) {
      break;
    }

    actions.push(playAction);
    simulatedState = nextState;

    if (simulatedState.winner) {
      return actions;
    }
  }

  simulatedState.players.ai.board
    .filter((unit) => unit.canAttack)
    .forEach((attacker) => {
      const target = chooseAttackTarget(simulatedState, attacker);
      const attackAction: GameAction = {
        type: 'ATTACK',
        playerId: 'ai',
        attackerId: attacker.instanceId,
        target,
      };
      const nextState = applyAction(simulatedState, attackAction);

      if (nextState !== simulatedState) {
        actions.push(attackAction);
        simulatedState = nextState;
      }
    });

  if (!simulatedState.winner) {
    actions.push({ type: 'END_TURN', playerId: 'ai' });
  }

  return actions;
};
