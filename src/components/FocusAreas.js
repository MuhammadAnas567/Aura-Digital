import React, { useState } from "react";
import { focusAreas, companyOverview } from "../data/mock";
import { Server, TrendingUp, Shield, Brain, Layers, Users, ChevronRight, Plus, Minus } from "lucide-react";
import { Separator } from "./ui/separator";

const iconMap = {
  Server,
  TrendingUp,
  Shield,
  Brain,
  Layers,
  Users,
};

export const FocusAreas = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleArea = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="focus" className="relative bg-[#050505] py-32 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Overview */}
        <div id="overview" className="mb-32 scroll-mt-24">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-[1px] bg-white/20" />
            <span className="font-mono text-[11px] tracking-[0.3em] text-white/35 uppercase">
              {companyOverview.title}
            </span>
          </div>
          <p className="text-[clamp(1.1rem,2.2vw,1.5rem)] leading-[1.7] text-white/50 max-w-3xl font-light">
            {companyOverview.description}
          </p>
        </div>

        {/* Focus Areas Header */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-[1px] bg-white/20" />
            <span className="font-mono text-[11px] tracking-[0.3em] text-white/35 uppercase">
              Core Focus Areas
            </span>
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.02em] text-white/90 font-medium max-w-2xl">
            Six verticals. One mandate.
          </h2>
        </div>

        {/* Accordion List */}
        <div className="border-t border-white/[0.08]">
          {focusAreas.map((area) => {
            const Icon = iconMap[area.iconName];
            const isExpanded = expandedId === area.id;

            return (
              <div
                key={area.id}
                className="border-b border-white/[0.08] group"
              >
                <button
                  onClick={() => toggleArea(area.id)}
                  className="w-full py-7 md:py-8 flex items-center gap-6 md:gap-8 text-left hover:bg-white/[0.015] transition-colors duration-500 px-2"
                >
                  {/* Number */}
                  <span className="font-mono text-[12px] tracking-[0.15em] text-white/20 w-8 shrink-0">
                    {area.number}
                  </span>

                  {/* Icon */}
                  <div className="w-10 h-10 border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-white/20 transition-colors duration-500">
                    {Icon && (
                      <Icon
                        size={18}
                        className="text-white/30 group-hover:text-white/60 transition-colors duration-500"
                      />
                    )}
                  </div>

                  {/* Title + Short Description */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-[clamp(1rem,1.8vw,1.35rem)] text-white/80 group-hover:text-white/95 transition-colors duration-500 tracking-[-0.01em]">
                      {area.title}
                    </h3>
                    <p className="hidden md:block mt-1 text-[14px] text-white/30 font-light leading-relaxed">
                      {area.shortDescription}
                    </p>
                  </div>

                  {/* Expand icon */}
                  <div className="shrink-0 w-8 h-8 flex items-center justify-center">
                    {isExpanded ? (
                      <Minus size={16} className="text-white/40" />
                    ) : (
                      <Plus size={16} className="text-white/25 group-hover:text-white/50 transition-colors duration-300" />
                    )}
                  </div>
                </button>

                {/* Expanded Content */}
                <div
                  className={`overflow-hidden transition-all duration-600 ease-out ${
                    isExpanded
                      ? "max-h-[300px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                  style={{ transitionDuration: "500ms" }}
                >
                  <div className="pb-8 pl-[calc(2rem+3.5rem+1.5rem)] md:pl-[calc(2rem+2.5rem+2.5rem+2rem)] pr-8">
                    <p className="md:hidden text-[14px] text-white/35 font-light leading-relaxed mb-5">
                      {area.shortDescription}
                    </p>
                    <ul className="space-y-3">
                      {area.details.map((detail, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-3 text-[14px] text-white/45 font-light"
                        >
                          <ChevronRight
                            size={12}
                            className="text-white/20 shrink-0"
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
