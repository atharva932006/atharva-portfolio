"use client";

import React from "react";
import { cn } from "@/utils/cn";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children?: React.ReactNode;
  showRadialGradient?: boolean;
}

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center bg-obsidian-950 text-obsidian-50 transition-bg duration-300",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={cn(
            `
            [--white-gradient:radial-gradient(ellipse_at_top_left,rgba(212,175,55,0.08)_0%,transparent_50%)]
            [--gold-gradient:radial-gradient(ellipse_at_bottom_right,rgba(170,124,17,0.05)_0%,transparent_60%)]
            [--aurora:repeating-linear-gradient(100deg,rgba(5,5,5,0)_0%,rgba(5,5,5,0)_10%,rgba(212,175,55,0.03)_15%,rgba(170,124,17,0.04)_20%,rgba(5,5,5,0)_25%,rgba(5,5,5,0)_30%)]
            [background-image:var(--white-gradient),var(--gold-gradient),var(--aurora)]
            [background-size:300%_200%,300%_200%,300%_150%]
            [background-position:50%_50%,50%_50%]
            filter blur-[40px]
            absolute -inset-[10px] opacity-75
            after:content-[""] after:absolute after:inset-0
            after:[background-image:var(--white-gradient),var(--gold-gradient),var(--aurora)]
            after:[background-size:200%_200%,200%_200%,200%_150%]
            after:animate-aurora
            after:mix-blend-color-dodge
            `,
            showRadialGradient &&
              `[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_80%)]`
          )}
        />
      </div>
      {children}
    </div>
  );
};
