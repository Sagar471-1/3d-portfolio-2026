"use client";

import { Suspense, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { personalInfo } from "@/data/cvData";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center"><span className="text-[#00F0FF] font-code text-sm animate-pulse">Initializing Core...</span></div>,
});

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden cyber-grid"
    >
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B] via-transparent to-[#0A0A0B] pointer-events-none z-10" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7000FF]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#00F0FF]/8 rounded-full blur-3xl pointer-events-none" />

      {/* 3D Canvas - right side */}
      <div className="absolute inset-0 z-0">
        <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2">
          <HeroCanvas />
        </div>
      </div>

      {/* Text overlay - left side */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-xl">
          {/* Label */}
          <div className="section-label mb-4 flex items-center gap-2">
            <span className="w-8 h-px bg-[#00F0FF] inline-block" />
            &lt; CSE Student /&gt;
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-4">
            <span className="text-[#E8E8F0]">Sagar</span>{" "}
            <br />
            <span className="gradient-text text-glow-cyan">Kumar</span>
            <br />
            <span className="text-[#E8E8F0]">Prajapati</span>
          </h1>

          {/* Title */}
          <p className="font-code text-[#00F0FF] text-base md:text-lg mb-6 opacity-90">
            // Data Science & Software Development Enthusiast
          </p>

          {/* Bio */}
          <p className="text-[#9090A8] text-sm md:text-base leading-relaxed mb-8 max-w-lg">
            B.Tech CSE student at{" "}
            <span className="text-[#00F0FF]">Lovely Professional University</span>{" "}
            building AI-driven apps, sentiment engines, and algorithmic simulators. 
            Solved <span className="text-[#7000FF] font-semibold">300+ DSA problems</span> on LeetCode.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-10">
            <a href="#projects" className="btn-primary">
              View Projects →
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              GitHub ↗
            </a>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-6 text-sm">
            {[
              { label: "LinkedIn", href: personalInfo.linkedin },
              { label: "GitHub", href: personalInfo.github },
              { label: "Email", href: `mailto:${personalInfo.email}` },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="font-code text-[#606078] hover:text-[#00F0FF] transition-colors flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] inline-block" />
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-float">
        <span className="text-xs font-code text-[#606078]">scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#00F0FF] to-transparent" />
      </div>
    </section>
  );
}
