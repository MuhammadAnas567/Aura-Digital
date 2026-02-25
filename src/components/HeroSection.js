import React, { useEffect, useRef } from "react";
import { heroData, companyOverview } from "../data/mock";
import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    const canvas = gridRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      time += 0.003;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const spacing = 60;
      const cols = Math.ceil(canvas.width / spacing) + 1;
      const rows = Math.ceil(canvas.height / spacing) + 1;

      // Draw grid lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 0.5;

      for (let i = 0; i <= cols; i++) {
        const x = i * spacing;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let j = 0; j <= rows; j++) {
        const y = j * spacing;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw intersection dots with pulsing
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * spacing;
          const y = j * spacing;
          const dist = Math.sqrt(
            Math.pow(x - canvas.width / 2, 2) +
              Math.pow(y - canvas.height / 2, 2)
          );
          const pulse = Math.sin(time * 2 + dist * 0.005) * 0.5 + 0.5;
          const alpha = 0.02 + pulse * 0.06;
          const radius = 1 + pulse * 1;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.fill();
        }
      }

      // Radial gradient overlay from center
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height * 0.4,
        0,
        canvas.width / 2,
        canvas.height * 0.4,
        canvas.width * 0.5
      );
      gradient.addColorStop(0, "rgba(255, 255, 255, 0.015)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#050505]">
      {/* Animated Grid Canvas */}
      <canvas
        ref={gridRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* Top fade */}
      <div
        className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#050505] to-transparent"
        style={{ zIndex: 2 }}
      />

      {/* Content */}
      <div
        className="relative max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 w-full pt-32 pb-24"
        style={{ zIndex: 3 }}
      >
        <div className="max-w-4xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-3 mb-10 hero-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="w-8 h-[1px] bg-white/30" />
            <span className="font-mono text-[11px] tracking-[0.3em] text-white/40 uppercase">
              {heroData.tagline}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.03em] text-white/95 font-medium mb-8 hero-fade-in" style={{ animationDelay: "0.4s" }}>
            {heroData.headline.split("\n").map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>

          {/* Description */}
          <p className="text-[17px] leading-[1.7] text-white/40 max-w-xl mb-12 font-light hero-fade-in" style={{ animationDelay: "0.6s" }}>
            {heroData.description}
          </p>

          {/* CTA */}
          <a
            href={heroData.cta.href}
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector(heroData.cta.href)
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-3 px-7 py-3.5 border border-white/15 text-white/80 text-[13px] tracking-[0.1em] font-mono uppercase hover:bg-white/[0.05] hover:border-white/30 hover:text-white transition-all duration-500 hero-fade-in"
            style={{ animationDelay: "0.8s" }}
          >
            {heroData.cta.label}
            <ArrowDown
              size={14}
              className="group-hover:translate-y-1 transition-transform duration-300"
            />
          </a>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent"
        style={{ zIndex: 2 }}
      />

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 hero-fade-in"
        style={{ zIndex: 3, animationDelay: "1.2s" }}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-white/20 uppercase">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-transparent scroll-line" />
      </div>
    </section>
  );
};
