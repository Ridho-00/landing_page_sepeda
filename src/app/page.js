"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080808] text-zinc-100 flex flex-col font-sans select-none">
      {/* Navigation bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <Hero />

        {/* Tentang Kami (About Us) Section */}
        <About />

        {/* Layanan Utama (Services) Section */}
        <Services />

        {/* Portofolio (Gallery) Section */}
        <Gallery />

        {/* Testimoni (Testimonials) Section */}
        <Testimonials />

        {/* Closing CTA Banner */}
        <CTA />
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
}
