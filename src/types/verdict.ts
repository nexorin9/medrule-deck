/**
 * 判别结果结构定义
 * 规则引擎对输入医嘱/药品组合的判别结果
 */

import type { Rule } from './rule';
import type { Card } from './card';

/** 判别状态 */
export type VerdictStatus = 'pass' | 'violate' | 'gray' | 'error';

/** 违规规则信息 */
export interface ViolatedRule {
  /** 规则ID */
  ruleId: string;
  /** 规则名称 */
  ruleName: string;
  /** 违规描述 */
  description: string;
  /** 处罚内容 */
  penalty: string;
  /** 严重程度 */
  severity: Rule['severity'];
  /** 违规字段值 */
  actualValue?: unknown;
  /** 规则允许的阈值 */
  allowedValue?: unknown;
}

/** 灰色区域（接近违规但未违规）信息 */
export interface GrayZone {
  /** 灰色区域描述 */
  description: string;
  /** 接近的规则ID */
  ruleId: string;
  /** 距离违规的接近程度（0-1，1=即将违规） */
  proximity: number;
  /** 建议的操作 */
  suggestions: string[];
  /** 边界值信息 */
  boundary: {
    current: number;
    threshold: number;
    unit?: string;
  };
}

/** 整改建议 */
export interface Suggestion {
  /** 建议类型 */
  type: 'modify' | 'remove' | 'replace' | 'explain' | 'appeal';
  /** 建议描述 */
  description: string;
  /** 优先级（1-5，1最高） */
  priority: number;
  /** 具体操作建议 */
  action?: string;
}

/** 判别结果 */
export interface Verdict {
  /** 判别状态 */
  status: VerdictStatus;
  /** 输入的医嘱/药品组合 */
  input: PrescriptionInput;
  /** 违规规则列表 */
  violatedRules: ViolatedRule[];
  /** 灰色区域列表 */
  grayZones: GrayZone[];
  /** 整改建议列表 */
  suggestions: Suggestion[];
  /** 判别时间 */
  timestamp: number;
  /** 耗时（毫秒） */
  duration?: number;
  /** 错误信息（如果有） */
  error?: string;
}

/** 医嘱输入 */
export interface PrescriptionInput {
  /** 诊断 */
  diagnosis?: string;
  /** 诊断编码（ICD10） */
  diagnosisCode?: string;
  /** 药品列表 */
  drugs?: DrugItem[];
  /** 检验项目列表 */
  labItems?: LabItem[];
  /** 检查项目列表 */
  examItems?: ExamItem[];
  /** 手术操作列表 */
  surgeries?: SurgeryItem[];
  /** 患者信息 */
  patient?: PatientInfo;
  /** 科室 */
  department?: string;
  /** 医生 */
  doctor?: string;
  /** 开方时间 */
  prescriptionTime?: number;
}

/** 药品项目 */
export interface DrugItem {
  /** 药品编码 */
  code: string;
  /** 药品名称 */
  name: string;
  /** 规格 */
  spec?: string;
  /** 用量 */
  dosage?: number;
  /** 单位 */
  unit?: string;
  /** 用法 */
  usage?: string;
  /** 频次 */
  frequency?: string;
  /** 数量 */
  quantity?: number;
  /** 金额 */
  amount?: number;
}

/** 检验项目 */
export interface LabItem {
  /** 检验项目编码 */
  code: string;
  /** 检验项目名称 */
  name: string;
  /** 检验结果 */
  result?: string;
  /** 金额 */
  amount?: number;
}

/** 检查项目 */
export interface ExamItem {
  /** 检查项目编码 */
  code: string;
  /** 检查项目名称 */
  name: string;
  /** 检查部位 */
  part?: string;
  /** 金额 */
  amount?: number;
}

/** 手术操作 */
export interface SurgeryItem {
  /** 手术编码 */
  code: string;
  /** 手术名称 */
  name: string;
  /** 手术等级 */
  level?: string;
  /** 金额 */
  amount?: number;
}

/** 患者信息 */
export interface PatientInfo {
  /** 性别 */
  gender?: 'male' | 'female' | 'unknown';
  /** 年龄 */
  age?: number;
  /** 参保类型 */
  insuranceType?: 'urban职工' | 'urban居民' | 'rural' | 'other';
}

/**
 * 创建判别结果
 */
export function createVerdict(params: Partial<Verdict> & { status: VerdictStatus }): Verdict {
  return {
    input: params.input || {},
    violatedRules: params.violatedRules || [],
    grayZones: params.grayZones || [],
    suggestions: params.suggestions || [],
    timestamp: params.timestamp || Date.now(),
    ...params,
  };
}

/**
 * 获取状态显示名称
 */
export function getVerdictStatusName(status: VerdictStatus): string {
  const names: Record<VerdictStatus, string> = {
    pass: '通过',
    violate: '违规',
    gray: '灰色区域',
    error: '错误',
  };
  return names[status];
}

/**
 * 获取状态颜色
 */
export function getVerdictStatusColor(status: VerdictStatus): string {
  const colors: Record<VerdictStatus, string> = {
    pass: '#22c55e',
    violate: '#ef4444',
    gray: '#f59e0b',
    error: '#6b7280',
  };
  return colors[status];
}