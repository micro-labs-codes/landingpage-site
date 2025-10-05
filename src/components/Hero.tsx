"use client";

import React from "react";
import { motion } from "framer-motion";

// Helper function `cn` (class names utility)
function cn(...classes) {
  // Simple implementation of clsx/classnames: filters out falsy values and joins strings
  return classes.filter(Boolean).join(" ");
}

// Component definition for GridPattern
const GridPattern = ({ width, height, x, y, squares, className, ...props }) => {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        // Reduced opacity of the pattern slightly
        "pointer-events-none absolute inset-0 h-full w-full fill-gray-900/3 stroke-gray-900/5",
        className
      )}
      {...props}
    >
      <defs>
        <pattern
          id="grid-pattern"
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M${width} 0L0 0 0 ${height}`}
            fill="none"
            stroke="currentColor"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      {squares && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([ix, iy]) => (
            <rect
              key={`${ix}-${iy}`}
              width={width - 1}
              height={height - 1}
              x={ix * width + 1}
              y={iy * height + 1}
              fill="currentColor"
              stroke="none"
            />
          ))}
        </svg>
      )}
    </svg>
  );
};

// Animation variants for staggered entrance
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Delay between each child animation
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 4,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

export const Hero = () => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[70vh] py-16 px-4 md:px-10 text-center overflow-hidden bg-white">
      {/* Grid Pattern Background */}
      <GridPattern
        width={40}
        height={40}
        x={-1}
        y={-1}
        squares={[
          [4, 4],
          [5, 1],
          [8, 2],
          [5, 3],
          [5, 5],
          [10, 10],
          [12, 4],
          [15, 8],
        ]}
        className={cn(
          "fill-gray-900/3 [mask-image:radial-gradient(1000px_circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-10%] h-[120%] opacity-50 transition-opacity duration-500"
        )}
      />

      {/* Content Wrapper using motion.div for container orchestration */}
      <motion.div
        className="relative z-10 max-w-6xl w-full mx-auto space-y-6 sm:space-y-8 md:space-y-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Headline - Now using font-extrabold (softer than black) and slightly reduced size */}
        <motion.h1
          className="font-urbanist font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-[90px] leading-[1.1] tracking-tighter"
          variants={itemVariants}
        >
          <span className="bg-gradient-to-b from-black to-gray-800 bg-clip-text [-webkit-text-fill-color:transparent]">
            Your Challenges, Our Algorithms
          </span>
        </motion.h1>

        {/* Sub-Headline/Description - Confirmed font-medium */}
        <motion.p
          className="font-inter font-medium text-lg md:text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto px-2"
          variants={itemVariants}
        >
          Unleashing student-powered tech innovation. We turn complex problems
          into elegant, scalable solutions.
        </motion.p>

        {/* Call to Action Button */}
        <motion.a
          href="#"
          className="relative z-10 mt-10 sm:mt-12 inline-block bg-black px-8 sm:px-10 py-3 sm:py-4 rounded-full text-white font-inter text-base md:text-lg shadow-2xl shadow-black/30 hover:bg-gray-800 transition-all transform hover:scale-[1.03]"
          variants={itemVariants}
        >
          Get Started Today
        </motion.a>
      </motion.div>
    </div>
  );
};

export default Hero;
