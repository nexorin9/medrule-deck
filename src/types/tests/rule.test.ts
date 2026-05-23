/**
 * Rule类型单元测试
 */

import { describe, it, expect } from '@jest/globals';
import {
  Rule,
  RuleCondition,
  createRule,
  createSimpleCondition,
  createRangeCondition,
  createComboCondition,
} from '../rule';

describe('Rule类型定义', () => {
  describe('createRule', () => {
    it('应该创建带有自动生成ID的规则', () => {
      const rule = createRule({
        name: 'test-rule',
        type: 'drug',
        condition: createSimpleCondition('amount', '>', 1000),
        penalty: '扣款',
        relatedCodes: ['drug001'],
        description: '测试规则',
        severity: 'medium',
      });

      expect(rule.id).toMatch(/^rule_\d+_[a-z0-9]+$/);
      expect(rule.name).toBe('test-rule');
      expect(rule.type).toBe('drug');
      expect(rule.penalty).toBe('扣款');
    });

    it('应该使用提供的ID', () => {
      const rule = createRule({
        id: 'custom-id-123',
        name: 'test-rule',
        type: 'drug',
        condition: createSimpleCondition('amount', '>', 1000),
        penalty: '扣款',
        relatedCodes: [],
        description: '测试规则',
        severity: 'low',
      });

      expect(rule.id).toBe('custom-id-123');
    });
  });

  describe('createSimpleCondition', () => {
    it('应该创建简单条件', () => {
      const condition = createSimpleCondition('amount', '>', 1000);

      expect(condition.type).toBe('simple');
      expect(condition.field).toBe('amount');
      expect(condition.operator).toBe('>');
      expect(condition.value).toBe(1000);
    });

    it('应该支持各种操作符', () => {
      const operators: RuleCondition['operator'][] = ['=', '!=', '>', '<', '>=', '<=', 'in', 'not_in', 'contains'];

      operators.forEach((op) => {
        const condition = createSimpleCondition('field', op, 'value');
        expect(condition.operator).toBe(op);
      });
    });
  });

  describe('createRangeCondition', () => {
    it('应该创建范围条件', () => {
      const condition = createRangeCondition('amount', 100, 1000);

      expect(condition.type).toBe('range');
      expect(condition.field).toBe('amount');
      expect(condition.value).toBe(100);
      expect(condition.maxValue).toBe(1000);
    });
  });

  describe('createComboCondition', () => {
    it('应该创建AND组合条件', () => {
      const cond1 = createSimpleCondition('amount', '>', 100);
      const cond2 = createSimpleCondition('quantity', '<', 10);
      const combo = createComboCondition([cond1, cond2], 'and');

      expect(combo.type).toBe('combo');
      expect(combo.logic).toBe('and');
      expect(combo.conditions).toHaveLength(2);
    });

    it('应该创建OR组合条件', () => {
      const cond1 = createSimpleCondition('type', '=', 'drug');
      const cond2 = createSimpleCondition('type', '=', 'lab');
      const combo = createComboCondition([cond1, cond2], 'or');

      expect(combo.type).toBe('combo');
      expect(combo.logic).toBe('or');
    });
  });

  describe('Rule完整性', () => {
    it('应该包含所有必需字段', () => {
      const rule: Rule = {
        id: 'test-001',
        name: '完整性测试规则',
        type: 'payment',
        condition: {
          type: 'simple',
          field: 'amount',
          operator: '>',
          value: 5000,
        },
        penalty: '追回违规费用',
        relatedCodes: ['payment001', 'payment002'],
        description: '测试规则完整性',
        severity: 'high',
        departments: ['心内科', '内分泌科'],
      };

      expect(rule.id).toBeDefined();
      expect(rule.name).toBeDefined();
      expect(rule.type).toBeDefined();
      expect(rule.condition).toBeDefined();
      expect(rule.penalty).toBeDefined();
      expect(rule.relatedCodes).toBeInstanceOf(Array);
      expect(rule.description).toBeDefined();
      expect(rule.severity).toBeDefined();
    });
  });
});