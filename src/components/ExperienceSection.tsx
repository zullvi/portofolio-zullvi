import {
  Briefcase,
  Building2,
  Calendar,
  ExternalLink,
  FileText,
  MapPin,
  Users,
  Award,
} from "lucide-react";
import type { ExperienceCategory, ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

const categoryIconMap: Record<ExperienceCategory, typeof Briefcase> = {
  Magang: Building2,
  Kerja: Briefcase,
  Organisasi: Users,
  Kepanitiaan: Award,
};

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section
      id="pengalaman"
      className="scroll-mt-20 border-t border-slate-100 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-700">
            Pengalaman
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Riwayat Pengalaman &amp; Kegiatan
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Wadah terstruktur untuk pengalaman magang, kerja, organisasi, dan kepanitiaan. Bagian di bawah menggunakan placeholder yang dapat langsung diisi dengan pengalaman asli Anda.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative mx-auto mt-14 max-w-4xl pl-6 sm:pl-10">
          {/* Garis vertikal timeline */}
          <div
            className="absolute bottom-2 left-2.5 top-2 w-0.5 bg-blue-100 sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {experience.map((item) => {
              const Icon = categoryIconMap[item.category];
              return (
                <article key={item.id} className="relative">
                  {/* Titik penanda timeline */}
                  <div
                    className="absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-blue-600 bg-white shadow-xs sm:-left-[34px] sm:h-6 sm:w-6"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-blue-600" />
                  </div>

                  {/* Kartu Timeline */}
                  <div
                    className={`rounded-3xl border p-6 transition-all duration-200 hover:border-blue-200 hover:shadow-[0_14px_34px_rgba(37,99,235,0.06)] sm:p-7 ${
                      item.isTemplate
                        ? "border-dashed border-slate-300 bg-slate-50/60"
                        : "border-slate-200/90 bg-white"
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-5 md:flex-row md:items-start">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-blue-50 px-3 py-0.5 text-xs font-semibold text-blue-700">
                              {item.category}
                            </span>
                            {item.isTemplate ? (
                              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                                Placeholder Siap Diisi
                              </span>
                            ) : null}
                          </div>

                          <h3 className="mt-2 font-display text-lg font-bold text-slate-900 sm:text-xl">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-slate-600">
                            {item.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5 text-xs text-slate-600 md:flex-col md:items-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 font-medium text-slate-700">
                          <Calendar className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-1 text-slate-500">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Deskripsi Tanggung Jawab */}
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {item.description}
                    </p>

                    {item.responsibilities.length > 0 ? (
                      <ul className="mt-3.5 space-y-2">
                        {item.responsibilities.map((resp, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500"
                              aria-hidden="true"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {/* Dokumentasi jika tersedia */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-4">
                      {item.documentationUrl ? (
                        <a
                          href={item.documentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-600 hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Lihat Dokumentasi</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                          <FileText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>
                            {item.documentationNote ?? "Dokumentasi belum dilampirkan"}
                          </span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
