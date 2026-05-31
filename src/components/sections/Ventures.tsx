"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, ShoppingBag, Compass, ShieldCheck } from "lucide-react";
import { TranslationDictionary } from "@/utils/i18n";

interface VenturesProps {
  dict: TranslationDictionary;
}

export const Ventures = ({ dict }: VenturesProps) => {
  const list = [
    {
      title: "Webbazar.shop",
      desc: dict.venture1Desc,
      image: "/assets/venture_webbazar.png",
      icon: <ShoppingBag className="w-5 h-5" />,
      link: "https://webbazar.shop",
      tag: "E-Commerce",
    },
    {
      title: "Tourist Vehicle Operations",
      desc: dict.venture2Desc,
      image: "/assets/venture_tourist.png",
      icon: <Compass className="w-5 h-5" />,
      link: "#contact",
      tag: "Fleet Management",
    },
    {
      title: "Travel & Transport Services",
      desc: dict.venture3Desc,
      image: "/assets/venture_travel.png",
      icon: <ShieldCheck className="w-5 h-5" />,
      link: "#contact",
      tag: "Corporate Logistics",
    },
  ];

  return (
    <section id="ventures" className="relative py-24 z-20 px-6 sm:px-12 bg-obsidian-950">
      {/* Light decorative elements */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-gold-400/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Title Block */}
        <div className="text-center space-y-4">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-gold-400 uppercase"
          >
            The Portfolio of Ownership
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white"
          >
            {dict.venturesTitle}
          </motion.h2>
          <p className="text-obsidian-300 max-w-xl mx-auto text-sm sm:text-base font-light">
            {dict.venturesSubtitle}
          </p>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full" />
        </div>

        {/* Ventures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((venture, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.15, duration: 0.6, ease: "easeOut" }}
              className="group relative rounded-2xl overflow-hidden glass-panel-gold border border-white/5 flex flex-col justify-between h-full shadow-2xl interactive-card transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image Frame */}
              <div className="relative w-full h-56 overflow-hidden bg-obsidian-900 border-b border-white/5">
                <Image
                  src={venture.image}
                  alt={venture.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                {/* Floating Tag */}
                <div className="absolute top-4 left-4 bg-obsidian-900/90 backdrop-blur-md border border-gold-400/20 text-gold-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                  {venture.tag}
                </div>
              </div>

              {/* Text Body */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gold-400/10 border border-gold-400/25 flex items-center justify-center text-gold-400">
                      {venture.icon}
                    </div>
                    <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold-300 transition-colors">
                      {venture.title}
                    </h3>
                  </div>
                  <p className="text-obsidian-300 text-sm font-light leading-relaxed">
                    {venture.desc}
                  </p>
                </div>

                {/* Direct Action Link */}
                <div className="pt-2">
                  <a
                    href={venture.link}
                    target={venture.link.startsWith("http") ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-gold-400 hover:text-white uppercase transition-colors"
                  >
                    {dict.viewVenture}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
