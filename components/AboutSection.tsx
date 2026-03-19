"use client";

import { education, aboutMe } from "@/data/cvData";

export default function AboutSection() {
  return (
    <section id="about" className="section cyber-grid">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B] via-transparent to-[#0A0A0B] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#7000FF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="section-label">02 / About Me</p>
            <h2 className="section-title">
              Who I <span className="gradient-text">Am</span>
            </h2>
            <p className="text-[#9090A8] leading-relaxed mb-6 text-base">
              I'm a <span className="text-[#E8E8F0]">Computer Science Engineering</span> student at{" "}
              <span className="text-[#00F0FF] font-semibold">Lovely Professional University</span> with a deep
              passion for Data Science, Machine Learning, and software development.
            </p>
            <p className="text-[#9090A8] leading-relaxed mb-6 text-base">
              I enjoy solving real-world problems through{" "}
              <span className="text-[#E8E8F0]">data analysis</span>,{" "}
              <span className="text-[#E8E8F0]">NLP-based AI systems</span>, and{" "}
              <span className="text-[#E8E8F0]">algorithmic optimization</span>. My projects range from
              sentiment classification engines to CPU scheduling simulators.
            </p>
            <p className="text-[#9090A8] leading-relaxed mb-8 text-base">
              I actively practice <span className="text-[#7000FF] font-semibold">Data Structures & Algorithms</span>{" "}
              — with 300+ LeetCode problems solved and a 50-day streak badge — and love building efficient,
              scalable solutions using Python, C++, and data-first thinking.
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "300+", label: "LeetCode Problems" },
                { value: "50", label: "Day Streak Badge" },
                { value: "3", label: "Projects Built" },
                { value: "3+", label: "Certifications" },
              ].map((stat) => (
                <div key={stat.label} className="glass rounded-xl p-4">
                  <div className="text-2xl font-black gradient-text">{stat.value}</div>
                  <div className="text-xs text-[#9090A8] mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div>
            <h3 className="font-semibold text-lg text-[#E8E8F0] mb-6 flex items-center gap-2">
              <span className="w-6 h-px bg-[#7000FF]" />
              Education
            </h3>
            <div className="relative">
              <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-[#00F0FF] via-[#7000FF] to-transparent" />
              <div className="space-y-6 pl-10">
                {education.map((edu, i) => (
                  <div key={i} className="relative">
                    <div
                      className={`absolute -left-7 top-1 w-3 h-3 rounded-full border-2 ${
                        edu.current
                          ? "bg-[#00F0FF] border-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.6)]"
                          : "bg-[#7000FF] border-[#7000FF]"
                      }`}
                    />
                    <div className="glass rounded-xl p-4">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-semibold text-[#E8E8F0] text-sm">{edu.institution}</h4>
                        {edu.current && (
                          <span className="text-[10px] bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30 px-2 py-0.5 rounded-full font-code">
                            current
                          </span>
                        )}
                      </div>
                      <p className="text-[#7000FF] text-sm font-medium mb-1">{edu.degree}</p>
                      <p className="text-[#606078] text-xs font-code">{edu.duration || ""}</p>
                      {edu.percentage && (
                        <p className="text-[#9090A8] text-xs mt-1">Score: {edu.percentage}</p>
                      )}
                      {edu.location && (
                        <p className="text-[#606078] text-xs">{edu.location}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
