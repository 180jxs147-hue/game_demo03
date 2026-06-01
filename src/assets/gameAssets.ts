export type DemoImageSize =
  | 'square_hd'
  | 'square'
  | 'portrait_4_3'
  | 'portrait_16_9'
  | 'landscape_4_3'
  | 'landscape_16_9';

export interface DemoAsset {
  id: string;
  title: string;
  category: 'ui' | 'hero' | 'card';
  usedIn: string;
  description: string;
  prompt: string;
  imageSize: DemoImageSize;
  filename: string;
  url: string;
}

const buildImageUrl = (prompt: string, imageSize: DemoImageSize) => {
  const encodedPrompt = encodeURIComponent(prompt);
  return `https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodedPrompt}&image_size=${imageSize}`;
};

const createAsset = (
  id: string,
  title: string,
  category: DemoAsset['category'],
  usedIn: string,
  description: string,
  prompt: string,
  imageSize: DemoImageSize,
  filename: string,
): DemoAsset => ({
  id,
  title,
  category,
  usedIn,
  description,
  prompt,
  imageSize,
  filename,
  url: buildImageUrl(prompt, imageSize),
});

export const GAME_ASSETS: DemoAsset[] = [
  createAsset(
    'menu-banner',
    '圣殿主菜单主视觉',
    'ui',
    '主菜单背景',
    '用于主菜单页的大幅沉浸式背景，烘托奇幻卡牌圣殿氛围。',
    'epic fantasy card game sanctuary hall, ancient bronze altar, glowing runes, candle smoke, floating arcane particles, tabletop battlefield, cinematic lighting, richly detailed environment concept art, realistic materials, no text, premium game splash art',
    'landscape_16_9',
    'menu-banner.png',
  ),
  createAsset(
    'battle-board',
    '战斗桌面背景',
    'ui',
    '战斗界面背景',
    '用于战斗页的桌面式战场背景，突出对战区层次。',
    'fantasy card battle board on an obsidian table, brass borders, magical blue and crimson energy lanes, engraved symbols, top-down premium board game aesthetic, dramatic soft fog, highly detailed, realistic textures, no text',
    'landscape_16_9',
    'battle-board.png',
  ),
  createAsset(
    'asset-vault',
    '素材库展陈背景',
    'ui',
    '素材库头图区',
    '用于素材库页面头图，突出收藏与展览感。',
    'mystic gallery of fantasy illustrations, illuminated archive shelves, framed magical artworks, dark navy and gold palette, elegant exhibition atmosphere, cinematic fantasy concept art, realistic detail, no text',
    'landscape_16_9',
    'asset-vault.png',
  ),
  createAsset(
    'hero-player',
    '星辉指挥官肖像',
    'hero',
    '玩家英雄头像',
    '玩家英雄面板使用的角色肖像。',
    'heroic fantasy commander wearing gilded armor and blue robes, glowing sigil in hand, regal portrait, dramatic rim light, realistic face, premium digital painting, no text, card game hero portrait',
    'portrait_4_3',
    'hero-player.png',
  ),
  createAsset(
    'hero-ai',
    '赤焰预言者肖像',
    'hero',
    'AI 英雄头像',
    'AI 对手面板使用的角色肖像。',
    'ominous fantasy prophet in crimson and bronze robes, ember aura, stern expression, magical fire crown, premium digital painting, realistic portrait, dark background, no text',
    'portrait_4_3',
    'hero-ai.png',
  ),
  createAsset(
    'card-scout',
    '晨焰斥候插画',
    'card',
    '卡牌插画',
    '低费先锋单位卡所用插画。',
    'young fantasy scout with ember spear, agile stance on ruined temple floor, warm sparks, ornate armor details, dramatic fantasy trading card illustration, realistic painting, no text',
    'portrait_4_3',
    'card-scout.png',
  ),
  createAsset(
    'card-guardian',
    '铜誓守卫插画',
    'card',
    '卡牌插画',
    '防守型单位卡所用插画。',
    'massive bronze guardian knight with tower shield, standing before a glowing gate, fantasy trading card illustration, high detail, realistic materials, no text',
    'portrait_4_3',
    'card-guardian.png',
  ),
  createAsset(
    'card-adept',
    '风暴学徒插画',
    'card',
    '卡牌插画',
    '冲锋型单位卡所用插画。',
    'battle mage apprentice channeling lightning while lunging forward, blue energy trails, fantasy trading card illustration, dramatic action pose, premium realistic digital painting, no text',
    'portrait_4_3',
    'card-adept.png',
  ),
  createAsset(
    'card-script',
    '陨星秘卷插画',
    'card',
    '卡牌插画',
    '范围法术卡所用插画。',
    'ancient spell scroll opening in midair, meteor fragments and runic fire erupting outward, fantasy trading card illustration, luminous parchment, realistic magical effect, no text',
    'portrait_4_3',
    'card-script.png',
  ),
  createAsset(
    'card-lion',
    '曙金雄狮插画',
    'card',
    '卡牌插画',
    '中坚主力单位卡所用插画。',
    'armored celestial lion with golden mane roaring on temple steps, radiant light beams, premium fantasy trading card art, realistic fur and metal, no text',
    'portrait_4_3',
    'card-lion.png',
  ),
  createAsset(
    'card-ritual',
    '圣辉仪式插画',
    'card',
    '卡牌插画',
    '增益法术卡所用插画。',
    'circle of magical relics radiating golden light over allied warriors, sacred ritual effect, fantasy trading card illustration, premium digital painting, no text',
    'portrait_4_3',
    'card-ritual.png',
  ),
];

export const ASSET_MAP = Object.fromEntries(GAME_ASSETS.map((asset) => [asset.id, asset])) as Record<string, DemoAsset>;

export const UI_BACKGROUNDS = {
  menu: ASSET_MAP['menu-banner'].url,
  battle: ASSET_MAP['battle-board'].url,
  assets: ASSET_MAP['asset-vault'].url,
};

export const HERO_PORTRAITS = {
  player: ASSET_MAP['hero-player'].url,
  ai: ASSET_MAP['hero-ai'].url,
};

export const CARD_ART = {
  scout: ASSET_MAP['card-scout'].url,
  guardian: ASSET_MAP['card-guardian'].url,
  adept: ASSET_MAP['card-adept'].url,
  script: ASSET_MAP['card-script'].url,
  lion: ASSET_MAP['card-lion'].url,
  ritual: ASSET_MAP['card-ritual'].url,
};
