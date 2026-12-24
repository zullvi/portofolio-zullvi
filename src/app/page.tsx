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
import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar
        initials={portfolioData.profile.initials}
        fullName={portfolioData.profile.fullName}
        items={portfolioData.navigation}
      />

      <main className="flex-1">
        <HeroSection profile={portfolioData.profile} />
        <AboutSection
          about={portfolioData.about}
          profile={portfolioData.profile}
        />
        <ProjectsSection projects={portfolioData.projects} />
        <EducationSection education={portfolioData.education} />
        <ExperienceSection experience={portfolioData.experience} />
        <SkillsSection skills={portfolioData.skills} />
        <ContactSection contacts={portfolioData.contacts} />
      </main>

      <Footer
        fullName={portfolioData.profile.fullName}
        role={portfolioData.profile.role}
        navItems={portfolioData.navigation}
      />

      <BackToTop />
    </div>
  );
}
