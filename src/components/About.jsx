"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, Compass } from "lucide-react";

export default function About() {
  const pillars = [
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: "KECEPATAN",
      desc: "Setiap bagian didesain untuk transfer daya optimal. Gesekan minimal, akselerasi maksimal.",
    },
    {
      icon: <Compass className="w-6 h-6 text-primary" />,
      title: "PRESISI FRAME",
      desc: "Pengelasan, kelurusan frame, dan chainline diukur millimeter demi millimeter demi stabilitas tinggi.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "KETAHANAN STREET",
      desc: "Komponen terpilih yang kuat menghadapi jalanan aspal perkotaan yang keras secara konsisten.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Side: Studio Frame Build Photo */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full aspect-square max-w-[400px] border border-zinc-900 bg-zinc-950 rounded-lg relative shadow-2xl overflow-hidden group"
          >
            <Image
              src="/images/about-bike.jpg"
              alt="Track & Gear Custom precise fixed-gear frame build side profile"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 400px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

            {/* Technical labeling */}
            <div className="absolute top-4 left-4 font-mono text-[9px] text-zinc-400 tracking-wider">
              GEOMETRY SCHEMATIC V1.0b // TRACK
            </div>
            <div className="absolute bottom-4 right-4 font-mono text-[9px] text-primary tracking-wider">
              T&G PRECISE FRAME BUILD
            </div>
          </motion.div>
        </div>

        {/* Right Side: Text & Pillar Grid */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-bebas text-zinc-500 text-lg tracking-widest uppercase">TENTANG KAMI</h2>
            <h3 className="font-archivo text-3xl sm:text-4xl md:text-5xl tracking-tight text-white uppercase mt-2">
              MENOLAK STANDAR,<br />
              <span className="text-primary italic">MENGUTAMAKAN KARAKTER.</span>
            </h3>
            <p className="mt-6 text-zinc-400 leading-relaxed max-w-xl text-sm sm:text-base">
              Berawal dari kecintaan terhadap budaya velodrome dan kecepatan di jalanan urban, <span className="text-white font-semibold">Track & Gear Custom</span> didirikan untuk merakit sepeda fixed-gear yang tidak hanya indah dipandang, tetapi memiliki presisi berkendara yang murni. Kami merancang setiap sepeda secara khusus menyesuaikan berat badan, tinggi badan, dan gaya berkendara penggunanya.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-zinc-950/40 border border-zinc-900 p-6 rounded-sm hover:border-zinc-800 transition-colors"
              >
                <div className="mb-4">{pillar.icon}</div>
                <h4 className="font-bebas text-zinc-200 text-lg tracking-wider">{pillar.title}</h4>
                <p className="text-zinc-500 text-xs mt-2 leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
