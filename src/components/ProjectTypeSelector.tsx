'use client';

// 项目类型选择器组件

import React from 'react';
import { ProjectType } from '@/lib/concrete-types';
import { PROJECT_TYPES } from '@/lib/concrete-constants';

interface Props {
  selected: ProjectType;
  onChange: (type: ProjectType) => void;
}

export default function ProjectTypeSelector({ selected, onChange }: Props) {
  const selectedConfig = PROJECT_TYPES.find(p => p.value === selected);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Step 1: What are you building?
      </h2>

      {/* 项目类型按钮网格 */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        {PROJECT_TYPES.map((type) => (
          <button
            key={type.value}
            onClick={() => onChange(type.value)}
            className={`
              flex flex-col items-center justify-center p-4 rounded-lg border-2
              transition-all duration-200
              ${
                selected === type.value
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
              }
            `}
          >
            <span className="text-3xl mb-2">{type.icon}</span>
            <span className="text-sm font-medium text-gray-900 text-center">
              {type.label}
            </span>
          </button>
        ))}
      </div>

      {/* 选中项的描述 */}
      {selectedConfig && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-900 text-center">
            {selectedConfig.icon} {selectedConfig.description}
          </p>
        </div>
      )}
    </div>
  );
}
