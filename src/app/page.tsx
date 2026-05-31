"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, ArrowUp } from "lucide-react";
import { translations, Language } from "@/utils/i18n";

// Core Components
import { CustomCursor } from "@/components/effects/CustomCursor";
import { ParticleField } from "@/components/effects/ParticleField";
import { AuroraBackground } from "@/components/effects/AuroraBackground";
import { Magnetic } from "@/components/effects/Magnetic";

// Sections
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Ventures } from "@/components/sections/Ventures";
import { Skills } from "@/components/sections/Skills";
import { Timeline } from "@/components/sections/Timeline";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Active translation dictionary
  const dict = translations[lang];

  useEffect(() => {
    // Pre-loader timer
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowScrollTop(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollToSection = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "mr" : "en"));
  };

  return (
    <>
      {/* Luxury spring cursor */}
      <CustomCursor />

      {/* Pre-loader Screen */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 w-full h-full bg-obsidian-950 z-999 flex flex-col items-center justify-center pointer-events-auto"
          >
            {/* Monogram emblem scale and glow */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="flex flex-col items-center space-y-4"
            >
              <div className="w-24 h-24 rounded-full border border-gold-400/25 bg-gold-400/5 flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.25)]">
                <span className="preloader-monogram font-serif text-4xl font-extrabold tracking-tight">
                  ARC
                </span>
              </div>
              <p className="text-gold-400/70 text-xs font-semibold uppercase tracking-widest pt-2">
                Atharva R. Chaurasiya
              </p>
              <div className="w-12 h-[1px] bg-gold-400/30 overflow-hidden relative">
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  className="absolute w-1/2 h-full bg-gold-400"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Body Wrap with gold ambient aurora background */}
      <AuroraBackground className="min-h-screen relative w-full overflow-hidden">
        {/* Golden drifting particle background */}
        <ParticleField />

        {/* Floating Glass Header Navigation */}
        <header
          className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 px-6 sm:px-12 py-4 ${
            scrolled
              ? "bg-obsidian-950/75 backdrop-blur-xl border-b border-white/5 shadow-2xl py-3"
              : "bg-transparent py-5"
          }`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => handleScrollToSection("home")}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full border border-gold-400/20 bg-gold-400/5 flex items-center justify-center transition-colors group-hover:border-gold-400/50">
                <span className="font-serif text-sm font-bold text-gold-400">ARC</span>
              </div>
              <span className="hidden sm:block text-white text-xs sm:text-sm font-bold tracking-wider font-serif group-hover:text-gold-300 transition-colors">
                ATHARVA R.C.
              </span>
            </button>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-8">
              {[
                { label: dict.navHome, id: "home" },
                { label: dict.navAbout, id: "about" },
                { label: dict.navVentures, id: "ventures" },
                { label: dict.navSkills, id: "skills" },
                { label: dict.navTimeline, id: "timeline" },
                { label: dict.navContact, id: "contact" },
              ].map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleScrollToSection(link.id)}
                  className="text-xs font-semibold tracking-wider text-obsidian-300 hover:text-gold-400 transition-colors uppercase cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Language and Contact buttons */}
            <div className="flex items-center gap-4">
              {/* Language Switch Toggle */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/5 hover:border-gold-400/30 text-obsidian-300 hover:text-gold-400 text-xs font-bold tracking-wider uppercase transition-all bg-white/2 cursor-pointer"
                title="Toggle Language"
              >
                <Globe className="w-3.5 h-3.5" />
                {lang === "en" ? "EN" : "MR"}
              </button>

              {/* Header CTA let's talk */}
              <button
                onClick={() => handleScrollToSection("contact")}
                className="hidden sm:flex px-4 py-2 rounded-full border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-obsidian-950 font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-[0_0_10px_rgba(212,175,55,0.08)] hover:shadow-[0_0_15px_rgba(212,175,55,0.25)]"
              >
                {dict.navContact}
              </button>
            </div>
          </div>
        </header>

        {/* Primary Page Assembly */}
        <main className="w-full flex flex-col justify-start">
          <Hero dict={dict} onContactClick={() => handleScrollToSection("contact")} />
          <About dict={dict} />
          <Ventures dict={dict} />
          <Skills dict={dict} />
          <Timeline dict={dict} />
          <Contact dict={dict} />
        </main>

        {/* Footer */}
        <Footer dict={dict} onNavClick={handleScrollToSection} />

        {/* Back to Top button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              onClick={() => handleScrollToSection("home")}
              className="fixed bottom-6 right-6 z-30 p-3 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 text-obsidian-950 shadow-2xl hover:opacity-90 transition-opacity cursor-pointer border border-gold-400/20"
              title="Scroll to Top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </AuroraBackground>
    </>
  );
}
