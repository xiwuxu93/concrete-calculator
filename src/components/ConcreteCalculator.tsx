'use client';

// 混凝土计算器主容器组件

import React, { useState, useEffect } from 'react';
import {
  ProjectType,
  ShapeType,
  Dimensions,
  CalculationResult,
  UnitSystem,
} from '@/lib/concrete-types';
import { calculateConcrete } from '@/lib/concrete-calculations';
import { UNIT_CONVERSIONS } from '@/lib/concrete-constants';
import ProjectTypeSelector from './ProjectTypeSelector';
import ShapeSelector from './ShapeSelector';
import DimensionInputs from './DimensionInputs';
import ResultsDisplay from './ResultsDisplay';
import SmartRecommendation from './SmartRecommendation';
import UnitSwitcher from './UnitSwitcher';

// 验证尺寸是否有效
function validateDimensions(shape: ShapeType, dims: Dimensions): boolean {
  switch (shape) {
    case 'rectangle':
      return !!(dims.length && dims.width && dims.depth);
    case 'circle':
      return !!(dims.diameter && dims.depth);
    case 'column-round':
      return !!(dims.diameter && dims.height);
    case 'column-square':
      return !!(dims.width && dims.height);
    case 'stairs':
      return !!(dims.run && dims.rise && dims.width && dims.numberOfSteps);
    case 'curb-gutter':
      return !!(
        dims.length &&
        dims.curbHeight &&
        dims.curbWidth &&
        dims.gutterWidth &&
        dims.gutterDepth &&
        dims.flagThickness
      );
    default:
      return false;
  }
}

export default function ConcreteCalculator() {
  const [projectType, setProjectType] = useState<ProjectType>('patio');
  const [shape, setShape] = useState<ShapeType>('rectangle');
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('imperial');
  const [dimensions, setDimensions] = useState<Dimensions>({
    length: 12,
    width: 12,
    depth: 4,
  });
  const [result, setResult] = useState<CalculationResult | null>(null);

  // 当 projectType 改变时，重置 shape 和 dimensions
  useEffect(() => {
    if (projectType === 'posts') {
      setShape('column-round');
      setDimensions({
        diameter: 1,
        height: 3,
      });
    } else {
      setShape('rectangle');
      setDimensions({
        length: 12,
        width: 12,
        depth: 4,
      });
    }
  }, [projectType]);

  // 当单位系统改变时，转换尺寸值
  useEffect(() => {
    if (!dimensions) return;

    const convertDimension = (value: number | undefined, isDepth: boolean): number | undefined => {
      if (value === undefined) return undefined;

      if (unitSystem === 'metric') {
        // Imperial to Metric
        if (isDepth) {
          // inches to cm
          return parseFloat((value * UNIT_CONVERSIONS.IN_TO_CM).toFixed(1));
        } else {
          // feet to meters
          return parseFloat((value * UNIT_CONVERSIONS.FT_TO_M).toFixed(2));
        }
      } else {
        // Metric to Imperial
        if (isDepth) {
          // cm to inches
          return parseFloat((value * UNIT_CONVERSIONS.CM_TO_IN).toFixed(1));
        } else {
          // meters to feet
          return parseFloat((value * UNIT_CONVERSIONS.M_TO_FT).toFixed(1));
        }
      }
    };

    setDimensions({
      length: convertDimension(dimensions.length, false),
      width: convertDimension(dimensions.width, false),
      depth: convertDimension(dimensions.depth, true),
      diameter: convertDimension(dimensions.diameter, false),
      height: convertDimension(dimensions.height, false),
    });
  }, [unitSystem]); // eslint-disable-line react-hooks/exhaustive-deps

  // 当输入改变时自动计算
  useEffect(() => {
    const isValid = validateDimensions(shape, dimensions);
    if (isValid) {
      try {
        // 将公制单位转换为英制单位（计算引擎需要英制）
        const dimensionsForCalculation: Dimensions = unitSystem === 'metric'
          ? {
              length: dimensions.length !== undefined
                ? dimensions.length * UNIT_CONVERSIONS.M_TO_FT
                : undefined,
              width: dimensions.width !== undefined
                ? dimensions.width * UNIT_CONVERSIONS.M_TO_FT
                : undefined,
              depth: dimensions.depth !== undefined
                ? dimensions.depth * UNIT_CONVERSIONS.CM_TO_IN
                : undefined,
              diameter: dimensions.diameter !== undefined
                ? dimensions.diameter * UNIT_CONVERSIONS.M_TO_FT
                : undefined,
              height: dimensions.height !== undefined
                ? dimensions.height * UNIT_CONVERSIONS.M_TO_FT
                : undefined,
            }
          : dimensions;

        const calculated = calculateConcrete(projectType, shape, dimensionsForCalculation);
        setResult(calculated);
      } catch (error) {
        console.error('Calculation error:', error);
        setResult(null);
      }
    } else {
      setResult(null);
    }
  }, [projectType, shape, dimensions, unitSystem]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Unit Switcher - Global Control */}
      <div className="flex justify-end mb-6">
        <UnitSwitcher unitSystem={unitSystem} onChange={setUnitSystem} />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* 左列：输入区域 */}
        <div className="space-y-6">
          <ProjectTypeSelector selected={projectType} onChange={setProjectType} />
          <ShapeSelector
            selected={shape}
            onChange={setShape}
            projectType={projectType}
          />
          <DimensionInputs
            shape={shape}
            dimensions={dimensions}
            onChange={setDimensions}
            projectType={projectType}
            unitSystem={unitSystem}
          />
        </div>

        {/* 右列：结果区域 */}
        <div className="space-y-6">
          {result ? (
            <>
              <ResultsDisplay result={result} />
              <SmartRecommendation result={result} />
            </>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <div className="text-gray-400 text-6xl mb-4">📏</div>
              <p className="text-gray-600 text-lg">
                Enter your measurements to see results
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
