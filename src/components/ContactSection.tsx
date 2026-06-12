"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageSquare, Download, Check, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContactData {
  email: string;
  wechat: string;
  resumeUrl: string;
}

export const ContactSection = () => {
  const [contact, setContact] = useState<ContactData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Copy success indicator
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/contact");
        if (!res.ok) throw new Error("加载联系数据失败");
        const data = await res.json();
        setContact(data);
      } catch (err: any) {
        setError(err.message || "请求联系数据出错");
      } finally {
        setLoading(false);
      }
    };

    fetchContact();
  }, []);

  const handleCopyWeChat = async () => {
    if (!contact) return;
    try {
      await navigator.clipboard.writeText(contact.wechat);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2s
    } catch (err) {
      console.error("Failed to copy WeChat ID", err);
    }
  };

  return (
    <div className="w-full">
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-3 text-neutral-400">
          <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
          <span className="text-xs font-semibold animate-pulse tracking-wide">读取联系数据...</span>
        </div>
      ) : error || !contact ? (
        <div className="p-6 rounded-2xl glass-panel dark:glass-panel-dark flex items-center justify-center gap-3 text-red-500 max-w-md mx-auto border border-red-500/20">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-xs font-semibold">{error || "无法加载联系方式"}</span>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={cn(
            "p-8 md:p-12 rounded-[40px]",
            "glass-panel dark:glass-panel-dark border border-white/20 dark:border-white/5",
            "grid grid-cols-1 lg:grid-cols-2 gap-10 items-center justify-between"
          )}
        >
          {/* Left Side: Branding Title */}
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              <span className="bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-500 dark:from-white dark:via-neutral-100 dark:to-neutral-500 bg-clip-text text-transparent">
                一起做一个<br />更会动的想法。
              </span>
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-sm leading-relaxed">
              如果您有项目探讨、技术咨询、或仅仅是对液态玻璃设计风格有共鸣，欢迎随时交流合作。
            </p>
          </div>

          {/* Right Side: Interactive Capsule Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 items-stretch sm:items-center justify-end">
            
            {/* Button 1: Email (Main Call to Action - Dark Specular Capsule) */}
            <motion.a
              href={`mailto:${contact.email}`}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={cn(
                "flex items-center justify-center gap-2 px-6 py-4 rounded-full font-bold text-sm",
                "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950",
                "shadow-lg dark:shadow-[0_4px_16px_rgba(255,255,255,0.06)] hover:bg-neutral-800 dark:hover:bg-white/95 transition-all"
              )}
            >
              <Mail className="w-4 h-4" />
              发送邮件
            </motion.a>

            {/* Button 2: WeChat (Secondary visual - Outline Glass Capsule with copy logic) */}
            <motion.button
              onClick={handleCopyWeChat}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={cn(
                "relative flex items-center justify-center gap-2 px-6 py-4 rounded-full font-bold text-sm",
                "glass-capsule dark:glass-capsule-dark border border-neutral-300 dark:border-white/10 text-neutral-800 dark:text-neutral-200"
              )}
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="flex items-center gap-1.5 text-green-500 dark:text-green-400"
                  >
                    <Check className="w-4 h-4" />
                    已复制微信号
                  </motion.span>
                ) : (
                  <motion.span
                    key="normal"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-500" />
                    微信联系
                  </motion.span>
                )}
              </AnimatePresence>
              
              {/* Highlight sweep line */}
              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-full pointer-events-none" />
            </motion.button>

            {/* Button 3: Download Resume (Link Directly to resumeUrl PDF) */}
            <motion.a
              href={contact.resumeUrl}
              download="resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={cn(
                "flex items-center justify-center gap-2 px-6 py-4 rounded-full font-semibold text-sm",
                "glass-capsule dark:glass-capsule-dark border border-neutral-300 dark:border-white/10 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              )}
            >
              <Download className="w-4 h-4" />
              下载简历 (PDF)
            </motion.a>

          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ContactSection;
