"use client";

import React from "react";
import { motion } from "framer-motion";

// --- Framer Motion Variants ---

// Variant for headline/intro text (fade in up)
const headerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

// Container variant for staggered grid reveal
const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Delay between card animations
    },
  },
};

// Card variant (subtle pop and fade-in-up)
const cardItemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 18,
    },
  },
};

// --- Custom Icon Definitions (Lucide-style SVGs) ---

// Icon for Full-Stack Engineering
const CodeIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="40"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="16 18 22 12 16 6"></polyline>
    <polyline points="8 6 2 12 8 18"></polyline>
  </svg>
);

// Icon for Product Design & Strategy
const DraftingCompassIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="40"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="5" r="3"></circle>
    <path d="M19 12v7a2 2 0 0 1-2 2h-6"></path>
    <path d="M15 17L9 21"></path>
    <path d="M8 17l-3 4"></path>
    <path d="M8 5v.5a3 3 0 0 1-3 3"></path>
    <path d="M16 5v.5a3 3 0 0 0 3 3"></path>
  </svg>
);

// Icon for Data & ML Implementation
const BarChartIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="40"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" x2="12" y1="20" y2="10"></line>
    <line x1="18" x2="18" y1="20" y2="4"></line>
    <line x1="6" x2="6" y1="20" y2="16"></line>
  </svg>
);

// --- Internal Component for Reusability: Service Card (Light Theme Transparent) ---
const ServiceCard = ({ title, description, IconComponent }) => {
  return (
    <motion.div
      className={`flex flex-col items-start justify-start p-8 md:p-10 rounded-2xl 
      bg-transparent border border-gray-200 
      shadow-xl shadow-gray-200/50 
      hover:shadow-2xl hover:shadow-gray-300/60 hover:bg-white 
      transition-all duration-300 transform hover:-translate-y-2`}
      variants={cardItemVariants}
    >
      {/* Icon background is subtle, icon color is black */}
      <div className="mb-6 p-3 rounded-xl bg-black/5 text-black">
        <IconComponent className="text-black" />
      </div>
      {/* Title is black */}
      <h3 className="font-urbanist text-2xl lg:text-3xl font-black mb-3 text-black text-left tracking-tight">
        {title}
      </h3>
      {/* Description is gray-700 */}
      <p className="font-inter text-base text-gray-700 text-left">
        {description}
      </p>
    </motion.div>
  );
};

// --- Main Component: Services Section (Light Theme) ---
const ServicesSection = () => {
  const services = [
    {
      title: "Full-Stack Engineering",
      description:
        "Developing scalable, robust, and modern web applications from API design (Go/Rust) to fast front-ends (React/Next.js). We prioritize performance and maintainability.",
      icon: CodeIcon,
    },
    {
      title: "Product Design & Strategy",
      description:
        "We shape product vision through detailed user research and rigorous A/B testing. Creating intuitive UI/UX that aligns with market trends and drives user retention.",
      icon: DraftingCompassIcon,
    },
    {
      title: "Data & ML Implementation",
      description:
        "Integrating machine learning models for intelligent automation, predictive analytics, and personalized user experiences. Focused on clean data pipelines and efficient training.",
      icon: BarChartIcon,
    },
  ];

  return (
    <section
      // Root background changed back to light theme
      className="bg-gray-50 text-black py-24 lg:py-36 px-4 sm:px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header: Products News */}
        <motion.div
          className="max-w-4xl mb-16 lg:mb-24 text-left"
          initial="hidden"
          whileInView="visible"
          variants={gridContainerVariants}
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.h2
            // Text color for light theme
            className="font-urbanist text-5xl md:text-6xl font-black text-black leading-tight tracking-tighter"
            variants={headerItemVariants}
          >
            We are building innovative products, not just services.
          </motion.h2>
          <motion.p
            // Text color for light theme
            className="font-inter text-xl text-gray-700 mt-6"
            variants={headerItemVariants}
          >
            Stay tuned for major updates on our in-house ventures. We believe in
            prototyping tomorrow's tech today.
          </motion.p>
        </motion.div>

        {/* Section Header: Services */}
        <motion.div
          className="max-w-4xl mb-16 lg:mb-24 text-left pt-12"
          initial="hidden"
          whileInView="visible"
          variants={gridContainerVariants}
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.p
            // Text color for light theme
            className="font-inter text-lg text-gray-600 mb-3 uppercase tracking-widest font-bold"
            variants={headerItemVariants}
          >
            OUR CAPABILITIES
          </motion.p>
          <motion.h2
            // Text color for light theme
            className="font-urbanist text-5xl md:text-6xl font-black text-black leading-tight tracking-tighter"
            variants={headerItemVariants}
          >
            The Services We Offer.
          </motion.h2>
          <motion.p
            // Text color for light theme
            className="font-inter text-xl text-gray-700 mt-6"
            variants={headerItemVariants}
          >
            We bring a student-led, prototype-focused approach to solving
            real-world challenges, delivering sharp, high-quality technical
            outcomes.
          </motion.p>
        </motion.div>

        {/* Services Grid: Animated Grid Container */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          variants={gridContainerVariants}
          viewport={{ once: true, amount: 0.3 }}
        >
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              IconComponent={service.icon}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
