import React, { useEffect, useRef, useState } from "react";
import { philosophyPrinciples } from "../data/mock";
import { Separator } from "./ui/separator";

export const Philosophy = () => {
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
      id="philosophy"
      ref={sectionRef}
      className="relative bg-[#0A0A0A] py-32 lg:py-40 scroll-mt-24"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-[1px] bg-white/20" />
          <span className="font-mono text-[11px] tracking-[0.3em] text-white/35 uppercase">
            Operating Philosophy
          </span>
        </div>

        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.02em] text-white/90 font-medium mb-6 max-w-3xl">
          Principles that govern everything we build.
        </h2>

        <p className="text-[17px] text-white/35 font-light leading-[1.7] max-w-xl mb-20">
          We operate with conviction, not consensus. Every system, every
          deployment, every allocation is rooted in these four commitments.
        </p>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {philosophyPrinciples.map((principle, index) => (
            <div
              key={principle.id}
              className={`relative p-8 lg:p-12 border border-white/[0.06] -mt-[1px] -ml-[1px] group hover:bg-white/[0.02] transition-colors duration-700`}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.7s ease ${index * 0.12}s, transform 0.7s ease ${index * 0.12}s`,
              }}
            >
              {/* Number */}
              <span className="font-mono text-[11px] tracking-[0.2em] text-white/15 block mb-6">
                0{principle.id}
              </span>

              <h3 className="font-display text-[clamp(1.1rem,1.6vw,1.4rem)] text-white/85 tracking-[-0.01em] mb-4 group-hover:text-white transition-colors duration-500">
                {principle.title}
              </h3>

              <p className="text-[15px] text-white/35 font-light leading-[1.7] group-hover:text-white/45 transition-colors duration-500">
                {principle.description}
              </p>

              {/* Corner accent on hover */}
              <div className="absolute top-0 right-0 w-0 h-0 border-t border-r border-white/0 group-hover:w-6 group-hover:h-6 group-hover:border-white/20 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
