// 混凝土计算器常量定义

import { ProjectType, UnitSystem } from './concrete-types';

// 单位转换常量
export const CUBIC_FEET_PER_YARD = 27;
export const CUBIC_METERS_PER_YARD = 0.764555;

// 英制-公制转换系数
export const UNIT_CONVERSIONS = {
  FT_TO_M: 0.3048,
  IN_TO_CM: 2.54,
  LB_TO_KG: 0.453592,
  M_TO_FT: 3.28084,
  CM_TO_IN: 0.393701,
  KG_TO_LB: 2.20462,
} as const;

// 单位标签
export const UNIT_LABELS = {
  imperial: {
    length: 'ft',
    depth: 'in',
    diameter: 'ft',
    height: 'ft',
    volume: 'yd³',
    weight: 'lbs',
  },
  metric: {
    length: 'm',
    depth: 'cm',
    diameter: 'm',
    height: 'm',
    volume: 'm³',
    weight: 'kg',
  },
} as const;

// 每立方码需要的袋数
export const BAGS_PER_YARD: Record<number, number> = {
  40: 90,
  60: 60,
  80: 45
};

// 不同项目类型推荐的厚度（英寸）
export const RECOMMENDED_THICKNESS: Record<ProjectType, number> = {
  patio: 4,
  walkway: 4,
  driveway: 5,
  garage: 5,
  posts: 12,
  other: 4
};

// 项目类型配置
export const PROJECT_TYPES = [
  { value: 'patio' as const, label: 'Patio/Deck', icon: '🏡', description: '4" thick recommended' },
  { value: 'driveway' as const, label: 'Driveway', icon: '🚗', description: '5" thick for cars' },
  { value: 'garage' as const, label: 'Garage Floor', icon: '🏠', description: '5" thick standard' },
  { value: 'walkway' as const, label: 'Walkway', icon: '🚶', description: '4" thick typical' },
  { value: 'posts' as const, label: 'Posts/Columns', icon: '⚙️', description: 'Depth varies' },
  { value: 'other' as const, label: 'Other', icon: '🔧', description: 'Custom project' }
] as const;

// 形状配置
export const SHAPE_CONFIGS = [
  {
    value: 'rectangle' as const,
    label: 'Rectangle/Square',
    icon: '▭',
    fields: ['length', 'width', 'depth'] as const
  },
  {
    value: 'circle' as const,
    label: 'Circle/Round Slab',
    icon: '○',
    fields: ['diameter', 'depth'] as const
  },
  {
    value: 'column-round' as const,
    label: 'Round Column',
    icon: '⬤',
    fields: ['diameter', 'height'] as const
  },
  {
    value: 'column-square' as const,
    label: 'Square Column',
    icon: '▪',
    fields: ['width', 'height'] as const
  },
  {
    value: 'stairs' as const,
    label: 'Stairs',
    icon: '📶',
    fields: ['run', 'rise', 'width', 'numberOfSteps', 'platformDepth'] as const
  },
  {
    value: 'curb-gutter' as const,
    label: 'Curb & Gutter',
    icon: '🛣️',
    fields: ['length', 'curbHeight', 'curbWidth', 'gutterWidth', 'gutterDepth', 'flagThickness'] as const
  }
] as const;

// 价格常量（Phase 1 使用硬编码价格）
export const PRICING = {
  BAG_80LB: 5.50,
  READY_MIX_PER_YARD: 150,
  DELIVERY_FEE: 80,
  LABOR_RATE_PER_HOUR: 25,
  MIXING_TIME_PER_BAG: 0.2, // 12分钟每袋
} as const;
