// 混凝土计算器核心计算逻辑

import {
  ProjectType,
  ShapeType,
  Dimensions,
  CalculationResult,
  RecommendationType,
} from './concrete-types';
import {
  CUBIC_FEET_PER_YARD,
  CUBIC_METERS_PER_YARD,
  BAGS_PER_YARD,
  PRICING,
} from './concrete-constants';

/**
 * 根据形状计算体积（立方码）
 */
export function calculateVolume(
  shape: ShapeType,
  dimensions: Dimensions
): number {
  let volumeCubicFeet = 0;

  switch (shape) {
    case 'rectangle': {
      // Rectangle: (length × width × depth_in_feet) / 27
      const length = dimensions.length || 0;
      const width = dimensions.width || 0;
      const depthFeet = (dimensions.depth || 0) / 12; // 转换英寸为英尺
      volumeCubicFeet = length * width * depthFeet;
      break;
    }

    case 'circle': {
      // Circle: (π × radius² × depth_in_feet) / 27
      const diameter = dimensions.diameter || 0;
      const radius = diameter / 2;
      const depthFeet = (dimensions.depth || 0) / 12; // 转换英寸为英尺
      volumeCubicFeet = Math.PI * radius * radius * depthFeet;
      break;
    }

    case 'column-round': {
      // Round Column: (π × radius² × height) / 27
      const diameter = dimensions.diameter || 0;
      const radius = diameter / 2;
      const height = dimensions.height || 0;
      volumeCubicFeet = Math.PI * radius * radius * height;
      break;
    }

    case 'column-square': {
      // Square Column: (width × width × height) / 27
      const width = dimensions.width || 0;
      const height = dimensions.height || 0;
      volumeCubicFeet = width * width * height;
      break;
    }

    case 'stairs': {
      // Stairs: triangular volume calculation
      // Each step is a triangular prism
      const run = dimensions.run || 0; // tread depth in inches
      const rise = dimensions.rise || 0; // step height in inches
      const width = dimensions.width || 0; // stairs width in feet
      const steps = dimensions.numberOfSteps || 0;
      const platformDepth = dimensions.platformDepth || 0; // in inches

      // Volume of triangular section: (run × rise / 2) × width × steps
      // Convert to cubic feet: inches² × feet / 144
      const stairsVolume = (run * rise / 2) * width * steps / 144;

      // Platform volume if exists: platformDepth × width × (rise × steps)
      const platformVolume = platformDepth > 0
        ? (platformDepth * width * (rise * steps / 12)) / 12
        : 0;

      volumeCubicFeet = stairsVolume + platformVolume;
      break;
    }

    case 'curb-gutter': {
      // Curb and Gutter: complex cross-section
      const length = dimensions.length || 0; // total length in feet
      const curbHeight = dimensions.curbHeight || 0; // in inches
      const curbWidth = dimensions.curbWidth || 0; // in inches
      const gutterWidth = dimensions.gutterWidth || 0; // in inches
      const gutterDepth = dimensions.gutterDepth || 0; // in inches
      const flagThickness = dimensions.flagThickness || 0; // in inches

      // Cross-sectional area in square inches:
      // Curb rectangular section + Gutter triangular section + Flag
      const curbArea = curbHeight * curbWidth;
      const gutterArea = gutterWidth * gutterDepth / 2; // triangular
      const flagArea = flagThickness * (curbWidth + gutterWidth);
      const totalAreaInches = curbArea + gutterArea + flagArea;

      // Convert to cubic feet: (area in sq.in × length in ft) / 144
      volumeCubicFeet = (totalAreaInches * length) / 144;
      break;
    }
  }

  // 转换为立方码
  const volumeCubicYards = volumeCubicFeet / CUBIC_FEET_PER_YARD;
  return volumeCubicYards;
}

/**
 * 计算浪费百分比
 * 基础: 5%
 * + 3% 如果项目类型是 'posts'
 * + 5% 如果体积 < 0.5 立方码（小项目浪费率更高）
 * 最大: 15%
 */
export function calculateWastePercentage(
  projectType: ProjectType,
  volumeCubicYards: number
): number {
  let waste = 5; // 基础浪费率 5%

  // 柱子项目增加 3%
  if (projectType === 'posts') {
    waste += 3;
  }

  // 小项目（< 0.5 立方码）增加 5%
  if (volumeCubicYards < 0.5) {
    waste += 5;
  }

  // 最大不超过 15%
  return Math.min(waste, 15);
}

/**
 * 计算不同规格袋数
 */
export function calculateBags(volumeCubicYards: number): {
  bags80lb: number;
  bags60lb: number;
  bags40lb: number;
} {
  return {
    bags80lb: Math.ceil(volumeCubicYards * BAGS_PER_YARD[80]),
    bags60lb: Math.ceil(volumeCubicYards * BAGS_PER_YARD[60]),
    bags40lb: Math.ceil(volumeCubicYards * BAGS_PER_YARD[40]),
  };
}

/**
 * 生成智能推荐及理由
 * < 0.5 yd³ → 'bags-recommended'
 * 0.5 - 1.0 yd³ → 'either-works'
 * 1.0 - 2.0 yd³ → 'ready-mix-suggested'
 * > 2.0 yd³ → 'ready-mix-strongly'
 */
export function generateRecommendation(
  volumeCubicYards: number,
  bags80lb: number
): {
  recommendation: RecommendationType;
  reasons: string[];
} {
  let recommendation: RecommendationType;
  const reasons: string[] = [];

  if (volumeCubicYards < 0.5) {
    recommendation = 'bags-recommended';
    reasons.push('Small project - bags are more economical');
    reasons.push('No minimum order required');
    reasons.push('Work at your own pace');
    reasons.push(`Only ${bags80lb} bags needed - easy to transport`);
  } else if (volumeCubicYards < 1.0) {
    recommendation = 'either-works';
    reasons.push('Medium-sized project - both options viable');
    reasons.push('Bags: More control, work at your pace');
    reasons.push('Ready-mix: Faster pour, consistent quality');
    reasons.push('Consider your timeline and physical ability');
  } else if (volumeCubicYards < 2.0) {
    recommendation = 'ready-mix-suggested';
    reasons.push('Large project - ready-mix is more efficient');
    reasons.push(`${bags80lb} bags is a lot of manual labor`);
    reasons.push('Ready-mix ensures consistent quality');
    reasons.push('Professional finish with one continuous pour');
  } else {
    recommendation = 'ready-mix-strongly';
    reasons.push('Very large project - ready-mix highly recommended');
    reasons.push(`${bags80lb} bags would require extensive manual work`);
    reasons.push('Risk of cold joints with multiple bag batches');
    reasons.push('Ready-mix will save significant time and effort');
  }

  return { recommendation, reasons };
}

/**
 * 计算成本估算
 */
export function calculateCostEstimate(
  volumeCubicYards: number,
  bags80lb: number
): {
  bags: { total: number; material: number; laborTime: number };
  readyMix: { total: number; material: number; laborTime: number };
  savings: number;
} {
  // 袋装混凝土成本
  const bagsMaterialCost = bags80lb * PRICING.BAG_80LB;
  const bagsLaborTime = bags80lb * PRICING.MIXING_TIME_PER_BAG; // 小时
  const bagsLaborCost = bagsLaborTime * PRICING.LABOR_RATE_PER_HOUR;
  const bagsTotalCost = bagsMaterialCost + bagsLaborCost;

  // 预拌混凝土成本
  const readyMixMaterialCost = volumeCubicYards * PRICING.READY_MIX_PER_YARD;
  const readyMixDeliveryCost = PRICING.DELIVERY_FEE;
  const readyMixLaborTime = 0.5; // 假设0.5小时完成浇筑
  const readyMixLaborCost = readyMixLaborTime * PRICING.LABOR_RATE_PER_HOUR;
  const readyMixTotalCost = readyMixMaterialCost + readyMixDeliveryCost + readyMixLaborCost;

  // 计算节省
  const savings = bagsTotalCost - readyMixTotalCost;

  return {
    bags: {
      total: bagsTotalCost,
      material: bagsMaterialCost,
      laborTime: bagsLaborTime,
    },
    readyMix: {
      total: readyMixTotalCost,
      material: readyMixMaterialCost + readyMixDeliveryCost,
      laborTime: readyMixLaborTime,
    },
    savings,
  };
}

/**
 * 主计算函数 - 整合所有计算
 */
export function calculateConcrete(
  projectType: ProjectType,
  shape: ShapeType,
  dimensions: Dimensions
): CalculationResult {
  // 1. 计算基础体积
  const volumeCubicYards = calculateVolume(shape, dimensions);

  // 2. 计算浪费百分比
  const wastePercentage = calculateWastePercentage(projectType, volumeCubicYards);

  // 3. 计算包含浪费的体积
  const volumeWithWaste = volumeCubicYards * (1 + wastePercentage / 100);

  // 4. 计算袋数
  const { bags80lb, bags60lb, bags40lb } = calculateBags(volumeWithWaste);

  // 5. 计算总重量（使用80磅袋）
  const totalWeight = bags80lb * 80;

  // 6. 生成推荐
  const { recommendation, reasons } = generateRecommendation(volumeWithWaste, bags80lb);

  // 7. 计算成本
  const estimatedCost = calculateCostEstimate(volumeWithWaste, bags80lb);

  // 8. 转换其他单位
  const volumeCubicFeet = volumeCubicYards * CUBIC_FEET_PER_YARD;
  const volumeCubicMeters = volumeCubicYards * CUBIC_METERS_PER_YARD;

  return {
    volumeCubicYards,
    volumeCubicFeet,
    volumeCubicMeters,
    volumeWithWaste,
    wastePercentage,
    bags80lb,
    bags60lb,
    bags40lb,
    totalWeight,
    recommendation,
    recommendationReasons: reasons,
    estimatedCost,
  };
}
