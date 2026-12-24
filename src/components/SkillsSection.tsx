import { Code2, Database, FileSpreadsheet, Megaphone, Users } from "lucide-react";
import type { SkillCategory, SkillCategoryKey } from "@/types/portfolio";

interface SkillsSectionProps {
  skills: SkillCategory[];
}

const categoryIconMap: Record<SkillCategoryKey, typeof Code2> = {
  webdev: Code2,
  database: Database,
  office: FileSpreadsheet,
  content: Megaphone,
  softskills: Users,
};

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-slate-100 bg-slate-50/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-700">
            Keahlian
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Kemampuan Teknikal &amp; Personal
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Keterampilan teknis, administrasi perkantoran, konten digital, bahasa, dan soft skills yang mendukung kinerja profesional.
          </p>
        </div>

        {/* Grid 5 Kategori */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skills.map((category) => {
            const Icon = categoryIconMap[category.key];
            const isFullWidth = category.key === "softskills";

            return (
              <div
                key={category.key}
                className={`rounded-3xl border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:border-blue-200 hover:shadow-[0_14px_34px_rgba(37,99,235,0.06)] sm:p-7 ${
                  isFullWidth ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <div
                  className={`mt-6 grid gap-3 ${
                    isFullWidth ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"
                  }`}
                >
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-3 transition-colors hover:border-blue-100 hover:bg-blue-50/40"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full bg-blue-600"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold text-slate-800">
                          {skill.name}
                        </span>
                      </div>
                      {skill.note ? (
                        <p className="mt-1 pl-4.5 text-xs text-slate-500">
                          {skill.note}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
