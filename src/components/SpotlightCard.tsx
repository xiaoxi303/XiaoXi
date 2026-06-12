"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  /**
   * The color of the spotlight glare.
   * Defaults to a soft white light, which works beautifully on both light and dark glass.
   */
  glowColor?: string;
  /**
   * Size of the spotlight circle in pixels. Default is 350.
   */
  glowSize?: number;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className,
  glowColor = "rgba(255, 255, 255, 0.08)",
  glowSize = 350,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Track mouse coordinate values relative to the card's bounding box
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Apply spring physics for fluid cursor lag effect (high-quality look and feel)
  const springConfig = { stiffness: 180, damping: 22 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const [isHovered, setIsHovered] = useState(false);

  // Safely merge local hover events with props-based hover events
  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    if (props.onMouseEnter) props.onMouseEnter(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(false);
    if (props.onMouseLeave) props.onMouseLeave(e);
  };

  // Calculate mouse position relative to the element bounding box
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
    if (props.onMouseMove) props.onMouseMove(e);
  };

  // High performance template generation that subscribes directly to motion values
  const backgroundTemplate = useMotionTemplate`radial-gradient(${glowSize}px circle at ${smoothX}px ${smoothY}px, ${glowColor}, transparent 80%)`;

  // Omit custom handlers from props to prevent duplicate triggers on the DOM node
  const { 
    onMouseEnter: _ignoredMouseEnter, 
    onMouseLeave: _ignoredMouseLeave, 
    onMouseMove: _ignoredMouseMove, 
    ...cleanProps 
  } = props;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative rounded-3xl overflow-hidden transition-all duration-300",
        className
      )}
      {...cleanProps}
    >
      {/* 
        High-performance hardware-accelerated spotlight overlay.
        AnimatePresence is avoided here to keep rendering costs minimal.
      */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300 z-15"
        style={{
          background: backgroundTemplate,
          opacity: isHovered ? 1 : 0,
        }}
      />
      
      {/* Card Content wrapper */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
};

export default SpotlightCard;
