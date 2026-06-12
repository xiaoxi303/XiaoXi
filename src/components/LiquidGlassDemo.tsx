"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Code2, 
  Paintbrush, 
  Sun, 
  Moon, 
  ArrowRight, 
  Sliders, 
  Info, 
  Zap,
  RefreshCw
} from "lucide-react";
import LiquidFilter from "./LiquidFilter";

export const LiquidGlassDemo = () => {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  
  // Dynamic Liquid Filter configurations
  const [blur, setBlur] = useState<number>(14);
  const [sharpness, setSharpness] = useState<number>(24);
  const [threshold, setThreshold] = useState<number>(-10);
  
  // Custom resets for filter
  const resetFilter = () => {
    setBlur(14);
    setSharpness(24);
    setThreshold(-10);
  };

  // Apply theme to document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-start py-20 px-4 overflow-hidden transition-colors duration-500 bg-[#fbfbfd] dark:bg-[#030303] text-neutral-900 dark:text-neutral-100">
      
      {/* Global SVG Liquid Filter Injector utilizing live state */}
      <LiquidFilter 
        id="liquid-goo" 
        stdDeviation={blur} 
        sharpness={sharpness} 
        threshold={threshold} 
      />

      {/* Floating Animated Background Orbs (Mesh Gradient + Framer Motion) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Animated Orb 1 - Cyan/Blue */}
        <motion.div
          animate={{
            x: [0, 90, -50, 0],
            y: [0, -110, 70, 0],
            scale: [1, 1.25, 0.85, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[10%] left-[15%] w-[400px] h-[400px] rounded-full bg-blue-400/25 dark:bg-blue-600/15 blur-[90px]"
        />
        {/* Animated Orb 2 - Pink/Red */}
        <motion.div
          animate={{
            x: [0, -80, 60, 0],
            y: [0, 90, -80, 0],
            scale: [1, 0.9, 1.2, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[15%] right-[10%] w-[450px] h-[450px] rounded-full bg-pink-400/20 dark:bg-pink-600/12 blur-[100px]"
        />
        {/* Animated Orb 3 - Purple/Lavender */}
        <motion.div
          animate={{
            x: [0, 50, -60, 0],
            y: [0, 70, -50, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[40%] left-[40%] w-[350px] h-[350px] rounded-full bg-purple-400/20 dark:bg-purple-600/12 blur-[80px]"
        />
        
        {/* Subtle grid mesh pattern overlays */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:16px_28px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center gap-12">
        
        {/* Title Section */}
        <div className="text-center space-y-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-neutral-200/50 dark:bg-neutral-800/40 text-neutral-800 dark:text-neutral-200 border border-neutral-300/30 dark:border-neutral-700/25 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
            Liquid Glass UI System
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
          >
            <span className="bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-500 dark:from-white dark:via-neutral-200 dark:to-neutral-500 bg-clip-text text-transparent">
              Liquid Glass Design
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-md md:text-lg text-neutral-600 dark:text-neutral-400 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Explore fluid organic fusion, physical glass refraction, and specular edge reflections. Fully customizable using Next.js 15, Tailwind v4, and Framer Motion.
          </motion.p>
        </div>

        {/* Dashboard Panels Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column 1: Configurator Controls Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-3xl p-6 glass-panel dark:glass-panel-dark flex flex-col justify-between"
          >
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-blue-500" />
                  <h3 className="text-lg font-bold tracking-tight">滤镜参数调节</h3>
                </div>
                <button 
                  onClick={resetFilter} 
                  title="重置参数"
                  className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-white transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs text-neutral-500 dark:text-neutral-400 border-b border-black/5 dark:border-white/5 pb-4">
                调整 SVG 矩阵参数以改变粘性小球在融合时的流动张力、边界清晰度及融合阀值。
              </div>

              {/* Sliders */}
              <div className="space-y-5">
                {/* 1. Blur Radius */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-neutral-700 dark:text-neutral-300">模糊半径 (Blur)</span>
                    <span className="font-mono text-blue-500">{blur}px</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="28"
                    step="1"
                    value={blur}
                    onChange={(e) => setBlur(Number(e.target.value))}
                    className="w-full h-1 bg-black/10 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="text-[10px] text-neutral-400 leading-snug">
                    `stdDeviation`：控制小球开始相互融合的感应范围。
                  </div>
                </div>

                {/* 2. Contrast/Sharpness */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-neutral-700 dark:text-neutral-300">边缘锐度 (Contrast)</span>
                    <span className="font-mono text-purple-500">{sharpness}</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="45"
                    step="1"
                    value={sharpness}
                    onChange={(e) => setSharpness(Number(e.target.value))}
                    className="w-full h-1 bg-black/10 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                  <div className="text-[10px] text-neutral-400 leading-snug">
                    `feColorMatrix` Alpha倍率：增加此值可消除模糊边缘，使其变得锐利。
                  </div>
                </div>

                {/* 3. Alpha Shift / Threshold */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-neutral-700 dark:text-neutral-300">融合阀值 (Threshold)</span>
                    <span className="font-mono text-pink-500">{threshold}</span>
                  </div>
                  <input
                    type="range"
                    min="-25"
                    max="0"
                    step="1"
                    value={threshold}
                    onChange={(e) => setThreshold(Number(e.target.value))}
                    className="w-full h-1 bg-black/10 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  />
                  <div className="text-[10px] text-neutral-400 leading-snug">
                    `feColorMatrix` Alpha偏移：负值越深，液态流体边缘越窄、粘连越细。
                  </div>
                </div>
              </div>
            </div>

            {/* Embed Code Display */}
            <div className="mt-8 pt-4 border-t border-black/5 dark:border-white/5 space-y-2">
              <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">实时渲染矩阵数据</span>
              <pre className="bg-black/10 dark:bg-black/35 p-3 rounded-xl font-mono text-[10px] text-neutral-600 dark:text-neutral-300 overflow-x-auto">
{`matrix: [
  0 0 0 ${sharpness} ${threshold}
]`}
              </pre>
            </div>
          </motion.div>

          {/* Column 2 & 3: Interactive Sandbox (Playground) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-2 rounded-3xl p-6 glass-panel dark:glass-panel-dark flex flex-col justify-between min-h-[420px]"
          >
            <div className="mb-4 space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Paintbrush className="w-5 h-5 text-purple-500" />
                  <h3 className="text-lg font-bold tracking-tight">液态物理沙盒 (Liquid Physical Sandbox)</h3>
                </div>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 bg-black/5 dark:bg-white/5 px-2 py-1 rounded-md">
                  支持多点拖拽
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                拖拽不同颜色的小球相互碰撞，您会发现它们呈现类似水滴、油滴的有机融合和剥离效果。
              </p>
            </div>

            {/* Sandbox Container (Acts as the liquid workspace) */}
            <div className="relative flex-1 bg-black/[0.03] dark:bg-black/40 rounded-2xl overflow-hidden border border-black/5 dark:border-white/5 flex items-center justify-center min-h-[280px]">
              
              {/* Applies the filter-liquid utility class configured in globals.css */}
              <div className="absolute inset-0 filter-liquid flex items-center justify-center">
                
                {/* Center Core Anchor */}
                <motion.div
                  animate={{
                    scale: [1, 1.05, 0.95, 1],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 opacity-90 shadow-[0_0_30px_rgba(79,70,229,0.4)] flex items-center justify-center text-white text-xs font-bold"
                >
                  Core
                </motion.div>

                {/* Bubble 1 (Blue Fluid) */}
                <motion.div
                  drag
                  dragElastic={0.1}
                  dragConstraints={{ top: -120, bottom: 120, left: -220, right: 220 }}
                  whileDrag={{ scale: 1.15 }}
                  className="w-16 h-16 rounded-full bg-blue-500 cursor-grab active:cursor-grabbing flex items-center justify-center text-white text-xs font-bold absolute shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                  style={{ x: -110, y: -40 }}
                >
                  Drag
                </motion.div>

                {/* Bubble 2 (Purple Fluid - FIXED malformed Tailwind shadow class) */}
                <motion.div
                  drag
                  dragElastic={0.1}
                  dragConstraints={{ top: -120, bottom: 120, left: -220, right: 220 }}
                  whileDrag={{ scale: 1.15 }}
                  className="w-16 h-16 rounded-full bg-purple-500 cursor-grab active:cursor-grabbing flex items-center justify-center text-white text-xs font-bold absolute shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                  style={{ x: 110, y: 40 }}
                >
                  Fluid
                </motion.div>

                {/* Bubble 3 (Pink Fluid) */}
                <motion.div
                  drag
                  dragElastic={0.1}
                  dragConstraints={{ top: -120, bottom: 120, left: -220, right: 220 }}
                  whileDrag={{ scale: 1.15 }}
                  className="w-14 h-14 rounded-full bg-pink-500 cursor-grab active:cursor-grabbing flex items-center justify-center text-white text-xs font-bold absolute shadow-[0_0_20px_rgba(236,72,153,0.5)]"
                  style={{ x: 0, y: 100 }}
                >
                  Goo
                </motion.div>

                {/* Small ambient orbiting droplets to enrich the liquid feeling */}
                <motion.div
                  animate={{
                    x: [-40, 40, -40],
                    y: [-80, -90, -80],
                  }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-8 h-8 rounded-full bg-indigo-500 absolute"
                />

                <motion.div
                  animate={{
                    x: [80, -80, 80],
                    y: [90, 80, 90],
                  }}
                  transition={{
                    duration: 16,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-7 h-7 rounded-full bg-pink-400 absolute"
                />

              </div>
              
              {/* Refraction Glass Highlight Glare on Sandbox Overlay */}
              <div className="absolute inset-0 pointer-events-none border border-white/10 rounded-2xl bg-gradient-to-tr from-white/0 via-white/[0.02] to-white/[0.05]" />
            </div>
          </motion.div>

        </div>

        {/* Feature Highlights Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          
          {/* Card 1: Frosted Backdrop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="group p-6 rounded-3xl glass-panel dark:glass-panel-dark glass-hover-glow dark:glass-hover-glow-dark flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                <Info className="w-5 h-5" />
              </div>
              <h4 className="text-md font-bold tracking-tight">1. 折射磨砂玻璃</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                利用 `backdrop-blur(24px)` 配合 `saturate(190%)`，能精准捕获底层鲜艳的流体背景色，使其折射出柔和饱满的晕染效果，模拟真实有机玻璃的材质感。
              </p>
            </div>
            <span className="text-[10px] font-mono text-blue-500/80 mt-4 block">backdrop-filter: blur(24px) saturate(190%)</span>
          </motion.div>

          {/* Card 2: Specular Reflections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="group p-6 rounded-3xl glass-panel dark:glass-panel-dark glass-hover-glow dark:glass-hover-glow-dark flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
                <Code2 className="w-5 h-5" />
              </div>
              <h4 className="text-md font-bold tracking-tight">2. 物理边缘高光</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                完美的“Liquid Glass”需要内阴影（Inset Shadow）塑造厚度。我们在顶部加入了白色高光，在底部添加了微弱暗光，产生极致细腻的边缘物理倒角。
              </p>
            </div>
            <span className="text-[10px] font-mono text-purple-500/80 mt-4 block">inset 0 1.5px 1.5px 0 rgba(255,255,255,0.6)</span>
          </motion.div>

          {/* Card 3: Liquid Fusion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="group p-6 rounded-3xl glass-panel dark:glass-panel-dark glass-hover-glow dark:glass-hover-glow-dark flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-500">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="text-md font-bold tracking-tight">3. 液态融合滤镜</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                当小球相互重叠时，高斯模糊使透明度通道结合，接着通过颜色矩阵对 Alpha 通道施加高对比度，最终使融合的部分重构出平滑水滴般的流动连结。
              </p>
            </div>
            <span className="text-[10px] font-mono text-pink-500/80 mt-4 block">feGaussianBlur & feColorMatrix</span>
          </motion.div>

        </div>

        {/* Floating Settings Tool (Liquid Glass Capsule for controls) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex items-center gap-4 px-4 py-2.5 rounded-full glass-capsule dark:glass-capsule-dark border border-white/20 shadow-lg"
        >
          <span className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
            外观样式：{theme === "light" ? "亮色液态白" : "暗色极客黑"}
          </span>
          <div className="w-px h-4 bg-neutral-300 dark:bg-neutral-800" />
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-200/60 dark:bg-neutral-800/60 hover:bg-neutral-300 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 transition-colors focus:outline-none"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </motion.div>

      </div>
    </div>
  );
};

export default LiquidGlassDemo;
