/**
 * 医保飞行检查规则定义
 * 规则类型：药品、检验、检查、手术、耗材、支付等
 */
export interface Rule {
  /** 规则唯一标识 */
  id: string;
  /** 规则名称 */
  name: string;
  /** 规则类型 */
  type: 'drug' | 'lab' | 'exam' | 'surgery' | 'material' | 'payment' | 'record';
  /** 规则条件表达式 */
  condition: RuleCondition;
  /** 违规处罚 */
  penalty: string;
  /** 相关编码（药品、诊疗项目编码等） */
  relatedCodes: string[];
  /** 规则描述 */
  description: string;
  /** 严重程度 */
  severity: 'low' | 'medium' | 'high' | 'critical';
  /** 适用科室（空表示全院） */
  departments?: string[];
}

/**
 * 规则条件表达式
 * 支持简单比较、范围检查、组合条件
 */
export interface RuleCondition {
  /** 条件类型 */
  type: 'simple' | 'range' | 'combo' | 'temporal';
  /** 字段路径 */
  field?: string;
  /** 操作符 */
  operator?: '=' | '!=' | '>' | '<' | '>=' | '<=' | 'in' | 'not_in' | 'contains';
  /** 比较值 */
  value?: unknown;
  /** 范围上限（下限在 value） */
  maxValue?: number;
  /** 子条件（组合条件时） */
  conditions?: RuleCondition[];
  /** 逻辑运算（组合条件时） */
  logic?: 'and' | 'or';
  /** 时间窗口（时间相关条件） */
  timeWindow?: {
    amount: number;
    unit: 'hour' | 'day' | 'week' | 'month';
  };
  /** 多个ICD10/诊疗项目编码（允许多选一） */
  codes?: string[];
  /** 编码类型 */
  codeType?: 'icd10' | 'procedure' | 'drug' | 'material';
}

/**
 * 创建新规则
 */
export function createRule(params: Omit<Rule, 'id'> & { id?: string }): Rule {
  return {
    id: params.id || `rule_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    ...params,
  };
}

/**
 * 创建简单条件
 */
export function createSimpleCondition(
  field: string,
  operator: RuleCondition['operator'],
  value: unknown
): RuleCondition {
  return { type: 'simple', field, operator, value };
}

/**
 * 创建范围条件
 */
export function createRangeCondition(
  field: string,
  minValue: number,
  maxValue: number
): RuleCondition {
  return { type: 'range', field, operator: '>=', value: minValue, maxValue };
}

/**
 * 创建组合条件
 */
export function createComboCondition(
  conditions: RuleCondition[],
  logic: 'and' | 'or'
): RuleCondition {
  return { type: 'combo', conditions, logic };
}