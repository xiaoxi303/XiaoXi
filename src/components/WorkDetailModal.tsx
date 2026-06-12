"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, Play, Film, Calendar, Tag } from "lucide-react";
import { cn } from "@/lib/utils";
import SpotlightCard from "./SpotlightCard";
import { WorkItem, WorkVideo } from "@/app/works/page";

interface WorkDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  work: WorkItem | null;
}

export const WorkDetailModal: React.FC<WorkDetailModalProps> = ({
  isOpen,
  onClose,
  work,
}) => {
  const [activeVideoIndex, setActiveVideoIndex] = useState<number>(0);
  const [videoLoading, setVideoLoading] = useState<boolean>(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Reset states when a new project is loaded
  useEffect(() => {
    if (work) {
      setActiveVideoIndex(0);
      setVideoLoading(true);
    }
  }, [work]);

  // Bind Escape key event to close modal for accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Reset document overflow when modal is active to lock scroll in background
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!work) return null;

  // Retrieve active video item safely (fallback to default preview if no videos defined)
  const hasVideos = work.videos && work.videos.length > 0;
  const activeVideoUrl = hasVideos 
    ? work.videos![activeVideoIndex]?.url 
    : work.videoUrl;

  const handleVideoChange = (index: number) => {
    if (index === activeVideoIndex) return;
    setVideoLoading(true);
    setActiveVideoIndex(index);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-hidden">
          
          {/* 1. Backdrop Glass Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 dark:bg-black/75 backdrop-blur-md"
          />

          {/* 2. Modal Body Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="relative z-10 w-full max-w-4xl overflow-hidden pointer-events-auto"
          >
            <SpotlightCard
              glowColor="rgba(255, 255, 255, 0.08)"
              glowSize={450}
              className={cn(
                "w-full rounded-[32px] border border-white/20 dark:border-white/5",
                "glass-panel dark:glass-panel-dark shadow-2xl max-h-[85vh] overflow-y-auto"
              )}
            >
              {/* Top Bar / Category Detail & Close Button */}
              <div className="flex items-center justify-between p-6 border-b border-black/5 dark:border-white/5 bg-white/10 dark:bg-black/10 backdrop-blur-sm sticky top-0 z-20">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  <Tag className="w-3.5 h-3.5 text-blue-500 dark:text-purple-400" />
                  <span>精选案例</span>
                  <span>/</span>
                  <span className="text-neutral-800 dark:text-neutral-200">{work.type}</span>
                </div>
                
                {/* Close button with liquid highlight */}
                <button
                  onClick={onClose}
                  className="flex items-center justify-center p-2 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-white transition-all border border-black/5 dark:border-white/5"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                
                {/* 3. Main Player Container */}
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black/40 border border-black/5 dark:border-white/5 shadow-inner">
                  {activeVideoUrl ? (
                    <video
                      ref={videoRef}
                      src={activeVideoUrl}
                      controls
                      autoPlay
                      playsInline
                      onLoadStart={() => setVideoLoading(true)}
                      onWaiting={() => setVideoLoading(true)}
                      onCanPlay={() => setVideoLoading(false)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <img
                      src={work.coverUrl}
                      alt={work.title}
                      className="w-full h-full object-cover"
                    />
                  )}

                  {/* Glass overlay loading spinner (prevents black screen flashes) */}
                  <AnimatePresence>
                    {videoLoading && activeVideoUrl && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/55 backdrop-blur-sm flex flex-col items-center justify-center gap-2 text-white/90"
                      >
                        <Loader2 className="w-8 h-8 animate-spin text-blue-500 dark:text-purple-400" />
                        <span className="text-xs font-semibold animate-pulse tracking-wider">缓冲视频源...</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* 4. Multi-Video Stream Switcher (Conditional display) */}
                {hasVideos && (
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider block">切换视频源 / 素材通道</span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {work.videos!.map((video, idx) => {
                        const isSelected = idx === activeVideoIndex;

                        return (
                          <button
                            key={video.id}
                            onClick={() => handleVideoChange(idx)}
                            className={cn(
                              "relative px-4 py-2 rounded-full text-xs font-semibold select-none transition-all duration-300 focus:outline-none border",
                              isSelected 
                                ? "bg-blue-500 text-white border-blue-500 shadow-md dark:bg-purple-600 dark:border-purple-600" 
                                : "bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/5 text-neutral-600 dark:text-neutral-300 hover:bg-black/10 dark:hover:bg-white/10"
                            )}
                          >
                            <span className="flex items-center gap-1.5">
                              <Film className="w-3.5 h-3.5" />
                              {video.label}
                            </span>
                            {/* Glass reflection highlight on selected switch pill */}
                            {isSelected && (
                              <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-full pointer-events-none" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 5. Project Metadata Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-black/5 dark:border-white/5">
                  {/* Left block - title and desc */}
                  <div className="md:col-span-2 space-y-4">
                    <h2 className="text-xl md:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                      {work.title}
                    </h2>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-line">
                      {work.description}
                    </p>
                  </div>

                  {/* Right block - specs and tags */}
                  <div className="space-y-5 p-5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider block">项目属性 & 标签</span>
                    
                    <div className="space-y-3">
                      {/* Classification info */}
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-neutral-500">制作分类</span>
                        <span className="font-semibold text-neutral-800 dark:text-neutral-200">{work.type}</span>
                      </div>

                      {/* Tag flow */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] text-neutral-400 block">技术与软件栈</span>
                        <div className="flex flex-wrap gap-1.5">
                          {work.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[9px] font-semibold px-2 py-0.5 rounded-md bg-black/5 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 border border-black/5 dark:border-white/5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default WorkDetailModal;
