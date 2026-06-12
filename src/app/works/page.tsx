"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Play, 
  Film, 
  Gamepad2, 
  Cpu, 
  ArrowLeft,
  Tv,
  Layers,
  Loader2,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import SpotlightCard from "@/components/SpotlightCard";
import WorkDetailModal from "@/components/WorkDetailModal";

// 1. Define strict TypeScript Interface for WorkItems
export type CreativeCategory = "AI作品" | "MG动画" | "TVC" | "信息流" | "游戏内容";

export interface WorkVideo {
  id: string;
  label: string;
  url: string;
  codec?: string;
}

export interface WorkItem {
  id: string;
  title: string;
  type: CreativeCategory;
  coverUrl: string;
  videoUrl?: string; // Kept for layout hover loops
  videos?: WorkVideo[]; // Array of detailed video streams for modal switcher
  description: string;
  tags: string[];
}

// 2. High-quality mockup data showcasing the five categories with multiple videos
const mockWorks: WorkItem[] = [
  {
    id: "1",
    title: "Aetherial Neural Synthesis - 数字无机流体",
    type: "AI作品",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41838-large.mp4",
    videos: [
      { id: "v1-1", label: "Aetherial 主概念流体 (01)", url: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41838-large.mp4" },
      { id: "v1-2", label: "神经网络漫反射通道 (02)", url: "https://assets.mixkit.co/videos/preview/mixkit-liquid-bubble-refractions-loop-41984-large.mp4" }
    ],
    description: "利用生成式 AI 神经网络与物理渲染器深度融合，探索数字生命在无机介质中的有机流动与形态演化。",
    tags: ["ComfyUI", "Stable Diffusion", "Midjourney", "Luma Dream Machine"]
  },
  {
    id: "2",
    title: "Chrono Glass - 奢华腕表概念 TVC",
    type: "TVC",
    coverUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-rotating-glass-cube-with-colorful-reflections-42352-large.mp4",
    videos: [
      { id: "v2-1", label: "腕表材质焦散光追 (01)", url: "https://assets.mixkit.co/videos/preview/mixkit-rotating-glass-cube-with-colorful-reflections-42352-large.mp4" },
      { id: "v2-2", label: "金属表带物理反射 (02)", url: "https://assets.mixkit.co/videos/preview/mixkit-flow-of-blue-and-purple-liquid-energy-41846-large.mp4" }
    ],
    description: "专为高端概念机械表打造的 TVC 宣传片，采用 3D 折射与焦散计算，还原玻璃倒角的物理高光反光。",
    tags: ["Cinema 4D", "Octane Render", "三维焦散", "卡地亚风格"]
  },
  {
    id: "3",
    title: "CosmoFlow - 粒子引力与流体排斥",
    type: "MG动画",
    coverUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-flow-of-blue-and-purple-liquid-energy-41846-large.mp4",
    videos: [
      { id: "v3-1", label: "宇宙流体形态动力学 (01)", url: "https://assets.mixkit.co/videos/preview/mixkit-flow-of-blue-and-purple-liquid-energy-41846-large.mp4" },
      { id: "v3-2", label: "粒子消解与斥力模拟 (02)", url: "https://assets.mixkit.co/videos/preview/mixkit-organic-shapes-moving-on-a-neon-background-43026-large.mp4" }
    ],
    description: "三维动力学粒子系统 MG 动画，探寻流体在无重力太空中的运动形态与排斥融合物理效果。",
    tags: ["Houdini", "After Effects", "MG动画", "X-Particles"]
  },
  {
    id: "4",
    title: "Cyber City Flow - 信息流引流宣发",
    type: "信息流",
    coverUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-organic-shapes-moving-on-a-neon-background-43026-large.mp4",
    videos: [
      { id: "v4-1", label: "信息流高饱和唤醒 (01)", url: "https://assets.mixkit.co/videos/preview/mixkit-organic-shapes-moving-on-a-neon-background-43026-large.mp4" },
      { id: "v4-2", label: "移动端快剪动态排版 (02)", url: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41838-large.mp4" }
    ],
    description: "针对移动端信息流广告调优的快节奏、高饱和短视频。前3秒极速视觉唤醒，助力广告高转化率展示。",
    tags: ["TikTok", "快剪", "达芬奇调色", "高点击创意"]
  },
  {
    id: "5",
    title: "Project Odyssey - 开放世界游戏概念CG",
    type: "游戏内容",
    coverUrl: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-liquid-bubble-refractions-loop-41984-large.mp4",
    videos: [
      { id: "v5-1", label: "UE5 概念片动态光照 (01)", url: "https://assets.mixkit.co/videos/preview/mixkit-liquid-bubble-refractions-loop-41984-large.mp4" },
      { id: "v5-2", label: "游戏动作引擎实机剪辑 (02)", url: "https://assets.mixkit.co/videos/preview/mixkit-rotating-glass-cube-with-colorful-reflections-42352-large.mp4" }
    ],
    description: "下一代开放世界探索游戏的官方 CG 预告片。使用 UE5 引擎进行全动态光照（Lumen）与超高画质渲染。",
    tags: ["Unreal Engine 5", "游戏CG", "Lumen 渲染", "Blender"]
  },
  {
    id: "6",
    title: "Luminescence - AI 智能物理纹理生成",
    type: "AI作品",
    coverUrl: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41838-large.mp4",
    videos: [
      { id: "v6-1", label: "扩散贴图三维渲染 (01)", url: "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41838-large.mp4" },
      { id: "v6-2", label: "高度与粗糙度偏振测试 (02)", url: "https://assets.mixkit.co/videos/preview/mixkit-flow-of-blue-and-purple-liquid-energy-41846-large.mp4" }
    ],
    description: "结合扩散模型生成的无缝法线与高度贴图，能够在 WebGL 渲染中呈现超乎现实的高光玻璃透视纹理。",
    tags: ["AI 纹理", "WebGL", "法线贴图", "三维贴图训练"]
  }
];

// Helper to render type-specific icons
const getCategoryIcon = (type: CreativeCategory) => {
  switch (type) {
    case "AI作品":
      return <Cpu className="w-3.5 h-3.5" />;
    case "MG动画":
      return <Layers className="w-3.5 h-3.5" />;
    case "TVC":
      return <Tv className="w-3.5 h-3.5" />;
    case "信息流":
      return <Film className="w-3.5 h-3.5" />;
    case "游戏内容":
      return <Gamepad2 className="w-3.5 h-3.5" />;
  }
};

// Modular Card Component with Hover-to-Play Video Preview and mouse spotlight tracking
const WorkCard = ({ work, onClick }: { work: WorkItem; onClick: () => void }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.warn("Video auto-play blocked or failed", err);
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // Reset video to start
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ 
        type: "spring", 
        stiffness: 280, 
        damping: 26 
      }}
      whileHover={{ 
        y: -8,
        scale: 1.02
      }}
      onClick={onClick}
      className="pointer-events-auto"
    >
      <SpotlightCard
        glowColor="rgba(255, 255, 255, 0.08)"
        glowSize={380}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "group relative flex flex-col justify-between rounded-3xl overflow-hidden",
          "glass-panel dark:glass-panel-dark glass-hover-glow dark:glass-hover-glow-dark",
          "min-h-[420px] transition-all duration-300 cursor-pointer"
        )}
      >
        {/* 1. Media Section */}
        <div className="relative aspect-video w-full overflow-hidden bg-black/10 dark:bg-black/40 border-b border-black/5 dark:border-white/5">
          {/* Static Cover Image */}
          <img
            src={work.coverUrl}
            alt={work.title}
            className={cn(
              "w-full h-full object-cover transition-transform duration-700 ease-out",
              isHovered ? "scale-105 opacity-0" : "scale-100 opacity-100"
            )}
            loading="lazy"
          />

          {/* Video Preview Loop (loads dynamically and renders opacity based on hover state) */}
          {work.videoUrl && (
            <video
              ref={videoRef}
              src={work.videoUrl}
              loop
              muted
              playsInline
              className={cn(
                "absolute inset-0 w-full h-full object-cover transition-opacity duration-500",
                isHovered ? "opacity-100" : "opacity-0"
              )}
            />
          )}

          {/* Specular glass reflection glaze overlay inside the card preview */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/0 via-white/[0.01] to-white/[0.08]" />
          
          {/* Dynamic playing status indicator */}
          <AnimatePresence>
            {isHovered && work.videoUrl && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute bottom-3 right-3 p-1.5 rounded-lg bg-black/50 backdrop-blur-md text-white/90 text-[10px] flex items-center gap-1 font-semibold border border-white/10"
              >
                <Play className="w-2.5 h-2.5 fill-current animate-pulse" />
                PLAYING PREVIEW
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 2. Text Content Section */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          
          {/* Top details */}
          <div className="space-y-3">
            {/* Category Badge with Specific Icon */}
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center justify-center p-1 rounded-md bg-blue-500/10 dark:bg-purple-500/15 text-blue-600 dark:text-purple-400 border border-blue-500/15 dark:border-purple-500/10">
                {getCategoryIcon(work.type)}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                {work.type}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-md font-bold leading-snug text-neutral-900 dark:text-white group-hover:text-blue-500 dark:group-hover:text-purple-400 transition-colors">
              {work.title}
            </h3>

            {/* Description */}
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
              {work.description}
            </p>
          </div>

          {/* Bottom Tags */}
          <div className="pt-4 border-t border-black/5 dark:border-white/5 flex flex-wrap gap-1.5">
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-medium px-2 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.05] text-neutral-500 dark:text-neutral-400 border border-black/5 dark:border-white/5"
              >
                #{tag}
              </span>
            ))}
          </div>

        </div>
      </SpotlightCard>
    </motion.div>
  );
};

export default function WorksPage() {
  // Setup works states for backend integration
  const [works, setWorks] = useState<WorkItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Modal active item state
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  // Category selection state ("全部" + the 5 creative types)
  const [selectedFilter, setSelectedFilter] = useState<CreativeCategory | "全部">("全部");

  // Filter keys
  const filterKeys: (CreativeCategory | "全部")[] = [
    "全部",
    "AI作品",
    "MG动画",
    "TVC",
    "信息流",
    "游戏内容"
  ];

  // 3. Connect to Backend simulation (useEffect + fetch API hook)
  useEffect(() => {
    const fetchWorks = async () => {
      try {
        setLoading(true);
        setError(null);

        // ==========================================
        // 🚨 TO CONNECT TO YOUR REAL DATABASE API:
        // Uncomment the code block below and comment the timeout fallback.
        //
        // const response = await fetch('/api/works');
        // if (!response.ok) {
        //   throw new Error('网络请求异常，无法加载作品数据');
        // }
        // const data: WorkItem[] = await response.json();
        // setWorks(data);
        // ==========================================

        // Simulating API network latency (800ms) with mockup data fallback
        await new Promise((resolve) => setTimeout(resolve, 800));
        setWorks(mockWorks);
      } catch (err: any) {
        setError(err.message || "获取作品列表失败，请稍后重试。");
      } finally {
        setLoading(false);
      }
    };

    fetchWorks();
  }, []);

  // Filter works logic based on selected category
  const filteredWorks = works.filter((work) => {
    if (selectedFilter === "全部") return true;
    return work.type === selectedFilter;
  });

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-start py-28 px-4 overflow-hidden bg-[#fbfbfd] dark:bg-[#030303] text-neutral-900 dark:text-neutral-100">
      
      {/* Floating Animated Background Mesh Orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-blue-500/10 dark:bg-blue-600/10 blur-[100px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[450px] h-[450px] rounded-full bg-purple-500/10 dark:bg-purple-600/10 blur-[110px]" />
      </div>

      <div className="relative z-10 w-full max-w-6xl flex flex-col items-center gap-12">
        
        {/* Title Area */}
        <div className="text-center space-y-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-neutral-200/50 dark:bg-neutral-800/40 text-neutral-800 dark:text-neutral-200 border border-neutral-300/30 dark:border-neutral-700/25 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
            Selected Works
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight"
          >
            <span className="bg-gradient-to-b from-neutral-900 to-neutral-500 dark:from-white dark:to-neutral-500 bg-clip-text text-transparent">
              创作覆盖与精选作品
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-md text-neutral-600 dark:text-neutral-400 max-w-lg mx-auto"
          >
            专注于以物理参数化动效与高阶视觉艺术呈现的精选案例，覆盖 AI 技术、三维 MG、商业视频及游戏创作。
          </motion.p>
        </div>

        {/* 1. Category Filter Capsule Tag-bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center w-full overflow-x-auto pb-2 scrollbar-none"
        >
          <div className="flex items-center gap-1.5 p-1.5 rounded-full glass-capsule dark:glass-capsule-dark border border-white/20 dark:border-white/5 shadow-md">
            {filterKeys.map((key) => {
              const isActive = selectedFilter === key;

              return (
                <button
                  key={key}
                  onClick={() => setSelectedFilter(key)}
                  className={cn(
                    "relative px-4 py-2 text-xs md:text-sm font-semibold rounded-full select-none transition-colors duration-300 focus:outline-none whitespace-nowrap",
                    isActive 
                      ? "text-neutral-950 dark:text-white" 
                      : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200"
                  )}
                >
                  <span className="relative z-10">{key}</span>
                  {isActive && (
                    <motion.div
                      layoutId="active-category"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30
                      }}
                      className={cn(
                        "absolute inset-0 rounded-full -z-0",
                        "bg-white/50 dark:bg-white/10",
                        "shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.7),inset_0_-1px_1px_rgba(0,0,0,0.03),0_2px_8px_rgba(0,0,0,0.05)]",
                        "dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),inset_0_-1px_1.5px_rgba(0,0,0,0.4),0_4px_12px_rgba(0,0,0,0.4)]"
                      )}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 2. Loading & Error States / Works Grid */}
        <div className="w-full min-h-[400px] flex items-center justify-center">
          {loading ? (
            <div className="flex flex-col items-center gap-3 text-neutral-400">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500 dark:text-purple-400" />
              <span className="text-xs font-semibold animate-pulse tracking-wide">加载作品数据中...</span>
            </div>
          ) : error ? (
            <div className="p-6 rounded-2xl glass-panel dark:glass-panel-dark flex items-center gap-3 text-red-500 dark:text-red-400 max-w-md border border-red-500/20">
              <AlertCircle className="w-6 h-6 flex-shrink-0" />
              <span className="text-sm font-semibold">{error}</span>
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full"
            >
              <AnimatePresence mode="popLayout">
                {filteredWorks.map((work) => (
                  <WorkCard 
                    key={work.id} 
                    work={work} 
                    onClick={() => setSelectedWork(work)} 
                  />
                ))}
              </AnimatePresence>

              {filteredWorks.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full py-20 text-center text-neutral-400 font-medium text-sm"
                >
                  暂无该类型作品，敬请期待。
                </motion.div>
              )}
            </motion.div>
          )}
        </div>

        {/* 3. Footer Back Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center pt-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/5 dark:border-white/5 hover:border-black/10 dark:hover:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] hover:bg-black/[0.04] dark:hover:bg-white/[0.04] text-xs font-semibold text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-all duration-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            返回主页
          </Link>
        </motion.div>

      </div>

      {/* 4. Global Project Detail Modal Panel */}
      <WorkDetailModal
        isOpen={!!selectedWork}
        onClose={() => setSelectedWork(null)}
        work={selectedWork}
      />
    </div>
  );
}
