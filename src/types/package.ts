/**
 * 套餐结构定义
 * 医保套餐（Package）是一组相关规则的集合
 */

/** 套餐约束 */
export interface PackageConstraint {
  /** 约束类型 */
  type: 'max_usage' | 'min_usage' | 'require_card' | 'forbid_card' | 'category_limit';
  /** 约束描述 */
  description: string;
  /** 约束值 */
  value: number | string | string[];
  /** 关联的卡牌ID或规则ID */
  targetIds?: string[];
}

/** 套餐奖励/加成 */
export interface PackageBonus {
  /** 奖励类型 */
  type: 'score_boost' | 'cost_reduce' | 'extra_chance' | 'special_power';
  /** 奖励描述 */
  description: string;
  /** 奖励值 */
  value: number;
}

/** 套餐定义 */
export interface Package {
  /** 套餐唯一标识 */
  id: string;
  /** 套餐名称 */
  name: string;
  /** 套餐描述 */
  description: string;
  /** 套餐类型 */
  type: 'basic' | 'advanced' | 'special' | 'event';
  /** 包含的卡牌ID列表 */
  cardIds: string[];
  /** 约束条件列表 */
  constraints: PackageConstraint[];
  /** 奖励/加成 */
  bonus?: PackageBonus;
  /** 适用科室（空表示全院） */
  departments?: string[];
  /** 难度等级（1-5） */
  difficulty: number;
  /** 解锁所需分数 */
  unlockScore?: number;
  /** 创建时间 */
  createdAt: number;
}

/**
 * 创建新套餐
 */
export function createPackage(
  params: Omit<Package, 'id' | 'createdAt'> & { id?: string; createdAt?: number }
): Package {
  return {
    id: params.id || `pkg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: params.createdAt || Date.now(),
    ...params,
  };
}

/**
 * 获取套餐难度名称
 */
export function getDifficultyName(difficulty: number): string {
  const names: Record<number, string> = {
    1: '入门',
    2: '基础',
    3: '进阶',
    4: '困难',
    5: '专家',
  };
  return names[difficulty] || '未知';
}

/**
 * 获取套餐类型名称
 */
export function getPackageTypeName(type: Package['type']): string {
  const names: Record<Package['type'], string> = {
    basic: '基础套餐',
    advanced: '进阶套餐',
    special: '特殊套餐',
    event: '活动套餐',
  };
  return names[type];
}