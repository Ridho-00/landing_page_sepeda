"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);

  const galleryItems = [
    {
      id: 1,
      title: "Matte Carbon Track Build",
      category: "Full Custom Build",
      src: "/images/hero-bike.png",
      isImage: true,
      specs: [
        "Frame: T&G Carbon Aero 52cm",
        "Wheelset: Carbon Rim 60mm with Miche Primato Hubs",
        "Crankset: Rotor Aldhu Track 49T",
        "Cockpit: Deda Elementi Pista",
      ],
    },
    {
      id: 2,
      title: "Precise Cog & Hub Alignment",
      category: "Drivetrain",
      svgType: "hub",
      isImage: false,
      specs: [
        "Hub: Phil Wood High Flange Track 32H",
        "Cog: Euro-Asia Imports Gold Medal Pro 17T",
        "Lockring: Phil Wood Stainless Steel",
        "Chainline: 42.0mm Perfect alignment",
      ],
    },
    {
      id: 3,
      title: "Lugged Steel Frame Details",
      category: "Custom Painting",
      svgType: "frame",
      isImage: false,
      specs: [
        "Material: Columbus Spirit HSS Tubing",
        "Fork: Custom Crown Lugged Steel 1-1/8\"",
        "Lug Detailing: Hand-polished Chrome Plated",
        "Paint: Matte Metallic Carbon w/ Neon Yellow Accents",
      ],
    },
    {
      id: 4,
      title: "Stiff Crankset Assembly",
      category: "Part Upgrades",
      svgType: "crank",
      isImage: false,
      specs: [
        "Crankset: Sugino 75 DD2 Direct Drive 165mm",
        "Chainring: Sugino Zen 51T CNC Black",
        "Chain: Izumi Super Toughness Gold/Black",
        "Bottom Bracket: Sugino Ceramic Outer BB",
      ],
    },
  ];

  const renderSVGPlaceholder = (type, highlightColor = "#ccff00") => {
    switch (type) {
      case "hub":
        return (
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-zinc-700 bg-zinc-950 p-12 transition-all group-hover:scale-105 duration-700">
            <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="1" />
            <circle cx="50" cy="50" r="12" stroke={highlightColor} strokeWidth="1.5" />
            {Array.from({ length: 16 }).map((_, i) => {
              const angle = (i * Math.PI) / 8;
              const x1 = (50 + 22 * Math.cos(angle)).toFixed(4);
              const y1 = (50 + 22 * Math.sin(angle)).toFixed(4);
              const x2 = (50 + 35 * Math.cos(angle + 0.1)).toFixed(4);
              const y2 = (50 + 35 * Math.sin(angle + 0.1)).toFixed(4);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.5" />;
            })}
            <circle cx="50" cy="50" r="4" fill="#080808" stroke={highlightColor} strokeWidth="1.5" />
          </svg>
        );
      case "frame":
        return (
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-zinc-700 bg-zinc-950 p-12 transition-all group-hover:scale-105 duration-700">
            <path d="M 20,75 L 50,75 L 60,35 L 20,75" stroke="currentColor" strokeWidth="1" />
            <path d="M 50,75 L 90,35 L 60,35" stroke="currentColor" strokeWidth="1" />
            <path d="M 60,35 L 63,20" stroke={highlightColor} strokeWidth="1.5" />
            <line x1="56" y1="20" x2="70" y2="20" stroke={highlightColor} strokeWidth="1.5" />
            <circle cx="20" cy="75" r="8" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
            <circle cx="90" cy="35" r="8" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
          </svg>
        );
      case "crank":
        return (
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-zinc-700 bg-zinc-950 p-12 transition-all group-hover:scale-105 duration-700">
            <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="6" fill="#080808" stroke={highlightColor} strokeWidth="1.5" />
            <line x1="50" y1="50" x2="50" y2="15" stroke={highlightColor} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="50" cy="15" r="2.5" fill="#080808" stroke={highlightColor} strokeWidth="1.5" />
            {Array.from({ length: 5 }).map((_, i) => {
              const angle = (i * 2 * Math.PI) / 5;
              const x1 = (50 + 6 * Math.cos(angle)).toFixed(4);
              const y1 = (50 + 6 * Math.sin(angle)).toFixed(4);
              const x2 = (50 + 20 * Math.cos(angle)).toFixed(4);
              const y2 = (50 + 20 * Math.sin(angle)).toFixed(4);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" />;
            })}
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background Neon Glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-primary font-bebas text-lg tracking-widest uppercase"
          >
            PORTFOLIO RAKITAN
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-archivo text-3xl sm:text-4xl md:text-5xl text-white uppercase mt-2"
          >
            GALERI HASIL <span className="text-primary italic">KARYA KAMI</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-500 text-sm sm:text-base mt-4"
          >
            Setiap sepeda menceritakan kisahnya sendiri. Klik pada item galeri untuk melihat spesifikasi detail.
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setSelectedItem(item)}
              className="group relative aspect-square border border-zinc-900 bg-zinc-950/30 rounded-sm overflow-hidden cursor-pointer hover:border-zinc-700 transition-colors shadow-lg"
            >
              {/* Rendering Image or custom SVG based on availability */}
              {item.isImage ? (
                <div className="relative w-full h-full overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              ) : (
                <div className="relative w-full h-full flex items-center justify-center bg-zinc-950 overflow-hidden">
                  {renderSVGPlaceholder(item.svgType)}
                </div>
              )}

              {/* Hover overlay info */}
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <Maximize2 className="w-5 h-5 text-primary absolute top-4 right-4" />
                <span className="text-[10px] font-bold text-primary tracking-widest uppercase mb-1">
                  {item.category}
                </span>
                <h4 className="font-bebas text-xl text-white tracking-wider">
                  {item.title}
                </h4>
                <p className="text-[10px] text-zinc-400 mt-1 uppercase font-mono">
                  Spec detail &rarr;
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox / Spec Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-950 border border-zinc-800 rounded-lg max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors z-20 focus:outline-none bg-black/40 p-1.5 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Visual Side */}
              <div className="relative aspect-square md:aspect-auto md:h-full bg-zinc-950 border-b md:border-b-0 md:border-r border-zinc-900 flex items-center justify-center overflow-hidden">
                {selectedItem.isImage ? (
                  <Image
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 bg-zinc-950">
                    {renderSVGPlaceholder(selectedItem.svgType, "#ff5500")}
                  </div>
                )}
              </div>

              {/* Specs Side */}
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-primary tracking-widest uppercase">
                    {selectedItem.category}
                  </span>
                  <h3 className="font-bebas text-3xl text-white tracking-wider mt-2 border-b border-zinc-900 pb-4">
                    {selectedItem.title}
                  </h3>

                  <div className="mt-6">
                    <h5 className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider mb-3">
                      Spesifikasi Mekanikal //
                    </h5>
                    <ul className="space-y-3">
                      {selectedItem.specs.map((spec, index) => (
                        <li key={index} className="text-zinc-300 text-xs font-mono flex items-start gap-2">
                          <span className="text-primary mt-0.5">&raquo;</span>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-zinc-900 pt-6">
                  <p className="text-zinc-500 text-[10px] leading-relaxed">
                    Setiap bagian pada build di atas dikonfigurasi secara kustom demi mencapai chainline yang paling senyap dan lurus.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
