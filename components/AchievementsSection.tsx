"use client";

import dynamic from "next/dynamic";
import { certifications, achievements, training } from "@/data/cvData";

const DSACanvas = dynamic(() => import("@/components/three/DSACanvas"), {
  ssr: false,
  loading: () => null,
});

export default function AchievementsSection() {
  return (
    <section id="achievements" className="section cyber-grid">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7000FF]/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-12">
          <p className="section-label">05 / Achievements & Certs</p>
          <h2 className="section-title">
            Level <span className="gradient-text">Up</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: DSA Achievements + Training */}
          <div className="space-y-8">
            {/* Achievements */}
            <div>
              <h3 className="text-[#E8E8F0] font-semibold mb-4 flex items-center gap-2">
                <span className="w-4 h-px bg-[#00F0FF]" />
                Achievements
              </h3>
              <div className="space-y-3">
                {achievements.map((ach, i) => (
                  <div key={i} className="glass rounded-xl p-4 flex gap-3 items-start hover:scale-[1.01] transition-transform">
                    <span className="text-2xl shrink-0">{ach.icon}</span>
                    <div>
                      <p className="text-[#E8E8F0] text-sm font-medium leading-snug">{ach.text}</p>
                      <p className="text-[#606078] font-code text-xs mt-1">{ach.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Training */}
            <div>
              <h3 className="text-[#E8E8F0] font-semibold mb-4 flex items-center gap-2">
                <span className="w-4 h-px bg-[#7000FF]" />
                Training
              </h3>
              {training.map((t, i) => (
                <div key={i} className="glass-purple rounded-xl p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-[#E8E8F0] font-semibold text-sm">{t.title}</h4>
                    {t.certificate && (
                      <span className="text-[10px] bg-[#7000FF]/20 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded-full font-code">
                        certified
                      </span>
                    )}
                  </div>
                  <p className="text-[#7000FF] text-xs font-medium mb-2">{t.organization} · {t.duration}</p>
                  <p className="text-[#9090A8] text-xs leading-relaxed">{t.description}</p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-[#E8E8F0] font-semibold mb-4 flex items-center gap-2">
                <span className="w-4 h-px bg-[#00F0FF]" />
                Certifications
              </h3>
              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <div
                    key={i}
                    className="glass rounded-xl p-4 flex items-start gap-3 hover:scale-[1.01] transition-transform"
                  >
                    <div
                      className="w-1 self-stretch rounded-full shrink-0"
                      style={{ background: cert.color }}
                    />
                    <div>
                      <h4 className="text-[#E8E8F0] text-sm font-medium leading-snug">{cert.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-code" style={{ color: cert.color }}>{cert.issuer}</span>
                        <span className="text-[#606078] text-xs">· {cert.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: 3D DSA Canvas */}
          <div className="h-[520px] glass rounded-2xl overflow-hidden">
            <DSACanvas />
            <div className="absolute inset-0 flex items-end p-6 pointer-events-none">
              <div className="glass rounded-xl p-4 w-full">
                <p className="font-code text-[#00F0FF] text-xs mb-1">// DSA Mastery</p>
                <p className="text-[#9090A8] text-xs">300+ LeetCode · 50-day streak · HackerRank badge</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
