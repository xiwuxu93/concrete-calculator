// 混凝土计算器SVG形状组件

import React from 'react';

/**
 * 矩形/方形 SVG 图示 - 强调薄板特征（水平方向为主）
 */
export function RectangleSVG() {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-auto">
      {/* 薄板3D效果 - 强调宽大扁平 */}

      {/* 顶面（很大的矩形，强调水平方向） */}
      <path
        d="M 40 60 L 70 40 L 210 40 L 180 60 Z"
        fill="none"
        stroke="#000"
        strokeWidth="2.5"
      />

      {/* 前面（很薄的高度） */}
      <rect
        x="40"
        y="60"
        width="140"
        height="25"
        fill="none"
        stroke="#000"
        strokeWidth="2.5"
      />

      {/* 右侧面（很薄，强调这是板状） */}
      <path
        d="M 180 60 L 210 40 L 210 65 L 180 85 Z"
        fill="none"
        stroke="#000"
        strokeWidth="2.5"
      />

      {/* 虚线辅助 */}
      <line x1="70" y1="40" x2="70" y2="65" stroke="#000" strokeWidth="1" strokeDasharray="4 2" />

      {/* Length 标注（顶部，强调这是主要维度） */}
      <text
        x="140"
        y="28"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="15"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Length
      </text>

      {/* Width 标注 */}
      <text
        x="110"
        y="75"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="15"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Width
      </text>

      {/* Depth 标注（很小，强调薄） - 向内移动避免裁切 */}
      <text
        x="40"
        y="75"
        textAnchor="end"
        fill="#4169E1"
        fontSize="14"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Depth
      </text>
      <line x1="47" y1="60" x2="47" y2="85" stroke="#4169E1" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * 圆形 SVG 图示 - 强调薄板特征（侧视图，像薄饼）
 */
export function CircleSVG() {
  return (
    <svg viewBox="0 0 240 150" className="w-full h-auto">
      {/* 顶部椭圆（3D效果） */}
      <ellipse
        cx="130"
        cy="50"
        rx="75"
        ry="22"
        fill="none"
        stroke="#000"
        strokeWidth="2.5"
      />

      {/* 侧壁（很矮，强调这是薄板） */}
      <line x1="55" y1="50" x2="55" y2="70" stroke="#000" strokeWidth="2.5" />
      <line x1="205" y1="50" x2="205" y2="70" stroke="#000" strokeWidth="2.5" />

      {/* 底部椭圆弧（下半部分，使用path绘制精确的椭圆弧） */}
      <path
        d="M 55 70 A 75 22 0 0 0 205 70"
        fill="none"
        stroke="#000"
        strokeWidth="2.5"
      />

      {/* Diameter 标注线（虚线横跨直径） */}
      <line
        x1="55"
        y1="50"
        x2="205"
        y2="50"
        stroke="#000"
        strokeWidth="1.5"
        strokeDasharray="5 3"
      />
      <line x1="55" y1="47" x2="55" y2="53" stroke="#000" strokeWidth="1.5" />
      <line x1="205" y1="47" x2="205" y2="53" stroke="#000" strokeWidth="1.5" />

      {/* Diameter 标注文字 */}
      <text
        x="130"
        y="32"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="16"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Diameter
      </text>

      {/* Depth 标注（左侧，强调薄） - 向内移动避免裁切 */}
      <line x1="52" y1="50" x2="52" y2="70" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="49" y1="50" x2="55" y2="50" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="49" y1="70" x2="55" y2="70" stroke="#4169E1" strokeWidth="1.5" />
      <text
        x="44"
        y="63"
        textAnchor="end"
        fill="#4169E1"
        fontSize="15"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Depth
      </text>
    </svg>
  );
}

/**
 * 圆柱 SVG 图示 - 强调柱状特征（高瘦的垂直柱）
 */
export function RoundColumnSVG() {
  return (
    <svg viewBox="0 0 200 220" className="w-full h-auto">
      {/* 顶部椭圆（小直径） */}
      <ellipse
        cx="100"
        cy="40"
        rx="35"
        ry="10"
        fill="none"
        stroke="#000"
        strokeWidth="2.5"
      />

      {/* 侧面（很高，强调垂直方向） */}
      <line x1="65" y1="40" x2="65" y2="170" stroke="#000" strokeWidth="2.5" />
      <line x1="135" y1="40" x2="135" y2="170" stroke="#000" strokeWidth="2.5" />

      {/* 底部椭圆 */}
      <ellipse
        cx="100"
        cy="170"
        rx="35"
        ry="10"
        fill="none"
        stroke="#000"
        strokeWidth="2.5"
      />

      {/* 中间虚线辅助（强调高度） */}
      <line x1="100" y1="50" x2="100" y2="160" stroke="#000" strokeWidth="1" strokeDasharray="4 2" />

      {/* d 标注（直径 - 小） */}
      <text
        x="100"
        y="25"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="15"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        d
      </text>

      {/* h 标注（高度 - 主要维度） */}
      <text
        x="45"
        y="110"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="16"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        h
      </text>
      <line x1="52" y1="40" x2="52" y2="170" stroke="#4169E1" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * 方柱 SVG 图示 - 强调柱状特征（高瘦的垂直柱）
 */
export function SquareColumnSVG() {
  return (
    <svg viewBox="0 0 200 230" className="w-full h-auto">
      {/* 主方柱（前面 - 高瘦的矩形） */}
      <rect
        x="70"
        y="50"
        width="60"
        height="140"
        fill="none"
        stroke="#000"
        strokeWidth="2.5"
      />

      {/* 顶部（3D效果 - 小的正方形） */}
      <path
        d="M 70 50 L 85 35 L 145 35 L 130 50 Z"
        fill="none"
        stroke="#000"
        strokeWidth="2.5"
      />

      {/* 右侧面（3D效果 - 窄长的侧面） */}
      <path
        d="M 130 50 L 145 35 L 145 175 L 130 190 Z"
        fill="none"
        stroke="#000"
        strokeWidth="2.5"
      />

      {/* 虚线辅助 */}
      <line x1="85" y1="35" x2="85" y2="175" stroke="#000" strokeWidth="1" strokeDasharray="4 2" />
      <line x1="85" y1="175" x2="70" y2="190" stroke="#000" strokeWidth="1" strokeDasharray="4 2" />

      {/* H 标注（高度 - 主要维度） - 向内移动避免裁切 */}
      <text
        x="58"
        y="125"
        textAnchor="end"
        fill="#4169E1"
        fontSize="16"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        H
      </text>
      <line x1="66" y1="50" x2="66" y2="190" stroke="#4169E1" strokeWidth="1.5" />

      {/* L 标注（小） */}
      <text
        x="107"
        y="25"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="14"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        L
      </text>

      {/* W 标注（小） */}
      <text
        x="100"
        y="70"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="14"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        W
      </text>
    </svg>
  );
}

/**
 * 楼梯 SVG 图示 - 简洁侧视图（参考calculator.net）
 */
export function StairsSVG() {
  return (
    <svg viewBox="0 0 320 200" className="w-full h-auto">
      {/* 3D 透视：使用后移偏移量形成远端轮廓（dx=22, dy=-14） */}
      {/* 平台（近端顶部） */}
      <rect x="40" y="40" width="50" height="10" fill="none" stroke="#000" strokeWidth="2" />
      {/* 平台（远端顶部） */}
      <polygon points="62,26 112,26 112,36 62,36" fill="none" stroke="#000" strokeWidth="2" />
      {/* 平台连线 */}
      <line x1="40" y1="40" x2="62" y2="26" stroke="#000" strokeWidth="2" />
      <line x1="90" y1="40" x2="112" y2="26" stroke="#000" strokeWidth="2" />

      {/* 楼梯主体（近端侧视轮廓） - 5个台阶 */}
      <path
        d="M 90 50
           L 115 50 L 115 70
           L 140 70 L 140 90
           L 165 90 L 165 110
           L 190 110 L 190 130
           L 215 130 L 215 155
           L 40 155 L 40 50 Z"
        fill="none"
        stroke="#000"
        strokeWidth="2"
      />

      {/* 顶部踏步折线（近端与远端），形成“厚度”感 */}
      <polyline points="90,50 115,50 140,70 165,90 190,110 215,130" fill="none" stroke="#000" strokeWidth="2" />
      <polyline points="112,36 137,36 162,56 187,76 212,96 237,116" fill="none" stroke="#000" strokeWidth="2" />
      {/* 端点连线（近端→远端） */}
      <line x1="90" y1="50" x2="112" y2="36" stroke="#000" strokeWidth="2" />
      <line x1="115" y1="50" x2="137" y2="36" stroke="#000" strokeWidth="2" />
      <line x1="140" y1="70" x2="162" y2="56" stroke="#000" strokeWidth="2" />
      <line x1="165" y1="90" x2="187" y2="76" stroke="#000" strokeWidth="2" />
      <line x1="190" y1="110" x2="212" y2="96" stroke="#000" strokeWidth="2" />
      <line x1="215" y1="130" x2="237" y2="116" stroke="#000" strokeWidth="2" />
      {/* 背面底边（虚线表示被遮挡） */}
      <line x1="40" y1="155" x2="62" y2="141" stroke="#000" strokeWidth="2" strokeDasharray="4 2" />
      {/* 平台背面虚线（增强透视感） */}
      <line x1="62" y1="36" x2="90" y2="36" stroke="#000" strokeWidth="1.5" strokeDasharray="4 2" />

      {/* 台阶编号（近端） */}
      <text x="102" y="65" fill="#000" fontSize="12" fontWeight="500" fontFamily="Arial">5</text>
      <text x="127" y="85" fill="#000" fontSize="12" fontWeight="500" fontFamily="Arial">4</text>
      <text x="152" y="105" fill="#000" fontSize="12" fontWeight="500" fontFamily="Arial">3</text>
      <text x="177" y="125" fill="#000" fontSize="12" fontWeight="500" fontFamily="Arial">2</text>
      <text x="202" y="145" fill="#000" fontSize="12" fontWeight="500" fontFamily="Arial">1</text>

      {/* Platform Depth 标注 - 与原一致（已右移防裁切） */}
      <line x1="48" y1="30" x2="98" y2="30" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="48" y1="27" x2="48" y2="33" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="98" y1="27" x2="98" y2="33" stroke="#4169E1" strokeWidth="1.5" />
      <text
        x="73"
        y="22"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="13"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Platform Depth
      </text>

      {/* Run 标注（踏步深度） */}
      <line x1="140" y1="87" x2="165" y2="87" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="140" y1="84" x2="140" y2="90" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="165" y1="84" x2="165" y2="90" stroke="#4169E1" strokeWidth="1.5" />
      <text
        x="152"
        y="80"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="13"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Run
      </text>

      {/* Rise 标注（台阶高度） */}
      <line x1="230" y1="110" x2="230" y2="130" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="227" y1="110" x2="233" y2="110" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="227" y1="130" x2="233" y2="130" stroke="#4169E1" strokeWidth="1.5" />
      <text
        x="245"
        y="123"
        textAnchor="start"
        fill="#4169E1"
        fontSize="13"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Rise
      </text>

      {/* Width 标注（底部） */}
      <line x1="40" y1="167" x2="215" y2="167" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="40" y1="164" x2="40" y2="170" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="215" y1="164" x2="215" y2="170" stroke="#4169E1" strokeWidth="1.5" />
      <text
        x="127"
        y="178"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="13"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Width
      </text>
    </svg>
  );
}

/**
 * 路缘和排水沟 SVG 图示 - 3D透视图（显示长度延伸）
 */
export function CurbGutterSVG() {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-auto">
      {/* 3D 透视：在前端剖面基础上做后移偏移（dx=22, dy=-14） */}
      {/* 前端剖面 */}
      <rect x="60" y="50" width="100" height="8" fill="none" stroke="#000" strokeWidth="2" />
      <rect x="60" y="58" width="20" height="50" fill="none" stroke="#000" strokeWidth="2" />
      <polygon points="80,58 160,58 160,88" fill="none" stroke="#000" strokeWidth="2" />

      {/* 远端轮廓 */}
      <polygon points="82,36 182,36 182,44 82,44" fill="none" stroke="#000" strokeWidth="2" />
      <rect x="82" y="44" width="20" height="50" fill="none" stroke="#000" strokeWidth="2" />
      <polygon points="102,44 182,44 182,74" fill="none" stroke="#000" strokeWidth="2" />

      {/* 连接近远端形成 3D 效果 */}
      <line x1="60" y1="50" x2="82" y2="36" stroke="#000" strokeWidth="2" />
      <line x1="160" y1="50" x2="182" y2="36" stroke="#000" strokeWidth="2" />
      <line x1="60" y1="58" x2="82" y2="44" stroke="#000" strokeWidth="2" />
      <line x1="80" y1="58" x2="102" y2="44" stroke="#000" strokeWidth="2" />
      <line x1="160" y1="58" x2="182" y2="44" stroke="#000" strokeWidth="2" />
      <line x1="160" y1="88" x2="182" y2="74" stroke="#000" strokeWidth="2" />

      {/* 内部遮挡的结构线（虚线，参考示意） */}
      <line x1="60" y1="50" x2="182" y2="44" stroke="#000" strokeWidth="1.5" strokeDasharray="4 2" />
      <line x1="82" y1="36" x2="160" y2="58" stroke="#000" strokeWidth="1.5" strokeDasharray="4 2" />
      <line x1="82" y1="44" x2="160" y2="88" stroke="#000" strokeWidth="1.5" strokeDasharray="4 2" />

      {/* 地面基准线（细虚线） */}
      <line x1="50" y1="108" x2="170" y2="108" stroke="#000" strokeWidth="1" strokeDasharray="4 2" />

      {/* Flag Thickness 标注 - 向内移动避免裁切 */}
      <line x1="56" y1="50" x2="56" y2="58" stroke="#4169E1" strokeWidth="1.5" />
      <text
        x="50"
        y="56"
        textAnchor="end"
        fill="#4169E1"
        fontSize="12"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Flag
      </text>

      {/* Curb Height 标注 - 向内移动避免裁切 */}
      <line x1="56" y1="58" x2="56" y2="108" stroke="#4169E1" strokeWidth="1.5" />
      <text
        x="44"
        y="88"
        textAnchor="end"
        fill="#4169E1"
        fontSize="13"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Curb H
      </text>

      {/* Curb Width 标注（底部） */}
      <line x1="60" y1="120" x2="80" y2="120" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="60" y1="117" x2="60" y2="123" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="80" y1="117" x2="80" y2="123" stroke="#4169E1" strokeWidth="1.5" />
      <text
        x="70"
        y="135"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="12"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Curb W
      </text>

      {/* Gutter Width 标注 */}
      <line x1="80" y1="125" x2="160" y2="125" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="80" y1="122" x2="80" y2="128" stroke="#4169E1" strokeWidth="1.5" />
      <line x1="160" y1="122" x2="160" y2="128" stroke="#4169E1" strokeWidth="1.5" />
      <text
        x="120"
        y="140"
        textAnchor="middle"
        fill="#4169E1"
        fontSize="12"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Gutter W
      </text>

      {/* Gutter Depth 标注 */}
      <line x1="175" y1="58" x2="175" y2="88" stroke="#4169E1" strokeWidth="1.5" />
      <text
        x="188"
        y="76"
        textAnchor="start"
        fill="#4169E1"
        fontSize="13"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Depth
      </text>

      {/* Length 标注（延伸方向提示） */}
      <text
        x="230"
        y="26"
        textAnchor="start"
        fill="#4169E1"
        fontSize="13"
        fontWeight="bold"
        fontFamily="Arial, sans-serif"
      >
        Length →
      </text>
      <line x1="200" y1="30" x2="230" y2="24" stroke="#4169E1" strokeWidth="1.5" />
    </svg>
  );
}
