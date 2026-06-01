import { buildDemoDeck } from '@/game/cards/library';
import type {
  AttackTarget,
  CardEffectDefinition,
  CardInstance,
  GameAction,
  GameState,
  PlayerId,
  PlayerState,
} from '@/game/core/types';

const HERO_START_HEALTH = 20;
const MAX_RESOURCE = 10;
const MAX_HAND_SIZE = 8;
const MAX_BOARD_SIZE = 5;

const cloneState = (state: GameState) => structuredClone(state);

const getOpponentId = (playerId: PlayerId): PlayerId => (playerId === 'player' ? 'ai' : 'player');

const shuffleCards = <T,>(list: T[]): T[] => {
  const copy = [...list];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }

  return copy;
};

const logEvent = (draft: GameState, type: GameState['battleLog'][number]['type'], message: string) => {
  draft.actionCounter += 1;
  draft.battleLog.unshift({
    id: `event-${draft.actionCounter}`,
    type,
    message,
  });
};

const findBoardCard = (player: PlayerState, unitId: string) =>
  player.board.find((unit) => unit.instanceId === unitId);

const damageHero = (draft: GameState, playerId: PlayerId, amount: number) => {
  draft.players[playerId].heroHealth -= amount;
};

const drawCards = (draft: GameState, playerId: PlayerId, amount: number) => {
  const player = draft.players[playerId];

  for (let drawIndex = 0; drawIndex < amount; drawIndex += 1) {
    if (player.deck.length === 0) {
      player.fatigue += 1;
      player.heroHealth -= player.fatigue;
      logEvent(draft, 'effect', `${player.name} 触发疲劳，受到 ${player.fatigue} 点伤害。`);
      continue;
    }

    const card = player.deck.shift() as CardInstance;

    if (player.hand.length >= MAX_HAND_SIZE) {
      player.graveyard.push(card);
      logEvent(draft, 'effect', `${player.name} 的手牌已满，${card.name} 被烧毁。`);
      continue;
    }

    player.hand.push(card);
    logEvent(draft, 'effect', `${player.name} 抽到了 ${card.name}。`);
  }
};

const cleanupUnits = (draft: GameState) => {
  (['player', 'ai'] as PlayerId[]).forEach((playerId) => {
    const player = draft.players[playerId];
    const survivors: CardInstance[] = [];

    player.board.forEach((unit) => {
      if (unit.health > 0) {
        survivors.push(unit);
        return;
      }

      player.graveyard.push(unit);
      logEvent(draft, 'death', `${player.name} 的 ${unit.name} 被击破。`);
    });

    player.board = survivors;
  });
};

const checkWinner = (draft: GameState) => {
  if (draft.players.player.heroHealth <= 0 && draft.players.ai.heroHealth <= 0) {
    draft.winner = 'ai';
    logEvent(draft, 'system', '双方同时倒下，判定 AI 获胜。');
    return;
  }

  if (draft.players.player.heroHealth <= 0) {
    draft.winner = 'ai';
    logEvent(draft, 'system', '你被击败了。');
    return;
  }

  if (draft.players.ai.heroHealth <= 0) {
    draft.winner = 'player';
    logEvent(draft, 'system', 'AI 被击败，你赢得了战斗。');
  }
};

const resolveEffect = (
  draft: GameState,
  card: CardInstance,
  ownerId: PlayerId,
  effect: CardEffectDefinition,
) => {
  const owner = draft.players[ownerId];
  const opponent = draft.players[getOpponentId(ownerId)];

  switch (effect.effectType) {
    case 'damageHero': {
      const amount = Number(effect.payload.amount ?? 0);
      damageHero(draft, opponent.id, amount);
      logEvent(draft, 'effect', `${card.name} 对 ${opponent.name} 英雄造成 ${amount} 点伤害。`);
      break;
    }
    case 'damageAllEnemyUnits': {
      const amount = Number(effect.payload.amount ?? 0);
      opponent.board = opponent.board.map((unit) => ({
        ...unit,
        health: unit.health - amount,
      }));
      logEvent(draft, 'effect', `${card.name} 对全部敌方单位造成 ${amount} 点伤害。`);
      break;
    }
    case 'buffAllAllies': {
      const attack = Number(effect.payload.attack ?? 0);
      const health = Number(effect.payload.health ?? 0);
      owner.board = owner.board.map((unit) => ({
        ...unit,
        attack: unit.attack + attack,
        health: unit.health + health,
        maxHealth: unit.maxHealth + health,
      }));
      logEvent(draft, 'effect', `${card.name} 使你的全体单位获得 +${attack}/+${health}。`);
      break;
    }
    case 'drawCards': {
      const amount = Number(effect.payload.amount ?? 0);
      drawCards(draft, ownerId, amount);
      break;
    }
    case 'healHero': {
      const amount = Number(effect.payload.amount ?? 0);
      owner.heroHealth = Math.min(HERO_START_HEALTH, owner.heroHealth + amount);
      logEvent(draft, 'effect', `${card.name} 为 ${owner.name} 回复 ${amount} 点生命。`);
      break;
    }
  }

  cleanupUnits(draft);
  checkWinner(draft);
};

const beginTurn = (draft: GameState, playerId: PlayerId, skipDraw = false) => {
  const player = draft.players[playerId];

  player.maxResource = Math.min(MAX_RESOURCE, player.maxResource + 1);
  player.currentResource = player.maxResource;
  player.board = player.board.map((unit) => ({
    ...unit,
    canAttack: true,
    summoningSickness: false,
  }));

  if (!skipDraw) {
    drawCards(draft, playerId, 1);
  }

  draft.turn.currentPlayer = playerId;
  if (playerId === 'player' && !skipDraw) {
    draft.turn.round += 1;
  }

  logEvent(draft, 'turn', `第 ${draft.turn.round} 回合，轮到 ${player.name} 行动。`);
  checkWinner(draft);
};

export const isCardPlayable = (state: GameState, playerId: PlayerId, card: CardInstance) => {
  const player = state.players[playerId];
  const hasRoom = card.type !== 'unit' || player.board.length < MAX_BOARD_SIZE;
  return state.turn.currentPlayer === playerId && player.currentResource >= card.cost && hasRoom && !state.winner;
};

export const createInitialGameState = (): GameState => {
  const state: GameState = {
    players: {
      player: {
        id: 'player',
        name: '你',
        heroHealth: HERO_START_HEALTH,
        maxResource: 0,
        currentResource: 0,
        fatigue: 0,
        deck: shuffleCards(buildDemoDeck('player')),
        hand: [],
        board: [],
        graveyard: [],
      },
      ai: {
        id: 'ai',
        name: 'AI 对手',
        heroHealth: HERO_START_HEALTH,
        maxResource: 0,
        currentResource: 0,
        fatigue: 0,
        deck: shuffleCards(buildDemoDeck('ai')),
        hand: [],
        board: [],
        graveyard: [],
      },
    },
    turn: {
      currentPlayer: 'player',
      round: 1,
    },
    winner: null,
    battleLog: [],
    actionCounter: 0,
  };

  drawCards(state, 'player', 3);
  drawCards(state, 'ai', 3);
  beginTurn(state, 'player', true);

  return state;
};

const playCard = (draft: GameState, playerId: PlayerId, cardInstanceId: string) => {
  const player = draft.players[playerId];
  const handIndex = player.hand.findIndex((card) => card.instanceId === cardInstanceId);

  if (handIndex === -1) {
    return false;
  }

  const card = player.hand[handIndex];

  if (!isCardPlayable(draft, playerId, card)) {
    return false;
  }

  player.currentResource -= card.cost;
  player.hand.splice(handIndex, 1);
  logEvent(draft, 'play', `${player.name} 打出了 ${card.name}。`);

  if (card.type === 'unit') {
    player.board.push({
      ...card,
      canAttack: card.keywords.includes('charge'),
      summoningSickness: !card.keywords.includes('charge'),
    });
    card.effects
      .filter((effect) => effect.trigger === 'onSummon')
      .forEach((effect) => resolveEffect(draft, card, playerId, effect));
  }

  card.effects
    .filter((effect) => effect.trigger === 'onPlay')
    .forEach((effect) => resolveEffect(draft, card, playerId, effect));

  if (card.type !== 'unit') {
    player.graveyard.push(card);
  }

  cleanupUnits(draft);
  checkWinner(draft);
  return true;
};

const targetIsProtected = (target: AttackTarget, guards: CardInstance[]) => {
  if (guards.length === 0) {
    return false;
  }

  if (target.type === 'hero') {
    return true;
  }

  return !guards.some((guard) => guard.instanceId === target.unitId);
};

const attack = (draft: GameState, playerId: PlayerId, attackerId: string, target: AttackTarget) => {
  if (draft.turn.currentPlayer !== playerId || draft.winner) {
    return false;
  }

  const attackerOwner = draft.players[playerId];
  const defenderOwner = draft.players[getOpponentId(playerId)];
  const attacker = findBoardCard(attackerOwner, attackerId);

  if (!attacker || !attacker.canAttack) {
    return false;
  }

  const enemyGuards = defenderOwner.board.filter((unit) => unit.keywords.includes('guard'));
  if (targetIsProtected(target, enemyGuards)) {
    return false;
  }

  attacker.canAttack = false;

  if (target.type === 'hero') {
    damageHero(draft, target.playerId, attacker.attack);
    logEvent(draft, 'attack', `${attacker.name} 攻击了 ${defenderOwner.name} 英雄，造成 ${attacker.attack} 点伤害。`);
  } else {
    const defender = findBoardCard(defenderOwner, target.unitId);

    if (!defender) {
      return false;
    }

    defender.health -= attacker.attack;
    attacker.health -= defender.attack;
    logEvent(draft, 'attack', `${attacker.name} 与 ${defender.name} 交战。`);
  }

  cleanupUnits(draft);
  checkWinner(draft);
  return true;
};

export const applyAction = (state: GameState, action: GameAction): GameState => {
  if (state.winner) {
    return state;
  }

  const draft = cloneState(state);
  let changed = false;

  switch (action.type) {
    case 'PLAY_CARD':
      changed = playCard(draft, action.playerId, action.cardInstanceId);
      break;
    case 'ATTACK':
      changed = attack(draft, action.playerId, action.attackerId, action.target);
      break;
    case 'END_TURN': {
      if (draft.turn.currentPlayer !== action.playerId) {
        return state;
      }

      const nextPlayer = getOpponentId(action.playerId);
      logEvent(draft, 'turn', `${draft.players[action.playerId].name} 结束了回合。`);
      beginTurn(draft, nextPlayer);
      changed = true;
      break;
    }
  }

  return changed ? draft : state;
};
