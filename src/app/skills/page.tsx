"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import SkillsShowcase from "@/components/SkillsShowcase";
import { motion } from "framer-motion";

export default function SkillsPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-start py-28 px-4 overflow-hidden bg-[#fbfbfd] dark:bg-[#030303] text-neutral-900 dark:text-neutral-100">
      
      {/* Background radial highlights */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-blue-500/10 dark:bg-blue-600/10 blur-[90px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-purple-500/10 dark:bg-purple-600/10 blur-[80px]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center gap-12">
        
        {/* Header Title section */}
        <div className="text-center space-y-4 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-neutral-200/50 dark:bg-neutral-800/40 text-neutral-800 dark:text-neutral-200 border border-neutral-300/30 dark:border-neutral-700/25 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-500 animate-pulse" />
            Core Capabilities & Equipment
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight"
          >
            <span className="bg-gradient-to-b from-neutral-900 to-neutral-500 dark:from-white dark:to-neutral-500 bg-clip-text text-transparent">
              专业技能与软件工具
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-md text-neutral-600 dark:text-neutral-400 leading-relaxed"
          >
            我的创作栈融合了三维渲染、粒子动力学引擎与现代前端工程架构，探索极致的液态交互体验。
          </motion.p>
        </div>

        {/* Live dynamic skills showcase container */}
        <div className="w-full">
          <SkillsShowcase />
        </div>

        {/* Back navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center pt-4"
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
    </div>
  );
}
