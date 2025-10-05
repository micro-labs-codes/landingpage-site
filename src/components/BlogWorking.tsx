"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

// --- Framer Motion Variants ---

// Container variant for staggered reveal
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Delay between main elements
    },
  },
};

// Item variant for subtle fade-in-up animation
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

// --- Main Component: Blog Announcement Page ---
const BlogWorking = () => {
  // State to manage the custom success message (replaces alert())
  const [isAlertSent, setIsAlertSent] = useState(false);

  const handleAlert = () => {
    setIsAlertSent(true);
    // Hide the success message after 3 seconds
    setTimeout(() => {
      setIsAlertSent(false);
    }, 3000);
  };

  return (
    // Outer Container: Consistent padding and minimum height
    <section className="bg-white min-h-[60vh] flex items-center justify-center py-24 lg:py-40 px-4 sm:px-6 md:px-12 lg:px-24">
      {/* Main Content Wrapper - Controlled by Framer Motion */}
      <motion.div
        className="max-w-4xl mx-auto text-left relative w-full"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        {/* Success Alert Message (Custom UI component to replace alert()) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: isAlertSent ? 1 : 0,
            scale: isAlertSent ? 1 : 0.8,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute right-0 top-0 bg-green-500 text-white p-3 rounded-xl shadow-2xl font-inter text-sm md:text-base z-20 whitespace-nowrap"
          style={{ visibility: isAlertSent ? "visible" : "hidden" }}
        >
          ✅ Noted! We'll let you know when the blog launches.
        </motion.div>

        {/* Headline Container */}
        <motion.div variants={itemVariants}>
          {/* Large, bold, black text */}
          <h2 className="font-urbanist text-6xl md:text-7xl lg:text-8xl font-black text-black leading-tight tracking-tighter">
            Working on Blogs.
          </h2>
        </motion.div>

        {/* Description Container */}
        <motion.div variants={itemVariants}>
          {/* Subdued gray text, larger for impact */}
          <p className="font-inter text-xl md:text-2xl text-gray-700 mt-6 max-w-2xl">
            Student-written stories and deep-dives launching soon.
            <strong className="text-black"> Watch this space!</strong>
          </p>
        </motion.div>

        {/* Button Container */}
        <motion.div className="mt-12" variants={itemVariants}>
          <button
            className="bg-black text-white font-urbanist font-medium text-lg py-3 px-8 rounded-full shadow-xl hover:bg-gray-800 transition-colors duration-300 transform hover:scale-[1.03]"
            onClick={handleAlert}
          >
            Get Launch Alerts
          </button>
        </motion.div>
      </motion.div>

      {/* Removed custom CSS animation block */}
    </section>
  );
};

export default BlogWorking;
