"use client";

import { motion } from "framer-motion";
import { Bike, Sparkles, Wrench, ArrowUpRight } from "lucide-react";
import { siteConfig } from "../config";

export default function Services() {
  const services = [
    {
      icon: <Bike className="w-8 h-8 text-primary" />,
      title: "Full Custom Build",
      desc: "Layanan perakitan menyeluruh dari pemilihan geometri frame, rasio gir, kombinasi wheelset, hingga finishing cat custom untuk performa maksimal dan style yang unik.",
      features: ["Konsultasi Fitting Tubuh", "Pilihan Ratio Gear Akurat", "Finishing Premium & Coating"],
      accent: "primary",
    },
    {
      icon: <Sparkles className="w-8 h-8 text-orange-accent" />,
      title: "Part Upgrades",
      desc: "Dongkrak performa sepedamu dengan komponen-komponen kelas atas pilihan kami. Crankset stiffness tinggi, hub super loncer, rantai racing, dan ban dengan cengkeraman maksimal.",
      features: ["Carbon & Alloy Components", "High-Stiffness Cranksets", "Ceramic Bearing Overhaul"],
      accent: "orange-accent",
    },
    {
      icon: <Wrench className="w-8 h-8 text-primary" />,
      title: "Professional Maintenance",
      desc: "Menjaga performa tetap tajam dengan pembersihan mendalam, kalibrasi ketegangan rantai, balancing/truing wheelset presisi, dan pelumasan ulang seluruh bearing.",
      features: ["Truing Roda Presisi", "Pembersihan Karbon Aman", "Tune-up Chainline Instan"],
      accent: "primary",
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#080808] relative overflow-hidden">
      {/* Background neon effect */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-orange-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary font-bebas text-lg tracking-widest uppercase"
          >
            LAYANAN UTAMA
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-archivo text-3xl sm:text-4xl md:text-5xl text-white uppercase mt-2"
          >
            BAGAIMANA KAMI <span className="text-primary italic">MEMBANTUMU?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-500 text-sm sm:text-base mt-4"
          >
            Kami melayani segala kebutuhan seputar sepeda fixed-gear Anda dengan keahlian mekanik berpengalaman tinggi dan kecintaan terhadap detail.
          </motion.p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-zinc-950/60 border border-zinc-900 rounded-lg p-8 flex flex-col justify-between hover:border-zinc-800 transition-all group hover:bg-zinc-950 shadow-xl"
            >
              <div>
                <div className="mb-6 p-3 w-fit rounded-sm bg-zinc-900 border border-zinc-800/80 group-hover:border-zinc-700 transition-colors">
                  {service.icon}
                </div>
                <h3 className="font-bebas text-2xl tracking-wider text-zinc-100 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-zinc-400 text-xs sm:text-sm mt-4 leading-relaxed font-normal">
                  {service.desc}
                </p>

                {/* Features Checklist */}
                <ul className="mt-6 space-y-2 border-t border-zinc-900 pt-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-zinc-500 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <a
                  href={siteConfig.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest ${
                    service.accent === "primary" ? "text-primary hover:text-primary/80" : "text-orange-accent hover:text-orange-accent/80"
                  } transition-colors`}
                >
                  Pesan Layanan
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
