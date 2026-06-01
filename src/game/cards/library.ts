import { CARD_ART } from '@/assets/gameAssets';
import type { CardDefinition, CardInstance, PlayerId } from '@/game/core/types';

export const CARD_DEFINITIONS: CardDefinition[] = [
  {
    id: 'ember-scout',
    name: '晨焰斥候',
    type: 'unit',
    baseCost: 1,
    attack: 1,
    health: 2,
    keywords: [],
    text: '基础前排单位，用于平稳铺场。',
    effects: [],
    art: CARD_ART.scout,
  },
  {
    id: 'bronze-guardian',
    name: '铜誓守卫',
    type: 'unit',
    baseCost: 2,
    attack: 2,
    health: 3,
    keywords: ['guard'],
    text: '守护：敌方必须优先攻击该单位。',
    effects: [],
    art: CARD_ART.guardian,
  },
  {
    id: 'storm-adept',
    name: '风暴学徒',
    type: 'unit',
    baseCost: 3,
    attack: 3,
    health: 2,
    keywords: ['charge'],
    text: '冲锋：打出后可立刻攻击。',
    effects: [],
    art: CARD_ART.adept,
  },
  {
    id: 'archive-keeper',
    name: '星匣书记官',
    type: 'unit',
    baseCost: 2,
    attack: 2,
    health: 2,
    keywords: [],
    text: '进场：抽 1 张牌。',
    effects: [
      {
        id: 'archive-keeper-draw',
        trigger: 'onSummon',
        effectType: 'drawCards',
        payload: { amount: 1 },
      },
    ],
    art: CARD_ART.scout,
  },
  {
    id: 'auric-lion',
    name: '曙金雄狮',
    type: 'unit',
    baseCost: 4,
    attack: 4,
    health: 4,
    keywords: [],
    text: '稳健的中坚战力。',
    effects: [],
    art: CARD_ART.lion,
  },
  {
    id: 'meteor-script',
    name: '陨星秘卷',
    type: 'spell',
    baseCost: 3,
    keywords: ['ritual'],
    text: '对所有敌方单位造成 2 点伤害。',
    effects: [
      {
        id: 'meteor-script-sweep',
        trigger: 'onPlay',
        effectType: 'damageAllEnemyUnits',
        payload: { amount: 2 },
      },
    ],
    art: CARD_ART.script,
  },
  {
    id: 'solar-ritual',
    name: '圣辉仪式',
    type: 'spell',
    baseCost: 2,
    keywords: ['ritual'],
    text: '你的所有单位获得 +1/+1。',
    effects: [
      {
        id: 'solar-ritual-buff',
        trigger: 'onPlay',
        effectType: 'buffAllAllies',
        payload: { attack: 1, health: 1 },
      },
    ],
    art: CARD_ART.ritual,
  },
  {
    id: 'flare-lance',
    name: '炽矛裂光',
    type: 'spell',
    baseCost: 2,
    keywords: ['ritual'],
    text: '对敌方英雄造成 3 点伤害。',
    effects: [
      {
        id: 'flare-lance-burn',
        trigger: 'onPlay',
        effectType: 'damageHero',
        payload: { amount: 3 },
      },
    ],
    art: CARD_ART.script,
  },
];

export const CARD_DEFINITION_MAP = Object.fromEntries(
  CARD_DEFINITIONS.map((card) => [card.id, card]),
) as Record<string, CardDefinition>;

const DEMO_DECK_BLUEPRINT = [
  'ember-scout',
  'ember-scout',
  'bronze-guardian',
  'bronze-guardian',
  'archive-keeper',
  'storm-adept',
  'storm-adept',
  'solar-ritual',
  'flare-lance',
  'meteor-script',
  'auric-lion',
  'auric-lion',
];

export const createCardInstance = (definitionId: string, ownerId: PlayerId, index: number): CardInstance => {
  const definition = CARD_DEFINITION_MAP[definitionId];

  return {
    instanceId: `${ownerId}-${definitionId}-${index}`,
    definitionId,
    ownerId,
    name: definition.name,
    type: definition.type,
    cost: definition.baseCost,
    attack: definition.attack ?? 0,
    health: definition.health ?? 0,
    maxHealth: definition.health ?? 0,
    keywords: [...definition.keywords],
    text: definition.text,
    art: definition.art,
    effects: definition.effects,
    canAttack: definition.keywords.includes('charge'),
    summoningSickness: !definition.keywords.includes('charge') && definition.type === 'unit',
  };
};

export const buildDemoDeck = (ownerId: PlayerId): CardInstance[] =>
  DEMO_DECK_BLUEPRINT.map((definitionId, index) => createCardInstance(definitionId, ownerId, index));
