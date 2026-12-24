import Image from "next/image";
import { ArrowRight, GraduationCap, Mail, MessageCircle } from "lucide-react";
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
      {/* Ambient soft blue & sky glows */}
      <div
        className="pointer-events-none absolute -top-28 right-0 h-[440px] w-[440px] rounded-full bg-blue-200/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-16 h-[320px] w-[320px] rounded-full bg-sky-100/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Teks Kiri */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-4 py-1.5 text-sm font-semibold text-blue-700 shadow-2xs">
              {profile.greeting}
            </span>

            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {profile.fullName}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-slate-800 via-blue-800 to-slate-700 bg-clip-text text-lg font-semibold text-transparent sm:text-xl">
              {profile.role}
            </p>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
              {profile.heroDescription}
            </p>

            {/* Tombol Aksi Utama */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-600 hover:shadow-[0_14px_28px_rgba(37,99,235,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                <span>{profile.contactCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-7 py-3.5 text-sm font-semibold text-blue-700 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                <span>{profile.portfolioCta}</span>
              </a>
            </div>

            {/* Kontak Cepat */}
            <div className="mt-9 flex items-center gap-4 border-t border-slate-200/80 pt-6">
              <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
                {profile.quickContactLabel}
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={profile.emailUrl}
                  aria-label="Email Zullvi Indra Pradana"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Zullvi Indra Pradana"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Foto Profil Kanan */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[360px] lg:ml-auto">
              {/* Soft glowing aura & decorative ring behind portrait */}
              <div
                className="animate-pulse-soft pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-blue-500/20 via-sky-300/25 to-indigo-400/20 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="animate-float-slow pointer-events-none absolute -top-3 -left-3 h-6 w-6 rounded-full bg-sky-400/70 shadow-[0_0_18px_rgba(56,189,248,0.65)]"
                aria-hidden="true"
              />
              <div
                className="animate-float-slow pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 rounded-full bg-blue-500/75 shadow-[0_0_14px_rgba(37,99,235,0.6)]"
                aria-hidden="true"
              />
              <div
                className="absolute -right-3 -bottom-3 h-full w-full rounded-[2rem] border border-blue-200/70 bg-gradient-to-br from-blue-100/90 to-sky-50/80"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-blue-100 bg-white p-3 shadow-[0_22px_55px_rgba(37,99,235,0.12)] transition-transform duration-300 hover:-translate-y-1">
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[1.25rem] bg-gradient-to-b from-slate-50 to-blue-50/60">
                  <Image
                    src={profile.profileImage}
                    alt={profile.profileImageAlt}
                    fill
                    preload
                    sizes="(max-width: 768px) 320px, 360px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="mt-3 flex items-center gap-3 rounded-xl border border-blue-100/80 bg-gradient-to-r from-blue-50/80 to-slate-50 px-4 py-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xs">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                      {profile.educationLabel}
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
