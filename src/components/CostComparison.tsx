'use client';

// 成本对比组件

import React from 'react';
import { CalculationResult } from '@/lib/concrete-types';

interface Props {
  estimate: CalculationResult['estimatedCost'];
}

export default function CostComparison({ estimate }: Props) {
  const bagsCheaper = estimate.savings < 0;
  const absSavings = Math.abs(estimate.savings);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
        Cost Comparison
      </h3>

      {/* 对比表格 */}
      <div className="grid md:grid-cols-2 gap-4 mb-4">
        {/* Bags选项 */}
        <div
          className={`
            p-4 rounded-lg border-2 transition-all
            ${
              bagsCheaper
                ? 'border-green-500 bg-green-50 ring-2 ring-green-200'
                : 'border-gray-200 bg-gray-50'
            }
          `}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">📦</span>
            <h4 className="font-semibold text-gray-900">Bagged Concrete</h4>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Materials:</span>
              <span className="font-medium">${estimate.bags.material.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Your Time ({estimate.bags.laborTime.toFixed(1)}h):</span>
              <span className="font-medium">
                ${(estimate.bags.total - estimate.bags.material).toFixed(2)}
              </span>
            </div>
            <div className="border-t border-gray-300 pt-2 flex justify-between font-bold">
              <span>Total:</span>
              <span className="text-lg">${estimate.bags.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Ready-Mix选项 */}
        <div
          className={`
            p-4 rounded-lg border-2 transition-all
            ${
              !bagsCheaper
                ? 'border-green-500 bg-green-50 ring-2 ring-green-200'
                : 'border-gray-200 bg-gray-50'
            }
          `}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🚚</span>
            <h4 className="font-semibold text-gray-900">Ready-Mix Truck</h4>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Materials + Delivery:</span>
              <span className="font-medium">${estimate.readyMix.material.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Your Time ({estimate.readyMix.laborTime.toFixed(1)}h):</span>
              <span className="font-medium">
                ${(estimate.readyMix.total - estimate.readyMix.material).toFixed(2)}
              </span>
            </div>
            <div className="border-t border-gray-300 pt-2 flex justify-between font-bold">
              <span>Total:</span>
              <span className="text-lg">${estimate.readyMix.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 节省提示 */}
      <div
        className={`
          p-3 rounded-lg text-center font-medium
          ${
            bagsCheaper
              ? 'bg-blue-50 text-blue-900 border border-blue-200'
              : 'bg-green-50 text-green-900 border border-green-200'
          }
        `}
      >
        {bagsCheaper ? (
          <span>📦 Bags cost ${absSavings.toFixed(2)} less</span>
        ) : (
          <span>💰 Save ${absSavings.toFixed(2)} with Ready-Mix</span>
        )}
      </div>

      {/* 免责声明 */}
      <p className="text-xs text-gray-500 text-center mt-3">
        *Estimates based on typical pricing. Actual costs may vary by location.
      </p>
    </div>
  );
}
