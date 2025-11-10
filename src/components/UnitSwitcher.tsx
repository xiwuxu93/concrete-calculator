'use client';

// 单位切换组件

import React from 'react';
import { UnitSystem } from '@/lib/concrete-types';

interface Props {
  unitSystem: UnitSystem;
  onChange: (system: UnitSystem) => void;
}

export default function UnitSwitcher({ unitSystem, onChange }: Props) {
  return (
    <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1 border border-gray-300">
      <button
        onClick={() => onChange('imperial')}
        className={`
          px-4 py-2 rounded-md font-medium text-sm transition-all duration-200
          ${
            unitSystem === 'imperial'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }
        `}
      >
        🇺🇸 Imperial
        <span className="hidden sm:inline text-xs ml-1">(ft, in)</span>
      </button>
      <button
        onClick={() => onChange('metric')}
        className={`
          px-4 py-2 rounded-md font-medium text-sm transition-all duration-200
          ${
            unitSystem === 'metric'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }
        `}
      >
        🌍 Metric
        <span className="hidden sm:inline text-xs ml-1">(m, cm)</span>
      </button>
    </div>
  );
}
