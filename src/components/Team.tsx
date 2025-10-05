"use client";

import React from "react";
import { motion } from "framer-motion";

// --- Framer Motion Variants ---

// Container variant for staggered reveal when section enters view
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Faster stagger for the smaller cards
      delayChildren: 0.1,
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

// --- Placeholder Team Data ---
const teamMembers = [
  {
    name: "Alex Chen",
    role: "Co-Founder / Full-Stack",
    img: "https://placehold.co/400x400/000000/F0F0F0?text=A.C.",
  },
  {
    name: "Sarah Lee",
    role: "Co-Founder / Product Design",
    img: "https://placehold.co/400x400/000000/F0F0F0?text=S.L.",
  },
  {
    name: "Marcus Hill",
    role: "ML Engineer / Data Science",
    img: "https://placehold.co/400x400/000000/F0F0F0?text=M.H.",
  },
  {
    name: "Chloe Wang",
    role: "Frontend Developer",
    img: "https://placehold.co/400x400/000000/F0F0F0?text=C.W.",
  },
  // Adding a few more for a substantial team feel
  {
    name: "Jordan Smith",
    role: "Strategy & Operations",
    img: "https://placehold.co/400x400/000000/F0F0F0?text=J.S.",
  },
  {
    name: "Emily Davis",
    role: "UI/UX Specialist",
    img: "https://placehold.co/400x400/000000/F0F0F0?text=E.D.",
  },
  {
    name: "Ben Carter",
    role: "Backend Architect",
    img: "https://placehold.co/400x400/000000/F0F0F0?text=B.C.",
  },
  {
    name: "Priya Sharma",
    role: "Data Analyst",
    img: "https://placehold.co/400x400/000000/F0F0F0?text=P.S.",
  },
];

// --- Internal Component: Team Member Card ---
const TeamMemberCard = ({ member }) => (
  <motion.div
    className="flex flex-col items-start text-left p-2 md:p-4 rounded-xl transition-shadow duration-300 hover:shadow-xl hover:shadow-gray-200"
    variants={itemVariants}
  >
    <div className="w-full aspect-square mb-4 rounded-xl overflow-hidden shadow-lg border border-gray-200">
      {/* Placeholder Image */}
      <img
        src={member.img}
        alt={member.name}
        className="w-full h-full object-cover rounded-xl transition-transform duration-500 hover:scale-[1.05]"
        // Added onError for robustness
        onError={(e) => {
          e.target.onerror = null;
          e.target.src =
            "https://placehold.co/400x400/000000/F0F0F0?text=Profile";
        }}
      />
    </div>
    <h3 className="font-urbanist text-xl md:text-2xl font-black text-black leading-tight tracking-tight mt-1">
      {member.name}
    </h3>
    <p className="font-inter text-base text-gray-500 mt-1">{member.role}</p>
  </motion.div>
);

const Team = () => {
  return (
    // Outer Container: Consistent responsive padding and centering logic
    <div className="bg-white text-black min-h-screen flex flex-col items-center px-4 sm:px-6 md:px-12 lg:px-24 py-24 lg:py-36">
      {/* Header Section and Description - Wrapper for animation */}
      <motion.div
        className="max-w-7xl w-full mb-20 mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Main Heading (Now smaller) */}
        <motion.h1
          className="font-urbanist font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.0] tracking-tighter mb-12 text-left"
          variants={itemVariants}
        >
          Our Team
        </motion.h1>

        {/* Description with Mixed Opacity (Now smaller) - Wrapper for smooth entrance */}
        <motion.div className="max-w-6xl" variants={itemVariants}>
          <p className="font-urbanist font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-[1.1] tracking-tight text-left">
            {/* Keeping the complex span structure for visual effect */}
            <span className="text-black transition-opacity duration-300">
              We're a network of{" "}
            </span>
            <span className="text-gray-400 opacity-40 hover:opacity-100 transition-opacity duration-300">
              passionate
            </span>
            <br />
            <span className="text-gray-400 opacity-40 hover:opacity-100 transition-opacity duration-300">
              student creators fueled by
            </span>
            <br />
            <span className="text-black transition-opacity duration-300">
              curiosity,{" "}
            </span>
            <span className="text-gray-400 opacity-40 hover:opacity-100 transition-opacity duration-300">
              built by coders,
            </span>
            <br />
            <span className="text-gray-400 opacity-40 hover:opacity-100 transition-opacity duration-300">
              designers, & dreamers, and
            </span>
            <br />
            <span className="text-black transition-opacity duration-300">
              ready to turn bold ideas
            </span>
            <br />
            <span className="text-gray-400 opacity-40 hover:opacity-100 transition-opacity duration-300">
              into reality.
            </span>
          </p>
        </motion.div>
      </motion.div>

      {/* --- Team Member Grid --- */}
      <motion.div
        className="w-full max-w-7xl mx-auto mb-20 md:mb-32 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-12 gap-x-6 sm:gap-x-8 md:gap-x-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {teamMembers.map((member, index) => (
          <TeamMemberCard key={index} member={member} />
        ))}
      </motion.div>

      {/* --- CTA Section --- */}
      <motion.div
        className="w-full max-w-7xl mx-auto"
        variants={itemVariants} // Using the item variant for a single, delayed entry
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className="bg-black text-white p-12 md:p-16 lg:p-20 rounded-3xl">
          <h2 className="font-urbanist font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
            Want to join us?
          </h2>
          <p className="font-inter text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl">
            We're always looking for passionate creators who want to build,
            learn, and grow together.
          </p>
          <a
            href="#"
            className="inline-block bg-white text-black px-8 py-4 rounded-full font-inter font-semibold text-lg hover:bg-gray-200 transition-colors duration-300 shadow-xl"
          >
            Get in Touch
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default Team;
