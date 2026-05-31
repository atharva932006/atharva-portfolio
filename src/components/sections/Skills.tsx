"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  ShoppingCart,
  Compass,
  MessageSquare,
  Sliders,
  TrendingUp,
  Award,
  FileSpreadsheet,
  Cpu,
} from "lucide-react";
import { TranslationDictionary } from "@/utils/i18n";

interface SkillsProps {
  dict: TranslationDictionary;
}

export const Skills = ({ dict }: SkillsProps) => {
  const skills = [
    {
      name: "Business Management",
      icon: <Briefcase className="w-5 h-5" />,
      level: "95%",
      desc: "Venture scaling, strategic planning, team and resource coordination.",
    },
    {
      name: "E-Commerce",
      icon: <ShoppingCart className="w-5 h-5" />,
      level: "90%",
      desc: "Shopify development, digital sales funnels, and store optimizations.",
    },
    {
      name: "Travel & Transport Operations",
      icon: <Compass className="w-5 h-5" />,
      level: "95%",
      desc: "Luxury tourist routing, dispatching, and regional transport booking.",
    },
    {
      name: "Customer Service",
      icon: <MessageSquare className="w-5 h-5" />,
      level: "95%",
      desc: "VIP corporate communications, support routing, and guest hospitality.",
    },
    {
      name: "Operations Management",
      icon: <Sliders className="w-5 h-5" />,
      level: "90%",
      desc: "Fleet compliance, schedule optimization, and vendor negotiations.",
    },
    {
      name: "Digital Marketing",
      icon: <TrendingUp className="w-5 h-5" />,
      level: "85%",
      desc: "E-commerce SEO, localized ads, client conversion, and social branding.",
    },
    {
      name: "Entrepreneurship",
      icon: <Award className="w-5 h-5" />,
      level: "95%",
      desc: "Asset compilation, growth financing, and setting up solid companies.",
    },
    {
      name: "Microsoft Excel",
      icon: <FileSpreadsheet className="w-5 h-5" />,
      level: "90%",
      desc: "Advanced financial calculations, route auditing, and logistics mapping.",
    },
    {
      name: "Problem Solving",
      icon: <Cpu className="w-5 h-5" />,
      level: "95%",
      desc: "Crisis dispatching, operational bottleneck resolution, and client recovery.",
    },
  ];

  return (
    <section id="skills" className="relative py-24 z-20 px-6 sm:px-12 bg-gradient-to-b from-obsidian-900 to-obsidian-950">
      {/* Curved background glowing mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold-400/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Title */}
        <div className="text-center space-y-4">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-gold-400 uppercase"
          >
            The Capabilities Matrix
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white"
          >
            {dict.skillsTitle}
          </motion.h2>
          <p className="text-obsidian-300 max-w-xl mx-auto text-sm sm:text-base font-light">
            {dict.skillsSubtitle}
          </p>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className="group relative p-6 rounded-2xl glass-panel border border-white/5 hover:border-gold-400/20 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-xl interactive-card"
            >
              {/* Card Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-gold-400/0 via-gold-400/0 to-gold-400/2 group-hover:to-gold-400/5 transition-all duration-500 rounded-2xl pointer-events-none" />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-gold-400/10 text-gold-400 border border-gold-400/20 flex items-center justify-center">
                    {skill.icon}
                  </div>
                  <span className="text-xs font-semibold font-serif tracking-widest text-gold-400/70 group-hover:text-gold-400 transition-colors">
                    {skill.level}
                  </span>
                </div>
                <h4 className="text-white text-base sm:text-lg font-bold">
                  {skill.name}
                </h4>
                <p className="text-obsidian-300 text-xs sm:text-sm font-light leading-relaxed">
                  {skill.desc}
                </p>
              </div>

              {/* Slider Line representing progress */}
              <div className="w-full h-1 bg-obsidian-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.level }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: idx * 0.08 }}
                  className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
