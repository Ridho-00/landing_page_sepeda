"use client";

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
        {/* Left Side: Technical Bicycle Blueprint SVG */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full aspect-square max-w-[400px] border border-zinc-900 bg-zinc-950 p-8 rounded-lg relative flex flex-col justify-center items-center shadow-2xl overflow-hidden group"
          >
            {/* Grid Pattern inside box */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:10px_10px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 pointer-events-none" />

            {/* Glowing Blueprint SVG */}
            <svg
              viewBox="0 0 200 150"
              fill="none"
              stroke="currentColor"
              className="w-full h-auto text-zinc-800 transition-colors duration-500 group-hover:text-primary/30"
              strokeWidth="0.75"
              strokeDasharray="2 2"
            >
              {/* Ground line */}
              <line x1="10" y1="130" x2="190" y2="130" stroke="#1f2937" strokeWidth="1" strokeDasharray="none" />
              
              {/* Wheels */}
              <circle cx="45" cy="100" r="30" stroke="#27272a" strokeWidth="1" />
              <circle cx="45" cy="100" r="3" fill="#ccff00" stroke="none" />
              <circle cx="155" cy="100" r="30" stroke="#27272a" strokeWidth="1" />
              <circle cx="155" cy="100" r="3" fill="#ccff00" stroke="none" />

              {/* Rear stays */}
              <line x1="45" y1="100" x2="80" y2="100" stroke="#ff5500" strokeWidth="1.2" strokeDasharray="none" /> {/* Chainstay */}
              <line x1="45" y1="100" x2="90" y2="50" stroke="#4b5563" /> {/* Seatstay */}

              {/* Main triangle */}
              <line x1="80" y1="100" x2="90" y2="50" stroke="#4b5563" /> {/* Seat tube */}
              <line x1="80" y1="100" x2="140" y2="50" stroke="#4b5563" /> {/* Downtube */}
              <line x1="90" y1="50" x2="138" y2="50" stroke="#4b5563" /> {/* Top tube */}
              
              {/* Headtube and Fork */}
              <line x1="138" y1="50" x2="142" y2="70" stroke="#ff5500" strokeWidth="1.2" strokeDasharray="none" /> {/* Headtube */}
              <line x1="140" y1="50" x2="155" y2="100" stroke="#4b5563" /> {/* Fork */}
              
              {/* Handlebar & stem */}
              <path d="M 138,50 L 134,44 L 126,44 L 126,48" stroke="#ccff00" strokeWidth="1" strokeDasharray="none" />
              
              {/* Crankset & Chainring */}
              <circle cx="80" cy="100" r="12" stroke="#ccff00" strokeWidth="1" />
              <line x1="80" y1="100" x2="72" y2="84" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="none" />
              
              {/* Chain */}
              <line x1="80" y1="88" x2="155" y2="100" stroke="#ccff00" strokeWidth="0.5" />
              <line x1="80" y1="112" x2="155" y2="100" stroke="#ccff00" strokeWidth="0.5" />

              {/* Saddle & seatpost */}
              <line x1="90" y1="50" x2="93" y2="35" stroke="#ccff00" strokeWidth="1.5" strokeDasharray="none" />
              <path d="M 86,35 L 102,35 L 98,32" stroke="#4b5563" strokeWidth="1" fill="#18181b" />
            </svg>

            {/* Technical labeling */}
            <div className="absolute top-4 left-4 font-mono text-[9px] text-zinc-500 tracking-wider">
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
              Berawal dari kecintaan terhadap budaya velodrome dan kecepatan di jalanan urban, **Track & Gear Custom** didirikan untuk merakit sepeda fixed-gear yang tidak hanya indah dipandang, tetapi memiliki presisi berkendara yang murni. Kami merancang setiap sepeda secara khusus menyesuaikan berat badan, tinggi badan, dan gaya berkendara penggunanya.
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
