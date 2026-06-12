"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-start py-28 px-4 overflow-hidden bg-[#fbfbfd] dark:bg-[#030303] text-neutral-900 dark:text-neutral-100">
      
      {/* Background radial highlights */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-pink-500/10 dark:bg-pink-600/10 blur-[100px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[380px] h-[380px] rounded-full bg-blue-500/10 dark:bg-blue-600/10 blur-[90px]" />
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
            <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
            Get In Touch
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight"
          >
            <span className="bg-gradient-to-b from-neutral-900 to-neutral-500 dark:from-white dark:to-neutral-500 bg-clip-text text-transparent">
              取得联系 / 简历下载
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-md text-neutral-600 dark:text-neutral-400 leading-relaxed"
          >
            欢迎通过以下渠道与我交流您的项目想法，或直接获取我的最新个人简历。
          </motion.p>
        </div>

        {/* Live dynamic contact cards container */}
        <div className="w-full">
          <ContactSection />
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
