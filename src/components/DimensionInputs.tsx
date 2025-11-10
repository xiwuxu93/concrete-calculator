'use client';

// 尺寸输入组件

import React from 'react';
import { ShapeType, ProjectType, Dimensions, UnitSystem } from '@/lib/concrete-types';
import { RECOMMENDED_THICKNESS, UNIT_LABELS } from '@/lib/concrete-constants';

interface Props {
  shape: ShapeType;
  dimensions: Dimensions;
  onChange: (dims: Dimensions) => void;
  projectType: ProjectType;
  unitSystem: UnitSystem;
}

export default function DimensionInputs({
  shape,
  dimensions,
  onChange,
  projectType,
  unitSystem,
}: Props) {
  const recommendedDepth = RECOMMENDED_THICKNESS[projectType];
  const units = UNIT_LABELS[unitSystem];

  // 处理输入变化
  const handleChange = (field: keyof Dimensions, value: string) => {
    const numValue = value === '' ? undefined : parseFloat(value);
    onChange({ ...dimensions, [field]: numValue });
  };

  // 渲染输入框
  const renderInput = (
    field: keyof Dimensions,
    label: string,
    unit: string,
    placeholder?: string
  ) => {
    const value = dimensions[field];
    const showHint = field === 'depth' || field === 'height';

    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-900">
          {label}
          <span className="text-gray-500 ml-1">({unit})</span>
        </label>
        <input
          type="number"
          step="0.1"
          min="0"
          value={value ?? ''}
          onChange={(e) => handleChange(field, e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg
            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
            transition-colors"
        />
        {showHint && field === 'depth' && (
          <p className="text-xs text-blue-600">
            💡 {recommendedDepth}" recommended for {projectType}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Step 3: Enter Dimensions
      </h2>

      <div className="space-y-4">
        {/* Rectangle 形状的输入 */}
        {shape === 'rectangle' && (
          <>
            {renderInput('length', 'Length', units.length, '12')}
            {renderInput('width', 'Width', units.length, '12')}
            {renderInput('depth', 'Depth/Thickness', units.depth, recommendedDepth.toString())}
          </>
        )}

        {/* Circle 形状的输入 */}
        {shape === 'circle' && (
          <>
            {renderInput('diameter', 'Diameter', units.diameter, '10')}
            {renderInput('depth', 'Depth/Thickness', units.depth, recommendedDepth.toString())}
          </>
        )}

        {/* Round Column 形状的输入 */}
        {shape === 'column-round' && (
          <>
            {renderInput('diameter', 'Diameter', units.diameter, '1')}
            {renderInput('height', 'Height', units.height, '3')}
          </>
        )}

        {/* Square Column 形状的输入 */}
        {shape === 'column-square' && (
          <>
            {renderInput('width', 'Width', units.length, '1')}
            {renderInput('height', 'Height', units.height, '3')}
          </>
        )}

        {/* Stairs 形状的输入 */}
        {shape === 'stairs' && (
          <>
            {renderInput('run', 'Tread Depth (Run)', units.depth, '11')}
            {renderInput('rise', 'Step Height (Rise)', units.depth, '7')}
            {renderInput('width', 'Stairs Width', units.length, '3')}
            {renderInput('numberOfSteps', 'Number of Steps', '', '10')}
            {renderInput('platformDepth', 'Platform Depth (optional)', units.depth, '0')}
          </>
        )}

        {/* Curb and Gutter 形状的输入 */}
        {shape === 'curb-gutter' && (
          <>
            {renderInput('length', 'Total Length', units.length, '100')}
            {renderInput('curbHeight', 'Curb Height', units.depth, '6')}
            {renderInput('curbWidth', 'Curb Width', units.depth, '6')}
            {renderInput('gutterWidth', 'Gutter Width', units.depth, '18')}
            {renderInput('gutterDepth', 'Gutter Depth', units.depth, '4')}
            {renderInput('flagThickness', 'Flag Thickness', units.depth, '4')}
          </>
        )}
      </div>

      {/* 提示信息 */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-xs text-gray-600">
          <strong>Tip:</strong> Measure carefully. It's better to have a little extra
          than to run short mid-pour!
        </p>
      </div>
    </div>
  );
}
