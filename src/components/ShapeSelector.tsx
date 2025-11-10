'use client';

// 形状选择器组件

import React from 'react';
import { ShapeType, ProjectType } from '@/lib/concrete-types';
import { SHAPE_CONFIGS } from '@/lib/concrete-constants';
import {
  RectangleSVG,
  CircleSVG,
  RoundColumnSVG,
  SquareColumnSVG,
  StairsSVG,
  CurbGutterSVG,
} from '@/lib/concrete-shapes';

interface Props {
  selected: ShapeType;
  onChange: (shape: ShapeType) => void;
  projectType: ProjectType;
}

// SVG组件映射
const ShapeSVGMap: Record<ShapeType, React.FC> = {
  rectangle: RectangleSVG,
  circle: CircleSVG,
  'column-round': RoundColumnSVG,
  'column-square': SquareColumnSVG,
  stairs: StairsSVG,
  'curb-gutter': CurbGutterSVG,
};

export default function ShapeSelector({ selected, onChange, projectType }: Props) {
  // 根据项目类型过滤可用形状
  const availableShapes = projectType === 'posts'
    ? SHAPE_CONFIGS.filter(s => s.value === 'column-round' || s.value === 'column-square')
    : SHAPE_CONFIGS; // 所有其他项目显示所有形状

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Step 2: Select Shape
      </h2>

      {/* 形状选择网格 */}
      <div className="grid grid-cols-2 gap-4">
        {availableShapes.map((shapeConfig) => {
          const SVGComponent = ShapeSVGMap[shapeConfig.value];

          return (
            <button
              key={shapeConfig.value}
              onClick={() => onChange(shapeConfig.value)}
              className={`
                flex flex-col items-center p-4 rounded-lg border-2
                transition-all duration-200
                ${
                  selected === shapeConfig.value
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                }
              `}
            >
              {/* SVG图示 */}
              <div className="h-32 w-full flex items-center justify-center mb-3">
                <SVGComponent />
              </div>

              {/* 形状名称 */}
              <div className="flex items-center gap-2">
                <span className="text-lg">{shapeConfig.icon}</span>
                <span className="text-sm font-medium text-gray-900 text-center">
                  {shapeConfig.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
