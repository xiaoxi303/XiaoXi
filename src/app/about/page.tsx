"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { User, ShieldCheck, Cpu } from "lucide-react";

export default function AboutPage() {
  const experiences = [
    {
      title: "资深人机交互设计师",
      desc: "致力于在数字介质上呈现物理世界的光影与触感，探索玻璃与金属材质的数字拟物。",
      icon: <User className="w-5 h-5 text-purple-500" />,
    },
    {
      title: "系统架构师",
      desc: "探索 WebGL、高性能渲染管线以及高可定制的 Tailwind 样式引擎结合的最佳实践。",
      icon: <Cpu className="w-5 h-5 text-blue-500" />,
    },
  ];

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center py-28 px-4 overflow-hidden bg-[#fbfbfd] dark:bg-[#030303]">
      <div className="absolute top-[30%] left-[15%] w-[350px] h-[350px] rounded-full bg-purple-500/10 dark:bg-purple-600/10 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] rounded-full bg-pink-500/10 dark:bg-pink-600/10 blur-[80px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight bg-gradient-to-b from-neutral-900 to-neutral-500 dark:from-white dark:to-neutral-500 bg-clip-text text-transparent">
            关于我 (About Me)
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 max-w-lg mx-auto">
            融合极致美学与先进技术的探索者。
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-8 rounded-3xl glass-panel dark:glass-panel-dark space-y-6"
        >
          <p className="text-sm md:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
            你好，我是 AeroGlass 网站的创作者。我深信，好的 UI/UX
            应当是有“质感”与“生命力”的。我们利用现代 Web 技术重现苹果经典的液态玻璃质感，通过实时模糊、双层微阴影以及液态 SVG
            滤镜，将原本冰冷的网页转变成一个充满弹性、折射光影的物理容器。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-black/5 dark:border-white/5">
            {experiences.map((exp, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center gap-2">
                  {exp.icon}
                  <h4 className="font-bold text-neutral-900 dark:text-white">
                    {exp.title}
                  </h4>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {exp.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            ← 返回主页
          </Link>
        </div>
      </div>
    </div>
  );
}
