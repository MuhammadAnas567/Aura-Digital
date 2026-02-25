import React from "react";
import { footerLinks } from "../data/mock";
import { Separator } from "./ui/separator";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="relative bg-[#030303] pt-24 pb-10">
      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Top Section - Logo + Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-20">
          {/* Logo Column */}
          <div className="md:col-span-5">
            <a
              href="#"
              className="flex items-center gap-3 mb-6 group"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <div className="w-8 h-8 border border-white/20 flex items-center justify-center group-hover:border-white/40 transition-colors duration-300">
                <div className="w-3 h-3 bg-white/80" />
              </div>
              <span className="font-display text-[15px] tracking-[0.35em] text-white/80 font-medium">
                AURA DIGITAL
              </span>
            </a>
            <p className="text-[14px] text-white/25 font-light leading-[1.8] max-w-sm">
              Infrastructure for the Digital–Physical Economy. Building
              enduring platforms at the intersection of compute, capital,
              assets, and intelligence.
            </p>
          </div>

          {/* Link Columns */}
          {footerLinks.map((group) => (
            <div key={group.title} className="md:col-span-2">
              <h4 className="font-mono text-[11px] tracking-[0.25em] text-white/30 uppercase mb-6">
                {group.title}
              </h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-[14px] text-white/35 hover:text-white/70 transition-colors duration-300 font-light"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Separator */}
        <Separator className="bg-white/[0.06] mb-10" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-mono text-[11px] tracking-[0.15em] text-white/20">
            © {currentYear} AURA DIGITAL. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="font-mono text-[11px] tracking-[0.1em] text-white/20 hover:text-white/50 transition-colors duration-300"
            >
              Privacy
            </a>
            <a
              href="#"
              className="font-mono text-[11px] tracking-[0.1em] text-white/20 hover:text-white/50 transition-colors duration-300"
            >
              Terms
            </a>
            <a
              href="#"
              className="font-mono text-[11px] tracking-[0.1em] text-white/20 hover:text-white/50 transition-colors duration-300"
            >
              Legal
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
