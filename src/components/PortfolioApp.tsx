"use client";

import { AboutSection } from "@/components/AboutSection";
import { BackToTop } from "@/components/BackToTop";
import { ContactSection } from "@/components/ContactSection";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { portfolioByLang } from "@/data/portfolio";

function PortfolioContent() {
  const { lang } = useLanguage();
  const data = portfolioByLang[lang];

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar
        initials={data.profile.initials}
        brandName={data.profile.brandName}
        fullName={data.profile.fullName}
        items={data.navigation}
      />

      <main className="flex-1">
        <HeroSection profile={data.profile} />
        <AboutSection about={data.about} profile={data.profile} />
        <ProjectsSection
          projects={data.projects}
          labels={data.sections.portfolio}
        />
        <EducationSection
          education={data.education}
          certifications={data.certifications}
          labels={data.sections.education}
        />
        <ExperienceSection
          experience={data.experience}
          labels={data.sections.experience}
        />
        <SkillsSection skills={data.skills} labels={data.sections.skills} />
        <ContactSection
          contacts={data.contacts}
          labels={data.sections.contact}
        />
      </main>

      <Footer
        fullName={data.profile.fullName}
        role={data.profile.role}
        navItems={data.navigation}
      />

      <BackToTop />
    </div>
  );
}

export function PortfolioApp() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  );
}
