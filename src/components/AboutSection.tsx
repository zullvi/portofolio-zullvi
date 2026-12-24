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
      className="scroll-mt-20 border-t border-slate-100 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Kolom Kiri: Foto Profil & Identitas Singkat */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[360px] lg:mx-0">
              <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3 shadow-[0_14px_38px_rgba(15,23,42,0.05)]">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-slate-50">
                  <Image
                    src={profile.aboutImage}
                    alt={profile.aboutImageAlt}
                    fill
                    sizes="(max-width: 768px) 320px, 360px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="mt-3 rounded-2xl bg-blue-50/70 px-4 py-3.5">
                  <p className="text-sm font-semibold text-slate-900">
                    {profile.fullName}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-blue-700">
                    {profile.educationBadge}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Narasi Tentang Saya & Poin Utama */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-700">
              {about.eyebrow}
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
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
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_10px_24px_rgba(37,99,235,0.06)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3.5 font-display text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
