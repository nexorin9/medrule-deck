/**
 * 卡牌结构定义
 * 集换式卡牌系统的核心数据结构
 */

/** 卡牌稀有度 */
export type CardRarity = 'common' | 'rare' | 'epic' | 'legendary';

/** 卡牌类型 */
export type CardType = 'rule' | 'package' | 'anti' | 'tool' | 'event';

/** 卡牌效果 */
export interface CardEffect {
  /** 效果类型 */
  type: 'buff' | 'debuff' | 'special';
  /** 效果描述 */
  description: string;
  /** 影响的规则ID列表 */
  targetRuleIds?: string[];
  /** 效果值 */
  value?: number;
  /** 持续时间（回合/天） */
  duration?: number;
}

/** 卡牌定义 */
export interface Card {
  /** 卡牌唯一标识 */
  id: string;
  /** 卡牌名称 */
  name: string;
  /** 卡牌类型 */
  type: CardType;
  /** 图标（emoji或图标名称） */
  icon: string;
  /** 卡牌描述 */
  description: string;
  /** 关联的规则ID列表 */
  ruleIds: string[];
  /** 稀有度 */
  rarity: CardRarity;
  /** 费用（集换式游戏中消耗的资源） */
  cost: number;
  /** 效果列表 */
  effects: CardEffect[];
  /** 所属套餐ID */
  packageId?: string;
  /** 创建时间 */
  createdAt: number;
  /** 备注 */
  note?: string;
}

/**
 * 创建新卡牌
 */
export function createCard(params: Omit<Card, 'id' | 'createdAt'> & { id?: string; createdAt?: number }): Card {
  return {
    id: params.id || `card_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: params.createdAt || Date.now(),
    ...params,
  };
}

/**
 * 获取稀有度颜色
 */
export function getRarityColor(rarity: CardRarity): string {
  const colors: Record<CardRarity, string> = {
    common: '#9ca3af',
    rare: '#3b82f6',
    epic: '#a855f7',
    legendary: '#f59e0b',
  };
  return colors[rarity];
}

/**
 * 获取稀有度中文名
 */
export function getRarityName(rarity: CardRarity): string {
  const names: Record<CardRarity, string> = {
    common: '普通',
    rare: '稀有',
    epic: '史诗',
    legendary: '传说',
  };
  return names[rarity];
}