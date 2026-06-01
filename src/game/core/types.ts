export type PlayerId = 'player' | 'ai';

export type ZoneType =
  | 'deck'
  | 'hand'
  | 'board'
  | 'graveyard'
  | 'banished'
  | 'resource'
  | 'support';

export type ResourceKind = 'mana' | 'land' | 'tribute' | 'custom';

export type CardType = 'unit' | 'spell' | 'artifact' | 'resource';

export type Keyword = 'guard' | 'charge' | 'ritual' | 'token';

export interface CardCostRequirement {
  type: 'resource' | 'sacrifice' | 'discard' | 'custom';
  amount?: number;
  resourceKind?: ResourceKind;
  selector?: string;
  description: string;
}

export interface CardEffectDefinition {
  id: string;
  trigger: 'onPlay' | 'onSummon' | 'onDeath' | 'onTurnStart' | 'onTurnEnd' | 'activated' | 'static';
  effectType: 'damageHero' | 'damageAllEnemyUnits' | 'buffAllAllies' | 'drawCards' | 'healHero';
  payload: Record<string, unknown>;
}

export interface CardDefinition {
  id: string;
  name: string;
  type: CardType;
  tribe?: string;
  baseCost: number;
  attack?: number;
  health?: number;
  keywords: Keyword[];
  text: string;
  costRequirements?: CardCostRequirement[];
  effects: CardEffectDefinition[];
  art: string;
}

export interface CardInstance {
  instanceId: string;
  definitionId: string;
  ownerId: PlayerId;
  name: string;
  type: CardType;
  cost: number;
  attack: number;
  health: number;
  maxHealth: number;
  keywords: Keyword[];
  text: string;
  art: string;
  effects: CardEffectDefinition[];
  canAttack: boolean;
  summoningSickness: boolean;
}

export interface PlayerState {
  id: PlayerId;
  name: string;
  heroHealth: number;
  maxResource: number;
  currentResource: number;
  fatigue: number;
  deck: CardInstance[];
  hand: CardInstance[];
  board: CardInstance[];
  graveyard: CardInstance[];
}

export interface GameEvent {
  id: string;
  type: 'system' | 'play' | 'attack' | 'effect' | 'turn' | 'death';
  message: string;
}

export interface AttackTargetHero {
  type: 'hero';
  playerId: PlayerId;
}

export interface AttackTargetUnit {
  type: 'unit';
  playerId: PlayerId;
  unitId: string;
}

export type AttackTarget = AttackTargetHero | AttackTargetUnit;

export type GameAction =
  | { type: 'PLAY_CARD'; playerId: PlayerId; cardInstanceId: string }
  | { type: 'ATTACK'; playerId: PlayerId; attackerId: string; target: AttackTarget }
  | { type: 'END_TURN'; playerId: PlayerId };

export interface GameState {
  players: Record<PlayerId, PlayerState>;
  turn: {
    currentPlayer: PlayerId;
    round: number;
  };
  winner: PlayerId | null;
  battleLog: GameEvent[];
  actionCounter: number;
}
