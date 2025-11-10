'use client';

// 智能推荐组件

import React, { useState } from 'react';
import { CalculationResult } from '@/lib/concrete-types';
import CostComparison from './CostComparison';

interface Props {
  result: CalculationResult;
}

export default function SmartRecommendation({ result }: Props) {
  const [showCostComparison, setShowCostComparison] = useState(false);

  // 根据推荐类型设置样式
  const getHeaderStyles = () => {
    switch (result.recommendation) {
      case 'bags-recommended':
        return {
          gradient: 'from-green-500 to-green-600',
          icon: '✅',
          title: 'Bags Are Perfect for This',
        };
      case 'either-works':
        return {
          gradient: 'from-yellow-500 to-yellow-600',
          icon: '⚖️',
          title: 'Either Option Works',
        };
      case 'ready-mix-suggested':
        return {
          gradient: 'from-orange-500 to-orange-600',
          icon: '🚚',
          title: 'Consider Ready-Mix',
        };
      case 'ready-mix-strongly':
        return {
          gradient: 'from-red-500 to-red-600',
          icon: '🚨',
          title: 'Ready-Mix Strongly Recommended',
        };
    }
  };

  const headerStyles = getHeaderStyles();

  // 决策卡片数据
  const bagsAdvantages = [
    'No minimum order - buy only what you need',
    'Work at your own pace over multiple days',
    'Easy to transport in a regular vehicle',
    'No scheduling hassles or delivery fees',
  ];

  const readyMixAdvantages = [
    'Professional consistent mix quality',
    'One continuous pour - no cold joints',
    'Saves hours of manual labor',
    'Guaranteed on-time delivery',
  ];

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className={`bg-gradient-to-r ${headerStyles.gradient} text-white p-6`}>
        <div className="flex items-center gap-3">
          <span className="text-4xl">{headerStyles.icon}</span>
          <h2 className="text-2xl font-bold">{headerStyles.title}</h2>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 space-y-6">
        {/* 视觉化项目规模指示器 */}
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 text-center">
            Your Project Size: <span className="text-xl text-gray-900">{result.volumeWithWaste.toFixed(2)} yd³</span>
          </h3>

          {/* 进度条 */}
          <div className="relative h-12 bg-gradient-to-r from-green-200 via-yellow-200 via-orange-200 to-red-200 rounded-lg overflow-hidden border-2 border-gray-300">
            {/* 区域标签 */}
            <div className="absolute inset-0 flex text-xs font-medium">
              <div className="flex-1 flex items-center justify-center text-green-900 px-1">
                <span className="hidden sm:inline">Bags</span>
                <span className="sm:hidden">📦</span>
              </div>
              <div className="flex-1 flex items-center justify-center text-yellow-900 px-1">
                <span className="hidden sm:inline">Either</span>
                <span className="sm:hidden">⚖️</span>
              </div>
              <div className="flex-1 flex items-center justify-center text-orange-900 px-1">
                <span className="hidden sm:inline">Consider Truck</span>
                <span className="sm:hidden">🚚</span>
              </div>
              <div className="flex-1 flex items-center justify-center text-red-900 px-1">
                <span className="hidden sm:inline">Need Truck</span>
                <span className="sm:hidden">🚨</span>
              </div>
            </div>

            {/* 位置指示器 */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-gray-900 shadow-lg transition-all duration-300"
              style={{
                left: `${Math.min(100, (result.volumeWithWaste / 3) * 100)}%`,
              }}
            >
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-gray-900" />
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-gray-900" />
            </div>
          </div>

          {/* 刻度标记 */}
          <div className="flex justify-between text-xs text-gray-600 mt-1 px-1">
            <span>0</span>
            <span>0.5</span>
            <span>1.0</span>
            <span>2.0</span>
            <span>3.0+</span>
          </div>
        </div>

        {/* 快速推荐理由 */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Why this recommendation:</h3>
          <ul className="space-y-2">
            {result.recommendationReasons.map((reason, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                <span className="text-gray-700">{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 详细场景对比 - 会话讨论的核心差异化功能 */}
        <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200">
          <h4 className="font-bold text-gray-900 mb-4 text-center">
            What Each Option Really Means:
          </h4>

          <div className="grid md:grid-cols-2 gap-4">
            {/* IF YOU USE BAGS */}
            <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📦</span>
                <h5 className="font-bold text-blue-900">IF YOU USE BAGS:</h5>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold min-w-[20px]">•</span>
                  <span>Buy <strong>{result.bags80lb} bags</strong> (80 lb each)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold min-w-[20px]">•</span>
                  <span>Total weight to move: <strong>{result.totalWeight.toLocaleString()} lbs</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold min-w-[20px]">•</span>
                  <span>Mixing time: <strong>~{Math.ceil(result.bags80lb * 0.2)} hours</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold min-w-[20px]">•</span>
                  <span>Risk: uneven mix, cold joints</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold min-w-[20px]">•</span>
                  <span>Cost: <strong>${result.estimatedCost.bags.total.toFixed(0)}</strong></span>
                </li>
              </ul>
            </div>

            {/* IF YOU USE READY-MIX */}
            <div className="bg-green-50 rounded-lg p-4 border-2 border-green-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🚚</span>
                <h5 className="font-bold text-green-900">IF YOU USE READY-MIX:</h5>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold min-w-[20px]">•</span>
                  <span>Truck delivers & pours</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold min-w-[20px]">•</span>
                  <span>No heavy lifting required</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold min-w-[20px]">•</span>
                  <span>Pour time: <strong>15-20 minutes</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold min-w-[20px]">•</span>
                  <span>Consistent quality guaranteed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold min-w-[20px]">•</span>
                  <span>Cost: <strong>${result.estimatedCost.readyMix.total.toFixed(0)}</strong></span>
                </li>
              </ul>
            </div>
          </div>

          {/* 结论 */}
          <div className={`mt-4 p-3 rounded-lg text-center font-medium ${
            result.estimatedCost.savings > 0
              ? 'bg-green-100 text-green-900 border border-green-300'
              : 'bg-blue-100 text-blue-900 border border-blue-300'
          }`}>
            {result.estimatedCost.savings > 0 ? (
              <>
                ✓ Ready-Mix saves you <strong>${result.estimatedCost.savings.toFixed(0)}</strong> and{' '}
                <strong>{Math.ceil(result.bags80lb * 0.2 - 0.5)} hours</strong> of hard work!
              </>
            ) : (
              <>
                📦 Bags cost <strong>${Math.abs(result.estimatedCost.savings).toFixed(0)}</strong> less, but require{' '}
                <strong>{Math.ceil(result.bags80lb * 0.2)} hours</strong> of mixing
              </>
            )}
          </div>
        </div>

        {/* 成本对比按钮 */}
        <div>
          <button
            onClick={() => setShowCostComparison(!showCostComparison)}
            className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700
              font-medium rounded-lg transition-colors flex items-center justify-center gap-2 border border-gray-300"
          >
            <span>{showCostComparison ? '▼' : '▶'}</span>
            <span>{showCostComparison ? 'Hide' : 'Show'} Detailed Cost Breakdown</span>
          </button>
        </div>

        {/* 成本对比（可折叠） */}
        {showCostComparison && (
          <div className="animate-fadeIn">
            <CostComparison estimate={result.estimatedCost} />
          </div>
        )}

        {/* 决策卡片 */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-center">
            Make Your Decision:
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {/* Bags决策卡片 */}
            <div className="p-4 border-2 border-blue-200 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">📦</span>
                <h4 className="font-semibold text-gray-900">I'll Use Bags</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                {bagsAdvantages.map((advantage, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-blue-500 font-bold">✓</span>
                    <span>{advantage}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ready-Mix决策卡片 */}
            <div className="p-4 border-2 border-green-200 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🚚</span>
                <h4 className="font-semibold text-gray-900">I'll Call Ready-Mix</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-700">
                {readyMixAdvantages.map((advantage, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-green-500 font-bold">✓</span>
                    <span>{advantage}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
