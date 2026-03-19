"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import AchievementsSection from "@/components/AchievementsSection";
import ContactSection from "@/components/ContactSection";

const ParticleBackground = dynamic(() => import("@/components/ParticleBackground"), {
  ssr: false,
});
const ChatBot = dynamic(() => import("@/components/ChatBot"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="relative bg-[#0A0A0B] min-h-screen overflow-x-hidden">
      <ParticleBackground />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <AchievementsSection />
      <ContactSection />
      <ChatBot />
    </main>
  );
}
