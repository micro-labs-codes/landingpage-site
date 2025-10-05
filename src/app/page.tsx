"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Truth from "@/components/Truth";
import Team from "@/components/Team";
import Services from "@/components/Services";
import BlogWorking from "@/components/BlogWorking";
import ContactPage from "@/components/ContactPage";

// The main page is now clean, simply importing and rendering the modular sections.
// Note: The Header (formerly Navbar) is now the site-wide sticky element.
export default function Home() {
  return (
    <div className="bg-white">
      {/* The Header component provides the sticky navigation, 
        making the separate <Navbar /> component unnecessary if integrated here.
      */}
      <Header />

      <main>
        <Hero />
        <Truth />
        <Team />
        <Services />
        <BlogWorking />
        {/* ContactPage component contains the form and the footer */}
        <ContactPage />
      </main>
    </div>
  );
}
