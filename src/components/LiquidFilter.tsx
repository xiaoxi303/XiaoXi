"use client";

import React from "react";

interface LiquidFilterProps {
  id?: string;
  /**
   * The blur radius which controls the radius of the gooey attraction.
   * High values create a larger merging range.
   */
  stdDeviation?: number;
  /**
   * The contrast/sharpness multiplier of the alpha channel.
   * Higher values result in sharper edges. Standard range is 18-24.
   */
  sharpness?: number;
  /**
   * The alpha threshold/offset.
   * Determines how thin or thick the gooey link is. Standard range is -8 to -12.
   */
  threshold?: number;
}

export const LiquidFilter: React.FC<LiquidFilterProps> = ({
  id = "liquid-goo",
  stdDeviation = 12,
  sharpness = 22,
  threshold = -10,
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      style={{
        position: "absolute",
        width: 0,
        height: 0,
        opacity: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: -9999,
      }}
      aria-hidden="true"
      className="select-none"
    >
      <defs>
        {/* sRGB color interpolation ensures precise color transitions during blend */}
        <filter id={id} colorInterpolationFilters="sRGB">
          {/* step 1: Blur the graphics to create an overlapping alpha channel halo */}
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation={stdDeviation}
            result="blur"
          />
          {/* 
            step 2: Increase alpha channel contrast using a color matrix.
            The 4th row controls the alpha channel:
            Alpha_out = (Alpha_in * sharpness) + threshold
            This converts the smooth gradient blur back into a sharp, crisp boundary.
          */}
          <feColorMatrix
            in="blur"
            mode="matrix"
            values={`1 0 0 0 0  
                     0 1 0 0 0  
                     0 0 1 0 0  
                     0 0 0 ${sharpness} ${threshold}`}
            result="goo"
          />
          {/* step 3: Clip the original source graphic into the gooey shape to maintain its content and colors */}
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
};

export default LiquidFilter;
