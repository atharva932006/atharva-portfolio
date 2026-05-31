"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Download, ArrowUpRight, Award, Users } from "lucide-react";
import { TranslationDictionary } from "@/utils/i18n";
import { Magnetic } from "../effects/Magnetic";

interface HeroProps {
  dict: TranslationDictionary;
  onContactClick: () => void;
}

const roles = [
  "Entrepreneur",
  "E-commerce Owner",
  "Travel & Transport Operations",
  "Business Owner",
];

export const Hero = ({ dict, onContactClick }: HeroProps) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleWhatsAppChat = () => {
    // Direct WhatsApp link to Atharva's email/contact routing
    const message = encodeURIComponent("Hello Atharva, I visited your luxury portfolio and would like to connect!");
    window.open(`https://wa.me/919320060000?text=${message}`, "_blank"); // Standard Indian business country code setup
  };

  const handleDownloadProfile = () => {
    window.open("/business_profile.pdf", "_blank");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden z-20 px-6 sm:px-12">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Rich text introductions */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-center lg:text-left z-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex self-center lg:self-start items-center gap-2 px-3 py-1.5 rounded-full border border-gold-400/20 bg-gold-400/5 text-gold-400 text-xs sm:text-sm font-medium tracking-wide uppercase"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
            Founder & Director
          </motion.div>

          <div className="space-y-4">
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl sm:text-2xl font-light text-obsidian-200 tracking-wide"
            >
              {dict.heroGreeting}
            </motion.h3>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-white"
            >
              Atharva Rakesh <br className="hidden sm:block" />
              <span className="gold-gradient gold-text-glow">Chaurasiya</span>
            </motion.h1>
          </div>

          {/* Dynamic Role Switcher */}
          <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="text-lg sm:text-xl md:text-2xl font-light tracking-wide text-gold-300 border-b border-gold-400/20 pb-1"
              >
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-obsidian-300 max-w-xl text-base sm:text-lg leading-relaxed font-light mx-auto lg:mx-0"
          >
            {dict.heroSub}
          </motion.p>

          {/* Interactive CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
          >
            {/* Contact Button */}
            <Magnetic range={15}>
              <button
                onClick={onContactClick}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 text-obsidian-950 font-semibold text-sm sm:text-base flex items-center gap-2 hover:opacity-90 shadow-[0_4px_20px_rgba(212,175,55,0.25)] transition-all cursor-pointer"
              >
                {dict.heroBtnContact}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </Magnetic>

            {/* Business Profile Button */}
            <Magnetic range={15}>
              <button
                onClick={handleDownloadProfile}
                className="px-6 py-3 rounded-full border border-gold-400/20 bg-obsidian-900/50 hover:bg-gold-400/10 hover:border-gold-400/50 text-gold-400 font-semibold text-sm sm:text-base flex items-center gap-2 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {dict.heroBtnProfile}
              </button>
            </Magnetic>

            {/* WhatsApp Floating Sync */}
            <Magnetic range={15}>
              <button
                onClick={handleWhatsAppChat}
                className="p-3 rounded-full border border-green-500/20 bg-green-500/5 hover:bg-green-500/15 hover:border-green-500/60 text-green-400 transition-all cursor-pointer"
                title="Connect via WhatsApp"
              >
                <MessageSquare className="w-5 h-5" />
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Side: Portrait Image with 3D elements and floating achievement cards */}
        <div className="lg:col-span-5 relative flex items-center justify-center z-10 pt-8 lg:pt-0">
          {/* Main Portrait Frame with multiple ring glows */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-2xl overflow-hidden glass-panel-gold border border-gold-400/25 p-2 shadow-[0_20px_50px_rgba(212,175,55,0.06)]"
          >
            <div className="relative w-full h-full rounded-xl overflow-hidden">
              <Image
                src="/atharva.png"
                alt="Atharva Rakesh Chaurasiya"
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          {/* Premium Glowing Back-ring */}
          <div className="absolute w-[110%] h-[110%] rounded-full bg-gradient-to-tr from-gold-400/5 via-transparent to-gold-600/5 blur-3xl pointer-events-none -z-10 animate-spin-slow" />

          {/* Achievement Card 1: E-commerce Businesses */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
            className="absolute -top-4 -right-2 md:-right-8 bg-obsidian-850/80 backdrop-blur-md border border-gold-400/20 px-4 py-3 rounded-xl flex items-center gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)] animate-float pointer-events-none"
          >
            <div className="p-2 rounded-lg bg-gold-400/10 text-gold-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white text-sm font-bold">2+ Active</p>
              <p className="text-gold-400/70 text-xs font-medium">Ventures Owned</p>
            </div>
          </motion.div>

          {/* Achievement Card 2: Customers Served */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
            className="absolute -bottom-6 -left-2 md:-left-8 bg-obsidian-850/80 backdrop-blur-md border border-gold-400/20 px-4 py-3 rounded-xl flex items-center gap-3 shadow-[0_8px_32_rgba(0,0,0,0.5)] animate-float [animation-delay:3s] pointer-events-none"
          >
            <div className="p-2 rounded-lg bg-gold-400/10 text-gold-400">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white text-sm font-bold">500+ Served</p>
              <p className="text-gold-400/70 text-xs font-medium">Happy Clients</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
