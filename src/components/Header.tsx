import React from "react";

const navLinks = [
  // ... (navLinks array)
];

const Navbar = () => {
  return (
    // Outer Nav: Full width, sticky top, completely transparent for positioning
    <nav className="w-full mt-3 py-3 font-urbanist sticky top-0 z-50 ">
      {/* Inner Container: Centered, Rounded, and Padded */}
      <div
        // max-w-7xl (or any size) centers the content and exposes the rounded corners
        className="mx-auto max-w-7xl flex items-center justify-between
               
                   px-4 sm:px-6 md:px-10 py-3 
                   bg-white/90 backdrop-blur-sm 
                   rounded-2xl shadow-lg border border-gray-100 "
      >
        {/* 1. Logo and Desktop Links Group */}
        <div className="flex items-center gap-4 md:gap-10">
          {/* Logo */}
          <a
            href="#"
            className="font-black text-xl whitespace-nowrap text-gray-900"
          >
            Micro Labs
          </a>

          {/* Desktop Navigation Links (Hidden on small screens) */}
          <ul className="hidden md:flex gap-8 text-base text-gray-700">
            {navLinks.map((nav, index) => (
              <li
                key={index}
                className="hover:text-black transition duration-150"
              >
                <a href={nav.href}>{nav.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Contact Button */}
        <a
          href="#"
          className="bg-black px-4 py-2 rounded-full text-white text-sm font-medium shadow-xl cursor-pointer hover:bg-gray-800 transition duration-150"
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
