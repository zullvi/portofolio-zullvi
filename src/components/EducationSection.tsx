import { Award, BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import type { EducationItem } from "@/types/portfolio";

interface EducationSectionProps {
  education: EducationItem[];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section
      id="pendidikan"
      className="scroll-mt-20 border-t border-slate-100 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-700">
            Pendidikan
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Riwayat Pendidikan &amp; Pengembangan Diri
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Latar belakang akademik serta wadah untuk sertifikat dan pelatihan pendukung kompetensi.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl space-y-8">
          {education.map((edu) => (
            <div key={edu.institution} className="space-y-6">
              {/* Kartu Pendidikan Utama */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.04)] sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-xs font-semibold text-blue-700">
                        {edu.degree}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-base font-medium text-slate-700">
                        {edu.program}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 text-xs text-slate-600 md:flex-col md:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 font-medium text-slate-700">
                      <Calendar className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-1 text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {edu.statusNote}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {edu.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Grid Sertifikat & Pelatihan */}
              <div className="grid gap-6 md:grid-cols-2">
                {/* Sertifikat */}
                <div className="rounded-3xl border border-slate-200/90 bg-white p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        Sertifikat
                      </h3>
                      <p className="text-xs text-slate-500">
                        Sertifikasi kompetensi atau keahlian
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {edu.certificates.map((cert) => (
                      <div
                        key={cert.id}
                        className={`rounded-2xl border p-4 ${
                          cert.isPlaceholder
                            ? "border-dashed border-slate-300 bg-slate-50/70"
                            : "border-slate-200 bg-slate-50/50"
                        }`}
                      >
                        <p className="text-sm font-semibold text-slate-800">
                          {cert.title}
                        </p>
                        <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
                          <span>{cert.issuer}</span>
                          <span className="font-mono">{cert.year}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pelatihan */}
                <div className="rounded-3xl border border-slate-200/90 bg-white p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        Pelatihan
                      </h3>
                      <p className="text-xs text-slate-500">
                        Workshop, seminar, atau kursus relevan
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {edu.trainings.map((training) => (
                      <div
                        key={training.id}
                        className={`rounded-2xl border p-4 ${
                          training.isPlaceholder
                            ? "border-dashed border-slate-300 bg-slate-50/70"
                            : "border-slate-200 bg-slate-50/50"
                        }`}
                      >
                        <p className="text-sm font-semibold text-slate-800">
                          {training.title}
                        </p>
                        <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
                          <span>{training.issuer}</span>
                          <span className="font-mono">{training.year}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
