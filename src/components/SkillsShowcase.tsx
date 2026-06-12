"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Cpu, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface SkillItem {
  id: string;
  name: string;
  category: string; // "software" or "skill"
  order: number;
}

export const SkillsShowcase = () => {
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/skills");
        if (!res.ok) throw new Error("加载技能工具箱失败");
        const data = await res.json();
        setSkills(data);
      } catch (err: any) {
        setError(err.message || "请求技能数据出错");
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  // Filter skills into categories
  const softwareSkills = skills.filter((s) => s.category === "software");
  const techSkills = skills.filter((s) => s.category === "skill");

  // Grid / Staggered container animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const pillVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 260, damping: 22 },
    },
  };

  return (
    <div className="w-full space-y-12">
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-3 text-neutral-400">
          <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
          <span className="text-xs font-semibold animate-pulse tracking-wide">读取技能工具箱...</span>
        </div>
      ) : error ? (
        <div className="p-6 rounded-2xl glass-panel dark:glass-panel-dark flex items-center justify-center gap-3 text-red-500 max-w-md mx-auto border border-red-500/20">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-xs font-semibold">{error}</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Category 1: Software Tools */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-6 rounded-[32px] glass-panel dark:glass-panel-dark flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-b border-black/5 dark:border-white/5 pb-4">
                <Cpu className="w-5 h-5 text-blue-500" />
                <h3 className="text-lg font-bold tracking-tight">软件与装备 (Software & Tools)</h3>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap gap-2.5"
              >
                {softwareSkills.map((skill) => (
                  <motion.div
                    key={skill.id}
                    variants={pillVariants}
                    whileHover={{ y: -4 }}
                    className={cn(
                      "relative overflow-hidden px-4 py-2 rounded-full text-xs font-semibold cursor-pointer select-none",
                      "glass-capsule dark:glass-capsule-dark border border-white/20 dark:border-white/5 shadow-sm"
                    )}
                  >
                    {/* Glassy Sweep reflection light glow effect on hover */}
                    <motion.div
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.9, ease: "easeInOut" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none"
                    />
                    <span className="relative z-10 text-neutral-800 dark:text-neutral-200">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
                {softwareSkills.length === 0 && (
                  <span className="text-xs text-neutral-400">暂无装备数据</span>
                )}
              </motion.div>
            </div>
          </motion.div>

          {/* Category 2: Core Skills */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-6 rounded-[32px] glass-panel dark:glass-panel-dark flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-b border-black/5 dark:border-white/5 pb-4">
                <Sparkles className="w-5 h-5 text-purple-500" />
                <h3 className="text-lg font-bold tracking-tight">核心能力栈 (Core Tech Skills)</h3>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap gap-2.5"
              >
                {techSkills.map((skill) => (
                  <motion.div
                    key={skill.id}
                    variants={pillVariants}
                    whileHover={{ y: -4 }}
                    className={cn(
                      "relative overflow-hidden px-4 py-2 rounded-full text-xs font-semibold cursor-pointer select-none",
                      "glass-capsule dark:glass-capsule-dark border border-white/20 dark:border-white/5 shadow-sm"
                    )}
                  >
                    {/* Glassy Sweep reflection light glow effect on hover */}
                    <motion.div
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.9, ease: "easeInOut" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none"
                    />
                    <span className="relative z-10 text-neutral-800 dark:text-neutral-200">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
                {techSkills.length === 0 && (
                  <span className="text-xs text-neutral-400">暂无技能数据</span>
                )}
              </motion.div>
            </div>
          </motion.div>

        </div>
      )}
    </div>
  );
};

export default SkillsShowcase;
