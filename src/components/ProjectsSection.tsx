"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ProjectModal } from "@/components/ProjectModal";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-t border-slate-100 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-700">
            Portfolio
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Proyek yang Pernah Dikerjakan
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Beberapa proyek sistem informasi dan aplikasi berbasis web yang saya kerjakan untuk melatih analisis kebutuhan, pengelolaan data, serta penyajian antarmuka yang rapi.
          </p>
        </div>

        {/* Grid Kartu Proyek */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_40px_rgba(37,99,235,0.08)]"
            >
              {/* Gambar Preview */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-blue-100 bg-white/95 px-3 py-1 text-[11px] font-semibold text-blue-700 shadow-xs backdrop-blur-xs">
                  {project.category}
                </span>
              </div>

              {/* Isi Kartu */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                  {project.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {project.shortDescription}
                </p>

                {/* Teknologi */}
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

                {/* Tombol Detail Project */}
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex w-full items-center justify-between rounded-full border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-xs font-semibold text-blue-700 transition-all duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <span>Detail Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
