"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { projects } from "@/data/cvData";

const ProjectsCanvas = dynamic(() => import("@/components/three/ProjectsCanvas"), {
  ssr: false,
  loading: () => null,
});

export default function ProjectsSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="projects" className="section cyber-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B] via-transparent to-[#0A0A0B] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-[#00F0FF]/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-12">
          <p className="section-label">04 / Projects</p>
          <h2 className="section-title">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="text-[#9090A8] max-w-lg mx-auto text-sm">
            Real-world projects built with data-first thinking and algorithmic precision.
          </p>
        </div>

        {/* 3D Canvas Header */}
        <div className="h-48 glass rounded-2xl overflow-hidden mb-10">
          <ProjectsCanvas />
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`glass rounded-2xl p-6 cursor-pointer transition-all duration-300 group relative overflow-hidden ${
                active === i ? "scale-[1.02] border-[#00F0FF]/40" : "hover:scale-[1.01]"
              }`}
              onClick={() => setActive(active === i ? null : i)}
              style={{
                borderColor: active === i ? project.color : undefined,
              }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
                }}
              />

              {/* Icon + Period */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{project.icon}</span>
                <span className="font-code text-[10px] text-[#606078]">{project.period}</span>
              </div>

              {/* Title */}
              <h3 className="font-bold text-[#E8E8F0] text-base mb-3 group-hover:text-[#00F0FF] transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-[#9090A8] text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Expanded details */}
              {active === i && (
                <ul className="mb-4 space-y-1.5">
                  {project.details.map((d, j) => (
                    <li key={j} className="text-xs text-[#9090A8] flex gap-2">
                      <span className="text-[#00F0FF] shrink-0">›</span>
                      {d}
                    </li>
                  ))}
                </ul>
              )}

              {/* Tech badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span key={t} className="tech-badge">{t}</span>
                ))}
              </div>

              {/* Links */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-code text-[#606078] hover:text-[#00F0FF] transition-colors"
              >
                GitHub ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
