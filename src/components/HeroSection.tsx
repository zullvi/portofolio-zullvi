import Image from "next/image";
import { ArrowRight, GraduationCap, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import type { PortfolioData } from "@/types/portfolio";

interface HeroSectionProps {
  profile: PortfolioData["profile"];
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white bg-soft-grid py-16 sm:py-20 lg:py-24"
    >
      {/* Aksen soft blue halus di latar belakang */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-blue-100/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-sky-100/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Teks Kiri */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-blue-600 sm:text-base">
              {profile.greeting}
            </p>

            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
              {profile.fullName}
            </h1>

            <p className="mt-3 text-lg font-medium text-slate-700 sm:text-xl">
              {profile.role}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              {profile.heroDescription}
            </p>

            {/* Tombol Aksi Utama */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_12px_24px_rgba(37,99,235,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                <span>Hubungi Saya</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-7 py-3.5 text-sm font-semibold text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-100/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                <span>Lihat Portfolio</span>
              </a>
            </div>

            {/* Ikon Media Sosial */}
            <div className="mt-9 flex items-center gap-4 border-t border-slate-200/80 pt-6">
              <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
                Terhubung
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Zullvi Indra Pradana"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Zullvi Indra Pradana"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.emailUrl}
                  aria-label="Email Zullvi Indra Pradana"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Foto Profil Kanan */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[360px] lg:ml-auto">
              {/* Lapisan aksen soft blue di belakang foto */}
              <div
                className="absolute -right-3 -bottom-3 h-full w-full rounded-[2rem] bg-blue-100/80"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white p-3 shadow-[0_20px_50px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:-translate-y-1">
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[1.25rem] bg-slate-50">
                  <Image
                    src={profile.profileImage}
                    alt={profile.profileImageAlt}
                    fill
                    preload
                    sizes="(max-width: 768px) 320px, 360px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Informasi ringkas pendidikan di bawah foto */}
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/90 px-4 py-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      Pendidikan
                    </p>
                    <p className="truncate text-xs font-semibold text-slate-800">
                      {profile.educationBadge}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
