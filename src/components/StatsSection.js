import React, { useEffect, useRef, useState } from "react";
import { stats } from "../data/mock";
import { Separator } from "./ui/separator";

export const StatsSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="positioning"
      ref={sectionRef}
      className="relative bg-[#050505] py-32 lg:py-40 scroll-mt-24"
    >
      {/* Subtle top border glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-[1px] bg-white/20" />
          <span className="font-mono text-[11px] tracking-[0.3em] text-white/35 uppercase">
            Current Positioning
          </span>
        </div>

        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.02em] text-white/90 font-medium mb-20 max-w-3xl">
          Operating at scale across multiple verticals.
        </h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`relative p-8 lg:p-10 ${
                index < stats.length - 1 ? "border-b lg:border-b-0 lg:border-r border-white/[0.06]" : ""
              } ${index === 1 ? "sm:border-l lg:border-l-0 border-white/[0.06]" : ""} ${index === 3 ? "sm:border-l border-white/[0.06]" : ""}`}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`,
              }}
            >
              <div className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-[-0.03em] text-white/90 font-medium mb-4">
                {stat.value}
              </div>
              <div className="font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase mb-2">
                {stat.label}
              </div>
              <p className="text-[14px] text-white/30 font-light leading-relaxed">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Additional context */}
        <div className="mt-20 pt-12 border-t border-white/[0.06]">
          <p className="text-[15px] text-white/30 font-light leading-[1.8] max-w-2xl">
            Aura Digital does not pursue speculative cycles. It builds enduring
            platforms with physical and digital asset exposure across a global
            expansion mandate.
          </p>
        </div>
      </div>
    </section>
  );
};
