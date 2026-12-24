import Image from "next/image";
import { Compass, FolderKanban, GraduationCap, Laptop } from "lucide-react";
import type { PortfolioData } from "@/types/portfolio";

interface AboutSectionProps {
  about: PortfolioData["about"];
  profile: PortfolioData["profile"];
}

const highlightIconMap = {
  education: GraduationCap,
  interest: Laptop,
  project: FolderKanban,
  goal: Compass,
};

export function AboutSection({ about, profile }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-gradient-to-b from-white via-blue-50/35 to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Deep navy-to-royal-blue showcase card matching reference aesthetic */}
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B1120] via-[#0F172A] to-[#172554] p-7 text-white shadow-[0_24px_60px_rgba(15,23,42,0.18)] sm:p-10 lg:p-12">
          {/* Ambient glow accents inside card */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Kolom Kiri: Foto Profil Formal */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[350px] lg:mx-0">
                <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-3 shadow-2xl backdrop-blur-sm">
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-slate-900/50">
                    <Image
                      src={profile.aboutImage}
                      alt={profile.aboutImageAlt}
                      fill
                      sizes="(max-width: 768px) 320px, 350px"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
                    <p className="text-sm font-semibold text-white">
                      {profile.fullName}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-sky-300">
                      {profile.educationBadge}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Narasi Tentang Saya & Poin Utama */}
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full border border-blue-400/30 bg-blue-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-blue-200">
                {about.eyebrow}
              </span>

              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {about.heading}
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300 sm:text-[17px]">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Ringkasan Poin Utama */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {about.highlights.map((item) => {
                  const Icon = highlightIconMap[item.key];
                  return (
                    <div
                      key={item.key}
                      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-white/10"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-sky-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3.5 font-display text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
