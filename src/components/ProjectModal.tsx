"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CheckCircle2, ExternalLink, Info, Target, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { PortfolioData, ProjectItem } from "@/types/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  labels: PortfolioData["sections"]["portfolio"];
  onClose: () => void;
}

export function ProjectModal({ project, labels, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.image, label: project.title, alt: project.imageAlt }];
  const currentShot = gallery[activeIndex] ?? gallery[0];
  const hasLinks = Boolean(project.demoUrl || project.repoUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-[0_24px_64px_rgba(15,23,42,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={labels.modalCloseButton}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white shadow-xs transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* High-contrast dark-navy showcase stage */}
        <div className="bg-gradient-to-br from-[#0B1120] via-[#131C31] to-[#1E293B] p-4 sm:p-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15 bg-white shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
            <Image
              src={currentShot.src}
              alt={currentShot.alt}
              fill
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-contain bg-white"
            />
          </div>

          {gallery.length > 1 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {gallery.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-blue-600 text-white shadow-xs"
                        : "border border-white/15 bg-white/10 text-slate-200 hover:bg-white/20"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-blue-600">
              PROJECT {project.index}
            </span>
            <span className="text-slate-300">•</span>
            <span className="rounded-full bg-blue-50 px-3 py-0.5 text-xs font-semibold text-blue-700">
              {project.category}
            </span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {project.fullDescription}
          </p>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <Target className="h-4 w-4" aria-hidden="true" />
              <span>{labels.modalPurposeTitle}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {project.purpose}
            </p>
          </div>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              {labels.modalFeaturesTitle}
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((highlight, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              {labels.modalTechTitle}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{labels.modalDemoButton}</span>
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{labels.modalRepoButton}</span>
                </a>
              ) : null}
              {!hasLinks ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Info className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
                  <span>{labels.modalNoDemo}</span>
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              {labels.modalCloseButton}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
