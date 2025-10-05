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
      staggerChildren: 0.1, // Delay between main elements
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

// --- Internal Component: Footer (Motion applied) ---
const LightFooter = () => (
  <motion.footer
    className="bg-white text-gray-700 py-16 px-4 sm:px-6 md:px-12 lg:px-24 border-t border-gray-100"
    initial="hidden"
    whileInView="visible"
    variants={containerVariants}
    viewport={{ once: true, amount: 0.3 }}
  >
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start">
      {/* Logo/Shapes Section */}
      <motion.div className="mb-12 lg:mb-0" variants={itemVariants}>
        <p className="text-xl font-urbanist font-black text-black mb-4">
          MICRO LABS
        </p>
        {/* Placeholder shapes from original image, styled faintly */}
        <div className="flex space-x-2 text-gray-300 opacity-70">
          <div className="w-4 h-4 border border-current rounded-sm"></div>
          <div className="w-4 h-4 rounded-full border border-current"></div>
          <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-b-[14px] border-l-transparent border-r-transparent border-b-current"></div>
        </div>
      </motion.div>

      {/* Navigation Columns */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 gap-x-12 gap-y-8 lg:gap-x-24"
        variants={containerVariants}
      >
        {/* Column 1: Start */}
        <motion.div variants={itemVariants}>
          <h4 className="font-urbanist font-bold text-black mb-4 uppercase tracking-wider text-sm">
            Start
          </h4>
          <ul className="space-y-3 font-inter text-gray-700 text-sm">
            <li>
              <a href="#" className="hover:text-black transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition-colors">
                Philosophy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition-colors">
                Team
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Column 2: Labs */}
        <motion.div variants={itemVariants}>
          <h4 className="font-urbanist font-bold text-black mb-4 uppercase tracking-wider text-sm">
            Labs
          </h4>
          <ul className="space-y-3 font-inter text-gray-700 text-sm">
            <li>
              <a href="#" className="hover:text-black transition-colors">
                Products
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition-colors">
                Blogs
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Column 3: Contact */}
        <motion.div variants={itemVariants}>
          <h4 className="font-urbanist font-bold text-black mb-4 uppercase tracking-wider text-sm">
            Contact
          </h4>
          <ul className="space-y-3 font-inter text-gray-700 text-sm">
            <li>
              <a href="#" className="hover:text-black transition-colors">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition-colors">
                Join Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition-colors">
                FAQ
              </a>
            </li>
          </ul>
        </motion.div>
      </motion.div>
    </div>

    <motion.div
      className="text-center mt-16 text-gray-500 text-xs"
      variants={itemVariants}
    >
      © {new Date().getFullYear()} Micro Labs. All Rights Reserved.
    </motion.div>
  </motion.footer>
);

// --- Main Component: Contact Page ---
const ContactPage = () => {
  // Simple handler to prevent page reload on form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted (placeholder action)");
    // In a real app, you would handle API submission here
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 1. Header Section */}
      <section className="bg-white pt-24 pb-16 px-4 sm:px-6 md:px-12 lg:px-24">
        <motion.div
          className="max-w-7xl mx-auto"
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true, amount: 0.5 }}
        >
          <div className="max-w-3xl text-left">
            <motion.p
              className="font-inter text-lg text-gray-600 mb-3 uppercase tracking-widest font-medium"
              variants={itemVariants}
            >
              GET IN TOUCH
            </motion.p>
            <motion.h1
              className="font-urbanist text-6xl md:text-7xl font-black text-black leading-tight tracking-tighter"
              variants={itemVariants}
            >
              Ready to Talk?
            </motion.h1>
            <motion.p
              className="font-inter text-xl text-gray-700 mt-6"
              variants={itemVariants}
            >
              Whether you have a technical challenge, a collaboration proposal,
              or just want to chat about product development, we'd love to hear
              from you.
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* 2. Contact Form Section */}
      <section className="flex-grow bg-white py-8 lg:py-16 px-4 sm:px-6 md:px-12 lg:px-24">
        <motion.div
          className="max-w-7xl mx-auto"
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.div className="max-w-lg lg:max-w-xl" variants={itemVariants}>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Name and Email Row */}
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Name Input */}
                <div className="flex-1">
                  <label
                    htmlFor="name"
                    className="block text-sm font-inter text-black mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Jone Smith"
                    className="w-full p-4 bg-gray-100 border border-gray-200 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all duration-200 placeholder-gray-500"
                  />
                </div>

                {/* Email Input */}
                <div className="flex-1">
                  <label
                    htmlFor="email"
                    className="block text-sm font-inter text-black mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="jone@fromer.com"
                    className="w-full p-4 bg-gray-100 border border-gray-200 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all duration-200 placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Message Textarea */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-inter text-black mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows="6"
                  placeholder="Your message..."
                  className="w-full p-4 bg-gray-100 border border-gray-200 text-black rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all duration-200 placeholder-gray-500 resize-none"
                ></textarea>
              </div>

              {/* Submit Button (Black background, white text) */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 bg-black text-white font-urbanist font-bold text-lg rounded-xl hover:bg-gray-800 transition-colors duration-200 shadow-xl transform hover:scale-[1.005]"
                >
                  Submit
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. Footer Section */}
      <LightFooter />

      {/* Removed custom CSS animation block as Framer Motion is used */}
    </div>
  );
};

export default ContactPage;
