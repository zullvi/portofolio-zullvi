"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Images } from "lucide-react";
import { ProjectModal } from "@/components/ProjectModal";
import type { PortfolioData, ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  labels: PortfolioData["sections"]["portfolio"];
}

export function ProjectsSection({ projects, labels }: ProjectsSectionProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const selectedProject =
    projects.find((p) => p.id === selectedProjectId) ?? null;

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-t border-slate-100 bg-white py-16 sm:py-20 lg:py-24"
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

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2">
          {projects.map((project) => {
            const galleryCount = project.gallery?.length ?? 0;

            return (
              <article
                key={project.id}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_20px_45px_rgba(37,99,235,0.12)]"
              >
                {/* High-contrast dark-navy browser showcase frame so white screenshots pop */}
                <div className="relative bg-gradient-to-br from-[#0B1120] via-[#131C31] to-[#1E293B] p-3.5 sm:p-4">
                  {/* Subtle browser top bar */}
                  <div className="mb-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-slate-500/70" />
                      <span className="h-2 w-2 rounded-full bg-slate-500/70" />
                      <span className="h-2 w-2 rounded-full bg-slate-500/70" />
                    </div>
                    <span className="rounded-full border border-blue-400/30 bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200">
                      {project.category}
                    </span>
                  </div>

                  {/* Screenshot frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 bg-white shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    {galleryCount > 1 ? (
                      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                        <Images className="h-3 w-3 text-sky-300" aria-hidden="true" />
                        <span>{galleryCount}</span>
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-2.5 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="inline-flex flex-1 items-center justify-between rounded-full border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-xs font-semibold text-blue-700 transition-all duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <span>{labels.detailButton}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{labels.modalDemoButton}</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        key={selectedProject?.id ?? "closed"}
        project={selectedProject}
        labels={labels}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
