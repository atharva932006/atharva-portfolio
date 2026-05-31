"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CustomCursor = () => {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  // Position of cursor core
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring physics for trailing halo ring
  const springConfig = { damping: 40, stiffness: 280, mass: 0.6 };
  const trailX = useSpring(cursorX, springConfig);
  const trailY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Hide cursor on mobile touch screens
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    setVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      // Check if mouse is hovering over an interactive element
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("button") ||
        target.closest("a") ||
        target.closest(".interactive-card") ||
        target.style.cursor === "pointer";

      setHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {/* Outer Halo Spring Trail */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-gold-400 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center mix-blend-difference"
        style={{
          x: trailX,
          y: trailY,
          width: hovered ? 48 : 32,
          height: hovered ? 48 : 32,
          backgroundColor: hovered ? "rgba(212, 175, 55, 0.15)" : "rgba(212, 175, 55, 0)",
          borderColor: hovered ? "rgba(212, 175, 55, 0.8)" : "rgba(212, 175, 55, 0.4)",
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
      />
      {/* Precision Core Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-gold-400 -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorX,
          y: cursorY,
          scale: hovered ? 1.8 : 1,
        }}
        transition={{ type: "tween", duration: 0.05 }}
      />
    </div>
  );
};
