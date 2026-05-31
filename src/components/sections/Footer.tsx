"use client";

import React from "react";
import { Mail, MapPin } from "lucide-react";
import { TranslationDictionary } from "@/utils/i18n";

interface FooterProps {
  dict: TranslationDictionary;
  onNavClick: (id: string) => void;
}

export const Footer = ({ dict, onNavClick }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: dict.navHome, id: "home" },
    { label: dict.navAbout, id: "about" },
    { label: dict.navVentures, id: "ventures" },
    { label: dict.navSkills, id: "skills" },
    { label: dict.navTimeline, id: "timeline" },
    { label: dict.navContact, id: "contact" },
  ];

  return (
    <footer className="relative bg-obsidian-950 border-t border-white/5 py-12 px-6 sm:px-12 z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Branding & Monogram */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-gold-400/30 flex items-center justify-center bg-gold-400/5 shadow-[0_0_10px_rgba(212,175,55,0.15)]">
            <span className="preloader-monogram font-serif text-lg font-extrabold text-gold-400">ARC</span>
          </div>
          <div className="text-left">
            <h4 className="text-white text-sm font-bold tracking-wider font-serif">
              Atharva R. Chaurasiya
            </h4>
            <p className="text-gold-400/70 text-xxs font-semibold uppercase tracking-widest">
              Executive Portfolio
            </p>
          </div>
        </div>

        {/* Navigation Channels */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          {links.map((link, idx) => (
            <button
              key={idx}
              onClick={() => onNavClick(link.id)}
              className="text-xs sm:text-sm font-medium tracking-wider text-obsidian-300 hover:text-gold-400 transition-colors uppercase cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Details & Copyright */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-1">
          <p className="text-obsidian-400 text-xs font-light">
            &copy; {currentYear} Atharva Rakesh Chaurasiya. All rights reserved.
          </p>
          <p className="text-gold-400/50 text-xxs font-light tracking-wide">
            Designed for World-Class Business Leadership
          </p>
        </div>

      </div>
    </footer>
  );
};
