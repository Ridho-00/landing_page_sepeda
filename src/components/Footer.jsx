"use client";

import { MapPin, Clock, Mail, ArrowUp } from "lucide-react";
import { siteConfig } from "../config";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#060606] border-t border-zinc-950/80 py-16 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* About Workshop info */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center font-bebas text-black font-bold text-lg tracking-wider">
              T
            </div>
            <span className="font-bebas text-xl sm:text-2xl tracking-widest text-zinc-100">
              TRACK & GEAR <span className="text-primary">CUSTOM</span>
            </span>
          </div>
          <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed max-w-sm mt-2">
            Bengkel spesialis custom build, modifikasi frame, dan upgrade komponen sepeda fixed-gear di Jakarta. Kami mengutamakan kekuatan, kestabilan, dan kepuasan berkendara.
          </p>
        </div>

        {/* Technical Specification and links */}
        <div className="md:col-span-4 flex flex-col gap-4">
          <h4 className="font-bebas text-lg tracking-wider text-zinc-200 uppercase">
            Kontak & Alamat
          </h4>
          <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-500">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{siteConfig.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-primary shrink-0" />
              <span>{siteConfig.hours}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <span>{siteConfig.email}</span>
            </li>
          </ul>
        </div>

        {/* Socials & Scroll to Top */}
        <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-8">
          <div>
            <h4 className="font-bebas text-lg tracking-wider text-zinc-200 uppercase md:text-right mb-4">
              Social Media
            </h4>
            <div className="flex gap-4">
              <a
                href={siteConfig.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-sm bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-primary hover:border-zinc-800 transition-colors"
                aria-label="Instagram Page"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>


          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-sm bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-primary hover:border-zinc-850 transition-colors cursor-pointer self-start md:self-auto"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-950/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-zinc-600 text-[10px] sm:text-xs">
        <p>&copy; {new Date().getFullYear()} Track & Gear Custom. All rights reserved.</p>
        <p className="font-mono tracking-wider">PRECISE // NO BRAKES // URBAN SPEED</p>
      </div>
    </footer>
  );
}
