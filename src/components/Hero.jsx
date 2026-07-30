"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { siteConfig } from "../config";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden carbon-grid"
    >
      {/* Background Neon Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-orange-accent/10 blur-[100px] pointer-events-none" />

      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#080808] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12 relative z-10">
        {/* Hero Text Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            FIXED GEAR SPECIALIST
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-archivo text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight text-white uppercase"
          >
            Rakit Sepeda <br />
            <span className="text-primary italic neon-text-glow">Impianmu.</span> <br />
            Cepat, Presisi, <br />
            <span className="relative">
              Tanpa Rem.
              <span className="absolute left-0 bottom-1 w-full h-1.5 bg-orange-accent" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-zinc-400 text-sm sm:text-base md:text-lg max-w-xl font-normal leading-relaxed"
          >
            Kami menggabungkan frame berkualitas tinggi dengan komponen presisi pilihan Anda untuk menghasilkan sepeda fixed-gear street riding atau track velodrome terbaik.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href={siteConfig.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-8 py-4 rounded-sm bg-primary text-black hover:bg-primary/95 font-bold tracking-wider uppercase transition-all duration-300 neon-glow hover:scale-[1.02]"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              Konsultasi Sekarang
            </a>
            <a
              href="#gallery"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-sm border border-zinc-800 bg-zinc-950/30 hover:border-zinc-700 text-zinc-300 hover:text-white font-bold tracking-wider uppercase transition-colors"
            >
              Lihat Hasil Rakitan
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Hero Image / Display */}
        <div className="lg:col-span-5 relative w-full aspect-[4/3] lg:aspect-square flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full h-full rounded-lg overflow-hidden border border-zinc-900 bg-zinc-950/20 group"
          >
            {/* Ambient ring glow behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-orange-accent/5 opacity-50 pointer-events-none" />

            <Image
              src="/images/hero-bike.png"
              alt="Track & Gear Custom Build fixed-gear bicycle close-up detail"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            {/* Vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent pointer-events-none" />

            {/* Floating mechanical detail overlay */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md border border-zinc-800/80 p-4 rounded-sm flex items-center justify-between">
              <div>
                <p className="text-zinc-500 text-[10px] font-bold tracking-widest uppercase">LATEST BUILD</p>
                <h4 className="text-white font-bebas text-lg tracking-wider">MATTE CARBON & NEON LIME 52CM</h4>
              </div>
              <div className="text-right">
                <p className="text-primary font-bold text-sm tracking-wider uppercase">READY TO RIDE</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
