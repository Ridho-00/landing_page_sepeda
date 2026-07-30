"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Bikin custom build frame steel lugged di sini bener-bener presisi. Chainline lurus banget, suara rantai senyap. Riding di jalanan Jakarta tiap hari ga ada masalah. Terbaik!",
      author: "Aditya Pratama",
      role: "Street Rider, Jakarta",
      rating: 5,
    },
    {
      quote: "Part upgrade hub Phil Wood dan velg HplusSon dikerjain cepet banget dan tension spokesnya bener-bener rigid. Sepeda jadi enteng dan responsif pas diajak sprint.",
      author: "Bagus Setiawan",
      role: "Track Cyclist",
      rating: 5,
    },
    {
      quote: "Sangat teliti. Masalah chainline serong yang di bengkel lain dibilang ga bisa diakalin, di sini diukur ulang pake caliper dan diganti spacer BB-nya sampe lurus sempurna.",
      author: "Dimas Nugraha",
      role: "Fixed Gear Enthusiast",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#080808] relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary font-bebas text-lg tracking-widest uppercase"
          >
            TESTIMONI
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-archivo text-3xl sm:text-4xl md:text-5xl text-white uppercase mt-2"
          >
            APA KATA <span className="text-primary italic">RIDER KAMI?</span>
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-zinc-950/40 border border-zinc-900 rounded-lg p-8 flex flex-col justify-between hover:border-zinc-800 transition-colors shadow-lg relative"
            >
              <Quote className="w-8 h-8 text-primary/10 absolute top-6 right-8 pointer-events-none" />

              <div>
                {/* Rating stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-primary fill-current" />
                  ))}
                </div>
                
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed italic font-normal">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-900">
                <h4 className="font-bebas text-lg text-zinc-100 tracking-wider">
                  {item.author}
                </h4>
                <p className="text-zinc-500 text-[10px] uppercase tracking-wide font-mono mt-0.5">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
