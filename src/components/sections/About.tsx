"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, ShoppingBag, Truck, Headphones, Activity } from "lucide-react";
import { TranslationDictionary } from "@/utils/i18n";

interface AboutProps {
  dict: TranslationDictionary;
}

export const About = ({ dict }: AboutProps) => {
  const stats = [
    { value: "2+", label: dict.aboutStatBusinesses, desc: "Successfully scaled" },
    { value: "500+", label: dict.aboutStatCustomers, desc: "Exceptional reviews" },
    { value: "24/7", label: dict.aboutStatSupport, desc: "Operations & Booking" },
    { value: "100%", label: dict.aboutStatFocus, desc: "Asset compounding" },
  ];

  const focusAreas = [
    {
      icon: <ShoppingBag className="w-5 h-5" />,
      title: "E-Commerce",
      desc: "Full-scale Shopify deployment, digital payment gateways, and client storefront optimization.",
    },
    {
      icon: <Truck className="w-5 h-5" />,
      title: "Travel & Transport",
      desc: "Premium tourist vehicles, tourist rental operations, B2B corporate employee transport routes.",
    },
    {
      icon: <Briefcase className="w-5 h-5 text-gold-400" />,
      title: "Operations Management",
      desc: "Resource allocation, scheduling, vehicle compliance, and staff transport logistics.",
    },
    {
      icon: <Headphones className="w-5 h-5" />,
      title: "Customer Support",
      desc: "Around-the-clock support routing, rapid booking adjustments, and extreme client hospitality.",
    },
  ];

  return (
    <section id="about" className="relative py-24 z-20 px-6 sm:px-12 bg-gradient-to-b from-obsidian-950 to-obsidian-900">
      {/* Curved background glows */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-gold-400/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Title */}
        <div className="text-center space-y-4">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-gold-400 uppercase"
          >
            The Executive Profile
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white"
          >
            {dict.aboutTitle}
          </motion.h2>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Dynamic Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.1, type: "spring", stiffness: 120 }}
                className="glass-panel p-6 rounded-2xl border border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.3)] text-center space-y-2 hover:border-gold-400/10 transition-colors"
              >
                <h3 className="text-3xl sm:text-4xl font-serif font-extrabold gold-gradient gold-text-glow">
                  {stat.value}
                </h3>
                <p className="text-white font-semibold text-sm tracking-wide">
                  {stat.label}
                </p>
                <p className="text-obsidian-400 text-xs font-light">
                  {stat.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right Side: Narrative Journey */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-obsidian-200 text-base sm:text-lg font-light leading-relaxed"
            >
              {dict.aboutJourney}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="text-obsidian-300 text-sm sm:text-base font-light leading-relaxed border-l-2 border-gold-400/30 pl-4 italic"
            >
              {dict.aboutGrowth}
            </motion.p>

            {/* Core Competencies Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {focusAreas.map((area, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl hover:bg-white/2 transition-colors duration-300"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold-400/10 text-gold-400 flex items-center justify-center border border-gold-400/20">
                    {area.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white font-semibold text-sm sm:text-base">
                      {area.title}
                    </h4>
                    <p className="text-obsidian-400 text-xs sm:text-sm font-light leading-snug">
                      {area.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
