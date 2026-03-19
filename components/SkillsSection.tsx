"use client";

import dynamic from "next/dynamic";
import { skills } from "@/data/cvData";

const SkillsCanvas = dynamic(() => import("@/components/three/SkillsCanvas"), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center"><span className="text-[#00F0FF] font-code text-sm animate-pulse">Loading voxels...</span></div>,
});

const SKILL_GROUPS = [
  {
    title: "Languages",
    icon: "⌨️",
    items: ["C++", "Java", "Python", "C#", "SQL", "HTML", "CSS"],
    color: "cyan",
  },
  {
    title: "Core Competencies",
    icon: "🧠",
    items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Algorithm Optimization", "System Design", "Performance Tuning"],
    color: "purple",
  },
  {
    title: "Frameworks & Libraries",
    icon: "📦",
    items: ["Streamlit", "Pandas", "NumPy", "Scikit-learn"],
    color: "cyan",
  },
  {
    title: "Tools & Platforms",
    icon: "🛠️",
    items: ["GitHub", "MySQL", "Linux", "MSExcel", "PowerBI"],
    color: "purple",
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section cyber-grid">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00F0FF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#7000FF]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-12">
          <p className="section-label">03 / Skills</p>
          <h2 className="section-title">
            Tech <span className="gradient-text">Arsenal</span>
          </h2>
          <p className="text-[#9090A8] max-w-lg mx-auto text-sm">
            My core toolkit — shaped by building data pipelines, ML models, and algorithmic systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* 3D Canvas */}
          <div className="h-[460px] glass rounded-2xl overflow-hidden">
            <SkillsCanvas />
          </div>

          {/* Skill categories */}
          <div className="space-y-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className={`glass${group.color === "purple" ? "-purple" : ""} rounded-xl p-5 transition-all duration-300 hover:scale-[1.01]`}
              >
                <h3 className="font-semibold text-sm text-[#E8E8F0] mb-3 flex items-center gap-2">
                  <span>{group.icon}</span>
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`tech-badge${group.color === "purple" ? " tech-badge-purple" : ""}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
