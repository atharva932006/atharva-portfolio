"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageSquare, Send, Globe, ArrowRight } from "lucide-react";
import { TranslationDictionary } from "@/utils/i18n";
import { Magnetic } from "../effects/Magnetic";

interface ContactProps {
  dict: TranslationDictionary;
}

export const Contact = ({ dict }: ContactProps) => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      // Direct integration into our Next.js Serverless API route
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleWhatsAppRoute = () => {
    const message = encodeURIComponent("Hello Atharva, I'm reaching out directly from your luxury portfolio contact section.");
    window.open(`https://wa.me/919320060000?text=${message}`, "_blank");
  };

  return (
    <section id="contact" className="relative py-24 z-20 px-6 sm:px-12 bg-gradient-to-b from-obsidian-950 to-obsidian-900">
      {/* Curved background glows */}
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-gold-400/5 blur-3xl pointer-events-none -z-10 animate-pulse-slow" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Title */}
        <div className="text-center space-y-4">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-gold-400 uppercase"
          >
            Direct Channel
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white"
          >
            {dict.contactTitle}
          </motion.h2>
          <p className="text-obsidian-300 max-w-xl mx-auto text-sm sm:text-base font-light">
            {dict.contactSubtitle}
          </p>
          <div className="w-16 h-1 bg-gold-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Direct Coordinates & Map */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Coordinates List */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/2 border border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-gold-400/10 border border-gold-400/20 text-gold-400 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gold-400 uppercase tracking-widest">Location</p>
                    <p className="text-white text-sm sm:text-base font-light">{dict.contactInfoLocation}</p>
                  </div>
                </div>

                {/* Email */}
                <a
                  href={`mailto:${dict.contactInfoEmail}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/2 border border-white/5 hover:border-gold-400/20 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold-400/10 border border-gold-400/20 text-gold-400 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gold-400 uppercase tracking-widest">Corporate Email</p>
                    <p className="text-white text-sm sm:text-base font-light group-hover:text-gold-300 transition-colors">
                      {dict.contactInfoEmail}
                    </p>
                  </div>
                </a>

                {/* WhatsApp */}
                <button
                  onClick={handleWhatsAppRoute}
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-white/2 border border-white/5 hover:border-green-500/25 transition-all text-left group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-green-400 uppercase tracking-widest">Instant Chat</p>
                    <p className="text-white text-sm sm:text-base font-light group-hover:text-green-300 transition-colors flex items-center gap-1.5">
                      Message Atharva Direct
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </p>
                  </div>
                </button>
              </motion.div>
            </div>

            {/* Dark Custom Google Maps Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-64 w-full rounded-2xl overflow-hidden border border-white/5 glass-panel-gold shadow-2xl"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.6694356401676!2d73.10959141489953!3d18.990200987137024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7e84188dd7881%3A0xc3c5c99e900c7fb6!2sPanvel%2C%20Navi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(100%) contrast(120%) brightness(90%)" }}
                allowFullScreen={false}
                loading="lazy"
              />
            </motion.div>
          </div>

          {/* Right Column: Premium Contact Form */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <motion.form
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="glass-panel p-8 rounded-3xl border border-white/5 flex flex-col justify-between h-full space-y-6 shadow-2xl"
            >
              <div className="space-y-6">
                <h3 className="text-xl font-serif font-bold text-white tracking-wide">
                  Corporate Briefing Form
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-obsidian-300">
                      {dict.contactFormName}
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Warren Buffett"
                      className="w-full px-4 py-3 rounded-xl bg-obsidian-950/65 border border-white/10 text-white placeholder-obsidian-500 focus:outline-none focus:border-gold-400/60 transition-colors"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-obsidian-300">
                      {dict.contactFormEmail}
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. corporate@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-obsidian-950/65 border border-white/10 text-white placeholder-obsidian-500 focus:outline-none focus:border-gold-400/60 transition-colors"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-obsidian-300">
                    {dict.contactFormSubject}
                  </label>
                  <input
                    required
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Joint Venture / Booking Fleet"
                    className="w-full px-4 py-3 rounded-xl bg-obsidian-950/65 border border-white/10 text-white placeholder-obsidian-500 focus:outline-none focus:border-gold-400/60 transition-colors"
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-obsidian-300">
                    {dict.contactFormMsg}
                  </label>
                  <textarea
                    required
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your logistical or digital shop requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-obsidian-950/65 border border-white/10 text-white placeholder-obsidian-500 focus:outline-none focus:border-gold-400/60 transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Status and Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
                <div>
                  {status === "success" && (
                    <p className="text-xs sm:text-sm font-semibold text-green-400">
                      {dict.contactFormSuccess}
                    </p>
                  )}
                  {status === "error" && (
                    <p className="text-xs sm:text-sm font-semibold text-red-400">
                      {dict.contactFormError}
                    </p>
                  )}
                </div>

                <Magnetic range={15}>
                  <button
                    disabled={status === "sending"}
                    type="submit"
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 text-obsidian-950 font-bold text-sm sm:text-base flex items-center gap-2 hover:opacity-90 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {status === "sending" ? dict.contactFormSending : dict.contactFormBtn}
                    <Send className="w-4 h-4" />
                  </button>
                </Magnetic>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};
