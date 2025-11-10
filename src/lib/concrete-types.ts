// 混凝土计算器类型定义

export type ProjectType =
  | 'patio'
  | 'driveway'
  | 'garage'
  | 'walkway'
  | 'posts'
  | 'other';

export type ShapeType =
  | 'rectangle'
  | 'circle'
  | 'column-round'
  | 'column-square'
  | 'stairs'
  | 'curb-gutter';

export type UnitSystem = 'imperial' | 'metric';

export type RecommendationType =
  | 'bags-recommended'
  | 'either-works'
  | 'ready-mix-suggested'
  | 'ready-mix-strongly';

export interface Dimensions {
  // Rectangle, walls
  length?: number;
  width?: number;
  depth?: number;

  // Circle, columns
  diameter?: number;
  height?: number;

  // Stairs
  run?: number; // 踏面深度
  rise?: number; // 踏步高度
  numberOfSteps?: number; // 步数
  platformDepth?: number; // 平台深度（可选）

  // Curb and Gutter
  curbHeight?: number; // 路缘高度
  curbWidth?: number; // 路缘宽度
  gutterWidth?: number; // 排水沟宽度
  gutterDepth?: number; // 排水沟深度
  flagThickness?: number; // 厚度
}

export interface CalculationResult {
  volumeCubicYards: number;
  volumeCubicFeet: number;
  volumeCubicMeters: number;
  volumeWithWaste: number;
  wastePercentage: number;
  bags80lb: number;
  bags60lb: number;
  bags40lb: number;
  totalWeight: number;
  recommendation: RecommendationType;
  recommendationReasons: string[];
  estimatedCost: {
    bags: { total: number; material: number; laborTime: number };
    readyMix: { total: number; material: number; laborTime: number };
    savings: number;
  };
}
