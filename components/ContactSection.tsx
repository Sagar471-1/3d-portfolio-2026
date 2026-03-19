"use client";

import dynamic from "next/dynamic";
import { personalInfo } from "@/data/cvData";

const ContactCanvas = dynamic(() => import("@/components/three/ContactCanvas"), {
  ssr: false,
  loading: () => null,
});

const CONTACTS = [
  { label: "Email", value: "sagarprajapati31512@gmail.com", href: `mailto:sagarprajapati31512@gmail.com`, icon: "✉️" },
  { label: "Phone", value: "+91 7878978590", href: "tel:+917878978590", icon: "📞" },
  { label: "LinkedIn", value: "sagar-prajapati31512", href: "https://linkedin.com/in/sagar-prajapati31512", icon: "🔗" },
  { label: "GitHub", value: "Sagar471-1", href: "https://github.com/Sagar471-1", icon: "⌨️" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section cyber-grid">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[#00F0FF]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-12">
          <p className="section-label">06 / Contact</p>
          <h2 className="section-title">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-[#9090A8] max-w-md mx-auto text-sm">
            Open to internships, collaborations, and interesting projects. Let's build something together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* 3D Terminal Canvas */}
          <div className="h-72 glass rounded-2xl overflow-hidden relative">
            <ContactCanvas />
            <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3">
              <p className="font-code text-xs text-[#00F0FF]">
                <span className="text-[#606078]">$</span> connect --with sagar
                <span className="animate-blink ml-1 text-[#7000FF]">█</span>
              </p>
            </div>
          </div>

          {/* Contact links */}
          <div className="space-y-4">
            {CONTACTS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.label !== "Email" && c.label !== "Phone" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="glass rounded-xl p-5 flex items-center gap-4 group hover:scale-[1.02] transition-all duration-300 hover:border-[#00F0FF]/30 block"
              >
                <span className="text-2xl">{c.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#606078] font-code mb-1">{c.label}</p>
                  <p className="text-[#E8E8F0] text-sm font-medium truncate group-hover:text-[#00F0FF] transition-colors">
                    {c.value}
                  </p>
                </div>
                <span className="text-[#606078] group-hover:text-[#00F0FF] transition-colors text-lg">↗</span>
              </a>
            ))}

            {/* CTA */}
            <div className="glass-purple rounded-xl p-6 text-center mt-6">
              <p className="font-code text-[#7000FF] text-xs mb-2">// Available for opportunities</p>
              <p className="text-[#E8E8F0] text-sm font-medium">Internships · Freelance · Open Source</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <p className="font-code text-xs text-[#606078]">
          built with ❤️ by{" "}
          <span className="text-[#00F0FF]">Sagar Kumar Prajapati</span>
          {" "}· 2026
        </p>
      </div>
    </section>
  );
}
