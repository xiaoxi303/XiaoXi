"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  path: string;
}

const navItems: NavItem[] = [
  { label: "作品", path: "/works" },
  { label: "关于", path: "/about" },
  { label: "技能", path: "/skills" },
  { label: "联系", path: "/contact" },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  return (
    <>
      {/* 1. Left Fixed Logo in Liquid Glass capsule */}
      <Link href="/" className="fixed top-6 left-6 z-50 pointer-events-auto">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 15, delay: 0.1 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className={cn(
            "px-5 py-2 rounded-2xl font-black text-xs tracking-wider uppercase",
            "glass-capsule dark:glass-capsule-dark border border-white/25 dark:border-white/10",
            "bg-gradient-to-r from-neutral-800 to-neutral-500 dark:from-white dark:to-neutral-300 bg-clip-text text-transparent",
            "shadow-md hover:shadow-lg transition-all duration-300 select-none cursor-pointer"
          )}
        >
          XiaoXi Studio
        </motion.div>
      </Link>

      {/* 2. Central sticky capsule navigation */}
      <motion.nav 
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 140, 
          damping: 18, 
          delay: 0.15 
        }}
        className="fixed top-6 left-1/2 z-50 pointer-events-auto"
      >
        <div className="relative flex items-center gap-1 px-2 py-1.5 rounded-full glass-capsule dark:glass-capsule-dark border border-white/20 dark:border-white/5 transition-all duration-300">
          
          {/* Subtle glass glare shine reflection on top of the capsule */}
          <div className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-t from-transparent via-white/[0.01] to-white/[0.06] -z-10" />
          
          {navItems.map((item) => {
            const isActive = pathname === item.path || (pathname !== "/" && pathname.startsWith(item.path));
            const isHovered = hoveredPath === item.path;

            return (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "relative px-5 py-2 text-sm font-semibold rounded-full select-none transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50",
                  isActive
                    ? "text-neutral-950 dark:text-white"
                    : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                )}
                onMouseEnter={() => setHoveredPath(item.path)}
                onMouseLeave={() => setHoveredPath(null)}
              >
                {/* Text Label */}
                <span className="relative z-10 transition-colors duration-300">{item.label}</span>

                {/* Framer Motion Slider Pill (Active or Hovered State) */}
                {(isHovered || (hoveredPath === null && isActive)) && (
                  <motion.div
                    layoutId="active-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className={cn(
                      "absolute inset-0 rounded-full -z-0",
                      "bg-white/45 dark:bg-white/10",
                      "shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.75),inset_0_-1px_1px_rgba(0,0,0,0.03),0_4px_12px_rgba(0,0,0,0.04)]",
                      "dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),inset_0_-1px_1.5px_rgba(0,0,0,0.4),0_6px_16px_rgba(0,0,0,0.4)]"
                    )}
                  />
                )}

                {/* Active dot indicator */}
                {isActive && (
                  <motion.div
                    layoutId="active-dot"
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)] dark:bg-purple-400 dark:shadow-[0_0_8px_rgba(168,85,247,0.8)]"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
