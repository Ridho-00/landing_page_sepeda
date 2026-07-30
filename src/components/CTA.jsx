"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { siteConfig } from "../config";

export default function CTA() {
  return (
    <section id="cta" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(204,255,0,0.05),transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-orange-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-zinc-950/80 border border-zinc-900 rounded-lg p-10 sm:p-16 text-center shadow-2xl relative overflow-hidden group"
        >
          {/* Subtle decoration lines */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-orange-accent to-primary" />
          
          <div className="max-w-2xl mx-auto">
            <span className="font-bebas text-zinc-500 text-lg tracking-widest uppercase">
              MULAI RAKITANMU SEKARANG
            </span>
            
            <h2 className="font-archivo text-3xl sm:text-4xl md:text-5xl text-white uppercase mt-4 leading-tight">
              Punya Konsep Sepeda Impian?<br />
              <span className="text-primary italic">Mari Wujudkan Bersama.</span>
            </h2>
            
            <p className="text-zinc-400 text-sm sm:text-base mt-6 leading-relaxed max-w-lg mx-auto">
              Konsultasikan frame, ukuran fitting, dan pemilihan rasio gigi yang paling cocok dengan kebutuhan riding harianmu secara gratis.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={siteConfig.waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-sm bg-primary text-black hover:bg-primary/95 font-bold tracking-wider uppercase transition-all duration-300 neon-glow hover:scale-[1.02] w-full sm:w-auto"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                Mulai Konsultasi (WA)
              </a>
              
              <a
                href="https://instagram.com/trackgear.custom"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-sm border border-zinc-800 bg-zinc-900/10 hover:border-zinc-700 text-zinc-300 hover:text-white font-bold tracking-wider uppercase transition-all duration-300 w-full sm:w-auto"
              >
                Ikuti Instagram
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
