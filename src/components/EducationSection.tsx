import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import type {
  CertificationItem,
  EducationItem,
  PortfolioData,
} from "@/types/portfolio";

interface EducationSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
  labels: PortfolioData["sections"]["education"];
}

export function EducationSection({
  education,
  certifications,
  labels,
}: EducationSectionProps) {
  return (
    <section
      id="pendidikan"
      className="scroll-mt-20 border-t border-blue-100/70 bg-gradient-to-b from-blue-50/55 via-slate-50/70 to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-700">
            {labels.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {labels.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {labels.description}
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl space-y-6">
          {education.map((edu) => (
            <div
              key={edu.institution}
              className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.04)] sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block rounded-full bg-blue-50 px-3 py-0.5 text-xs font-semibold text-blue-700">
                        {edu.degree}
                      </span>
                      <span className="inline-block rounded-full border border-blue-200 bg-white px-3 py-0.5 font-mono text-xs font-semibold text-slate-700">
                        {edu.gpa}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-base font-medium text-slate-700">
                      {labels.programPrefix} {edu.program}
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
          ))}

          {/* Sertifikasi AI */}
          {certifications.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col rounded-3xl border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_14px_34px_rgba(37,99,235,0.06)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {cert.issuer} • {cert.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {cert.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
