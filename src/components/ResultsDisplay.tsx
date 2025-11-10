'use client';

// 结果展示组件

import React, { useState } from 'react';
import { CalculationResult } from '@/lib/concrete-types';

interface Props {
  result: CalculationResult | null;
}

export default function ResultsDisplay({ result }: Props) {
  const [selectedBagSize, setSelectedBagSize] = useState<80 | 60 | 40>(80);

  if (!result) return null;

  const bagSizes = [
    { size: 80, bags: result.bags80lb, label: '80lb' },
    { size: 60, bags: result.bags60lb, label: '60lb' },
    { size: 40, bags: result.bags40lb, label: '40lb' },
  ];

  const selectedBags = bagSizes.find(b => b.size === selectedBagSize)!;
  const totalWeight = selectedBags.bags * selectedBagSize;

  // 重量类比 - 会话讨论的关键UX改进
  const getWeightAnalogy = (weight: number) => {
    const cars = Math.round(weight / 3000); // Honda Civic ≈ 3000 lbs
    const people = Math.round(weight / 180); // Average person ≈ 180 lbs
    const pickupTrucks = Math.round(weight / 5000); // Pickup truck ≈ 5000 lbs

    if (weight < 1000) {
      return `That's like ${people} average people`;
    } else if (weight < 3000) {
      return `That's like ${people} people, or a small car`;
    } else if (weight < 6000) {
      return `That's like ${cars} Honda Civics`;
    } else if (weight < 10000) {
      return `That's like ${cars} cars or ${people} people!`;
    } else {
      return `That's like ${pickupTrucks} pickup trucks!`;
    }
  };

  // 运输次数估算
  const getTransportInfo = (weight: number) => {
    const wheelbarrowTrips = Math.ceil(weight / 500); // 500 lbs per wheelbarrow load
    const pickupLoads = Math.ceil(weight / 2000); // 2000 lbs per pickup load

    return { wheelbarrowTrips, pickupLoads };
  };

  const transportInfo = getTransportInfo(totalWeight);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <span>📊</span>
          <span>You Need</span>
        </h2>
      </div>

      {/* Body */}
      <div className="p-6 space-y-6">
        {/* 主结果 */}
        <div className="text-center">
          <div className="text-5xl font-bold text-gray-900 mb-2">
            {result.volumeWithWaste.toFixed(2)}
          </div>
          <div className="text-xl text-gray-600 mb-4">cubic yards of concrete</div>

          {/* 其他单位 */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span>{result.volumeCubicFeet.toFixed(1)} cubic feet</span>
            <span>•</span>
            <span>{result.volumeCubicMeters.toFixed(2)} cubic meters</span>
          </div>
        </div>

        {/* 浪费信息 */}
        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
          <p className="text-sm text-yellow-900">
            Includes <strong>{result.wastePercentage}%</strong> safety margin for waste and spillage
          </p>
        </div>

        {/* 袋数部分 */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            In Bags:
          </h3>

          {/* 袋规格选择器 */}
          <div className="flex gap-2 mb-4">
            {bagSizes.map((bagSize) => (
              <button
                key={bagSize.size}
                onClick={() => setSelectedBagSize(bagSize.size as 80 | 60 | 40)}
                className={`
                  flex-1 py-3 px-4 rounded-lg border-2 font-medium
                  transition-all duration-200
                  ${
                    selectedBagSize === bagSize.size
                      ? 'border-blue-500 bg-blue-50 text-blue-900'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                <div className="text-xl font-bold">{bagSize.bags}</div>
                <div className="text-xs">{bagSize.label} bags</div>
              </button>
            ))}
          </div>

          {/* 选中袋规格的详情 */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700 font-medium">Bag Size:</span>
              <span className="text-gray-900 font-bold">{selectedBagSize}lb</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700 font-medium">Number of Bags:</span>
              <span className="text-gray-900 font-bold">{selectedBags.bags}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700 font-medium">Total Weight:</span>
              <span className="text-gray-900 font-bold">
                {totalWeight.toLocaleString()} lbs
              </span>
            </div>
          </div>
        </div>

        {/* 重量警告 - 增强的视觉反馈 */}
        {totalWeight > 1000 && (
          <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
            <div className="flex items-start gap-3">
              <span className="text-red-600 text-2xl mt-0.5">💪</span>
              <div className="flex-1">
                <div className="font-bold text-red-900 mb-1">
                  Physical Reality Check:
                </div>
                <div className="text-2xl font-bold text-red-600 mb-2">
                  {totalWeight.toLocaleString()} lbs total
                </div>

                {/* 重量类比 */}
                <div className="text-sm text-red-800 mb-3">
                  {getWeightAnalogy(totalWeight)}
                </div>

                {/* 运输信息 - 会话讨论强调的实用细节 */}
                <div className="bg-white rounded-lg p-3 border border-red-300">
                  <div className="text-xs font-semibold text-red-900 mb-2">
                    What this means for you:
                  </div>
                  <div className="space-y-1 text-xs text-gray-700">
                    <div className="flex items-center gap-2">
                      <span className="text-red-500">🏋️</span>
                      <span>~<strong>{transportInfo.wheelbarrowTrips}</strong> wheelbarrow trips from driveway to pour site</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-red-500">🚙</span>
                      <span>~<strong>{transportInfo.pickupLoads}</strong> pickup truck loads from store</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-red-500">⏱️</span>
                      <span><strong>{Math.ceil(selectedBags.bags * 0.2)}</strong> hours of mixing (@ 12 min/bag)</span>
                    </div>
                  </div>
                </div>

                {/* 友好建议 */}
                {totalWeight > 3000 && (
                  <div className="mt-3 text-xs text-red-700 italic">
                    💡 This is a lot of physical work. Consider ready-mix for your back!
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
