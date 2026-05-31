"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, Compass } from "lucide-react";
import { TranslationDictionary } from "@/utils/i18n";

interface TimelineProps {
  dict: TranslationDictionary;
}

export const Timeline = ({ dict }: TimelineProps) => {
  const events = [
    {
      title: dict.timelineRole1,
      date: "2025 - Present",
      icon: <Briefcase className="w-5 h-5" />,
      desc: dict.timelineRole1Desc,
      highlights: ["Webbazar.shop Founder", "Operations Optimization", "Corporate Transport Consultation"],
    },
    {
      title: dict.timelineRole2,
      date: "2026 - Present",
      icon: <Compass className="w-5 h-5" />,
      desc: dict.timelineRole2Desc,
      highlights: ["Tourist Fleet Coordination", "Panvel-Maharashtra Routing", "B2B Logistical Control"],
    },
    {
      title: dict.timelineRole3,
      date: "2021 - Present",
      icon: <GraduationCap className="w-5 h-5" />,
      desc: dict.timelineRole3Desc,
      highlights: ["Applied Business Operations", "E-commerce SEO", "Operations Management Theory"],
    },
  ];

  return (
    <section id="timeline" className="relative py-24 z-20 px-6 sm:px-12 bg-obsidian-950">
      {/* Dynamic background glow */}
      <div className="absolute bottom-12 left-12 w-80 h-80 rounded-full bg-gold-400/5 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Title Block */}
        <div className="text-center space-y-4">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-gold-400 uppercase"
          >
            Chronicle of Achievements
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white"
          >
            {dict.timelineTitle}
          </motion.h2>
          <p className="text-obsidian-300 max-w-xl mx-auto text-sm sm:text-base font-light">
            {dict.timelineSubtitle}
          </p>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full" />
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-gold-400/20 md:border-l-0 md:before:content-[''] md:before:absolute md:before:left-1/2 md:before:top-0 md:before:h-full md:before:w-[1px] md:before:bg-gold-400/20 pl-8 md:pl-0 space-y-12">
          {events.map((event, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={idx} className="relative flex flex-col md:flex-row md:justify-between items-start md:items-center w-full">
                
                {/* Timeline central checkpoint nodes */}
                <div className="absolute -left-[41px] md:left-1/2 md:-translate-x-1/2 top-1 md:top-auto w-6 h-6 rounded-full bg-obsidian-950 border-2 border-gold-400 flex items-center justify-center z-10 shadow-[0_0_10px_rgba(212,175,55,0.4)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-gold-400 animate-pulse" />
                </div>

                {/* Left Side (or spacing for alternating layout) */}
                <div className={`w-full md:w-[45%] ${isEven ? "md:order-1" : "md:order-3 md:text-right md:items-end"} flex flex-col items-start`}>
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className="w-full glass-panel-gold p-6 rounded-2xl border border-white/5 shadow-xl text-left space-y-4 hover:border-gold-400/25 transition-all duration-300"
                  >
                    {/* Header: Date and Icon */}
                    <div className={`flex flex-wrap items-center gap-3 ${!isEven && "md:flex-row-reverse"}`}>
                      <div className="w-9 h-9 rounded-xl bg-gold-400/10 border border-gold-400/20 text-gold-400 flex items-center justify-center flex-shrink-0">
                        {event.icon}
                      </div>
                      <div className={`flex flex-col ${!isEven && "md:items-end"}`}>
                        <span className="inline-flex items-center gap-1.5 text-gold-400 text-xs font-semibold uppercase tracking-wider">
                          <Calendar className="w-3.5 h-3.5" />
                          {event.date}
                        </span>
                        <h4 className="text-white text-base sm:text-lg font-bold font-serif pt-0.5">
                          {event.title}
                        </h4>
                      </div>
                    </div>

                    <p className="text-obsidian-300 text-xs sm:text-sm font-light leading-relaxed">
                      {event.desc}
                    </p>

                    {/* Highlights Pills */}
                    <div className={`flex flex-wrap gap-2 pt-2 ${!isEven && "md:justify-end"}`}>
                      {event.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-white/2 border border-white/5 text-obsidian-200 text-xxs sm:text-xs font-medium tracking-wide"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Spacing alignment helper for desktop viewports */}
                <div className="hidden md:block w-[45%] md:order-2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
