import React from "react";
import { visionData } from "../data/mock";

export const VisionSection = () => {
  return (
    <section id="vision" className="relative bg-[#050505] py-32 lg:py-48 scroll-mt-24 overflow-hidden">
      {/* Subtle top glow line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display text-[clamp(6rem,20vw,18rem)] tracking-[-0.04em] text-white/[0.02] font-medium whitespace-nowrap">
          AURA DIGITAL
        </span>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-12">
          <div className="w-10 h-[1px] bg-white/20" />
          <span className="font-mono text-[11px] tracking-[0.3em] text-white/35 uppercase">
            Vision
          </span>
        </div>

        {/* Vision Statement */}
        <blockquote className="max-w-4xl">
          <p className="font-display text-[clamp(1.5rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.02em] text-white/85 font-medium mb-16">
            {visionData.statement}
          </p>
        </blockquote>

        {/* Tagline */}
        <div className="flex items-center gap-6">
          <div className="w-16 h-[1px] bg-white/15" />
          <p className="font-mono text-[13px] tracking-[0.2em] text-white/40 uppercase">
            {visionData.tagline}
          </p>
        </div>
      </div>
    </section>
  );
};
