"use client";

import React from "react";
import { motion } from "framer-motion";

// --- Framer Motion Variants ---

// Container variant for staggered reveal
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Delay between main elements
      delayChildren: 0.1,
    },
  },
};

// Item variant for subtle fade-in-up animation
const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 18,
    },
  },
};

const Truth = () => {
  return (
    // Container: White background, black text. Consistent responsive padding.
    <div className="bg-white text-black min-h-screen relative flex flex-col items-center px-4 sm:px-6 md:px-12 lg:px-24 py-24 lg:py-36">
      {/* NEW ABSOLUTE ELEMENT: Large, faint, vertical text for desktop screens */}
      <div className="absolute top-0 right-0 h-full w-[350px] hidden lg:flex items-center justify-start pointer-events-none overflow-hidden">
        <p className="font-urbanist font-black text-[220px] text-gray-100 opacity-70 transform rotate-90 whitespace-nowrap origin-top-left translate-y-[-10%] translate-x-[50%]">
          MICRO LABS
        </p>
      </div>

      {/* Main Content Wrapper: MAX WIDTH and CENTERING (mx-auto is key here) */}
      <motion.div
        className="relative z-10 max-w-6xl w-full mb-24 md:mb-36 mx-auto"
        initial="hidden"
        whileInView="visible"
        variants={containerVariants}
        viewport={{ once: true, amount: 0.4 }}
      >
        {/* NEW HEADING: "The Truth" */}
        <motion.p
          className="font-inter text-lg text-gray-600 mb-6 uppercase tracking-widest font-bold text-left"
          variants={itemVariants}
        >
          The Truth
        </motion.p>

        <motion.h2
          className="font-urbanist font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tighter cursor-pointer text-left"
          variants={itemVariants}
        >
          {/* Headline spans are correctly structured for color variation */}
          <span className="text-black transition-opacity duration-300">
            Let's be honest —{" "}
          </span>
          <span className="text-gray-500 opacity-50 hover:opacity-100 transition-opacity duration-300">
            Building
          </span>
          <br />
          <span className="text-gray-500 opacity-50 hover:opacity-100 transition-opacity duration-300">
            Products isn't easy.
          </span>
          <br className="hidden lg:block" />
          <span className="text-gray-500 opacity-50 hover:opacity-100 transition-opacity duration-300">
            At Micro Labs, we learn by
          </span>
          <br />
          <span className="text-black transition-opacity duration-300">
            building together.{" "}
          </span>
          <span className="text-gray-500 opacity-50 hover:opacity-100 transition-opacity duration-300">
            Failures make
          </span>
          <br className="hidden lg:block" />
          <span className="text-gray-500 opacity-50 hover:opacity-100 transition-opacity duration-300">
            us sharper, wins fuel our passion.
          </span>
          <br />
          <span className="text-black transition-opacity duration-300">
            Every challenge, every launch, is a
          </span>
          <br className="hidden lg:block" />
          <span className="text-gray-500 opacity-50 hover:opacity-100 transition-opacity duration-300">
            step in mastering real-world tech.
          </span>
        </motion.h2>
      </motion.div>

      {/* Stats Section: Uses grid for responsive columns and centered with mx-auto */}
      <motion.div
        className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-12 md:gap-20 lg:gap-32 max-w-6xl w-full mx-auto"
        initial="hidden"
        whileInView="visible"
        variants={containerVariants} // Re-using the container variant for the stat block
        viewport={{ once: true, amount: 0.4 }}
      >
        {/* Stat Card 1 */}
        <motion.div
          className="text-left border-t-2 border-gray-300 pt-5"
          variants={itemVariants}
        >
          <h3 className="font-urbanist font-black text-5xl sm:text-6xl lg:text-[80px] mb-2 leading-none text-black">
            10+
          </h3>
          <p className="font-inter font-medium text-gray-600 text-lg sm:text-xl md:text-2xl mt-2 uppercase tracking-wider">
            Student Creators
          </p>
        </motion.div>

        {/* Stat Card 2 */}
        <motion.div
          className="text-left border-t-2 border-gray-300 pt-5"
          variants={itemVariants}
        >
          <h3 className="font-urbanist font-black text-5xl sm:text-6xl lg:text-[80px] mb-2 leading-none text-black">
            7
          </h3>
          <p className="font-inter font-medium text-gray-600 text-lg sm:text-xl md:text-2xl mt-2 uppercase tracking-wider">
            Tech Domains
          </p>
        </motion.div>

        {/* Stat Card 3 */}
        <motion.div
          className="text-left border-t-2 border-gray-300 pt-5"
          variants={itemVariants}
        >
          <h3 className="font-urbanist font-black text-5xl sm:text-6xl lg:text-[80px] mb-2 leading-none text-black">
            100%
          </h3>
          <p className="font-inter font-medium text-gray-600 text-lg sm:text-xl md:text-2xl mt-2 uppercase tracking-wider">
            Collaborative
          </p>
        </motion.div>
      </motion.div>

      {/* Removed custom style block */}
    </div>
  );
};

export default Truth;
