"use client";

import { useEffect, useState } from "react";
import { ExternalLink, X, ArrowUpRight, Eye } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import {
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  ProjectItem,
} from "@/data/portfolio";

const TABS = ["Featured", "Archive", "All"] as const;

function VisualProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    setTilt({ x: rx, y: ry });
  };

  return (
    <article
      onClick={() => onSelect(project)}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.2s ease-out",
      }}
      className="border border-[#454E56] bg-[#222837] overflow-hidden hover:border-[#27AE60] transition-colors cursor-pointer group flex flex-col"
    >
      {/* Visual Image Preview + Old-Portfolio Hover Overlay */}
      <div className="relative aspect-[16/9] w-full flex-shrink-0 overflow-hidden bg-[#141824]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Sleek Dark Architectural Hover Scrim + Bottom Action Bar */}
        <div className="absolute inset-0 bg-[#191D2B]/75 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-4">
          <div className="flex items-center justify-between translate-y-[-6px] group-hover:translate-y-0 transition-transform duration-300">
            <span className="font-mono-code text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#191D2B]/90 border border-[#27AE60] text-[#27AE60]">
              {project.category}
            </span>
            <span className="font-mono-code text-[11px] text-[#F8F8F8]">
              {project.num}
            </span>
          </div>

          <div
            className="flex items-center gap-2 translate-y-3 group-hover:translate-y-0 transition-transform duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                title="GitHub Repository"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#454E56] bg-[#191D2B] text-[#F8F8F8] text-xs font-mono-code hover:border-[#27AE60] hover:text-[#27AE60] transition-colors"
              >
                <GithubIcon size={13} />
                <span>Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                title="Live Deployment"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#27AE60] text-[#000000] text-xs font-mono-code font-semibold hover:bg-[#41C271] transition-colors"
              >
                <Eye size={13} />
                <span>Live</span>
              </a>
            )}
            <button
              onClick={() => onSelect(project)}
              title="View Architecture Details"
              className="ml-auto inline-flex items-center gap-1 px-3 py-1.5 border border-[#454E56] bg-[#222837] text-[#F8F8F8] text-xs font-mono-code hover:border-[#27AE60] transition-colors cursor-pointer"
            >
              <span>Details</span>
              <ArrowUpRight size={13} className="text-[#27AE60]" />
            </button>
          </div>
        </div>
      </div>

      {/* Compact Footer (Clean & Scannable) */}
      <div className="p-4 flex flex-col justify-between gap-2.5 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-[#F8F8F8] truncate">
            {project.title}
          </h3>
          <span className="font-mono-code text-[11px] text-[#27AE60] flex-shrink-0">
            {project.num}
          </span>
        </div>

        <p className="text-xs text-[#B2BECD] line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.slice(0, 3).map((t) => (
            <span
              key={t}
              className="font-mono-code text-[10px] px-2 py-0.5 border border-[#454E56] bg-[#191D2B] text-[#B2BECD]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Featured");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    document.body.dataset.modalOpen = selected ? "true" : "false";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const items =
    tab === "Featured"
      ? FEATURED_PROJECTS
      : tab === "Archive"
      ? ARCHIVE_PROJECTS
      : [...FEATURED_PROJECTS, ...ARCHIVE_PROJECTS];

  return (
    <section
      id="projects"
      className="relative w-full lg:w-[100vw] min-h-screen lg:h-screen flex-shrink-0 flex flex-col justify-center px-6 py-24 lg:py-20 lg:px-14"
    >
      <div className="max-w-6xl w-full mx-auto flex flex-col gap-5 lg:h-[78vh]">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#454E56] pb-3.5">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#27AE60] mb-1">
              03 — Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8F8F8]">
              My <span className="text-[#27AE60]">Portfolio</span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5 border border-[#454E56] bg-[#222837] p-1 self-start sm:self-auto">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="px-3.5 py-1.5 text-xs font-mono-code font-semibold transition-colors cursor-pointer"
                style={{
                  backgroundColor: tab === t ? "#27AE60" : "transparent",
                  color: tab === t ? "#000000" : "#B2BECD",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Clean 3-Column Visual Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-max gap-5 flex-1 min-h-0 lg:overflow-y-auto custom-scroll pr-2 pb-8">
          {items.map((project) => (
            <VisualProjectCard
              key={project.id}
              project={project}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/80 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="border border-[#454E56] bg-[#222837] max-w-xl w-full p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#454E56] pb-3.5">
              <div>
                <span className="font-mono-code text-xs text-[#27AE60]">
                  PROJECT {selected.num} — {selected.category.toUpperCase()}
                </span>
                <h3
                  id="modal-project-title"
                  className="font-display text-2xl font-bold text-[#F8F8F8] mt-1"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="p-2 border border-[#454E56] bg-[#191D2B] text-[#B2BECD] hover:text-[#F8F8F8] hover:border-[#27AE60] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden border border-[#454E56] bg-[#141824]">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm leading-relaxed text-[#B2BECD]">
              {selected.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono-code text-xs px-2.5 py-1 border border-[#454E56] bg-[#191D2B] text-[#B2BECD]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2 border-t border-[#454E56]">
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#27AE60] text-[#000000] font-semibold px-5 py-2.5 text-xs hover:bg-[#41C271] transition-colors"
                >
                  <ExternalLink size={14} />
                  Visit Live Site
                </a>
              )}
              {selected.githubUrl && (
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#454E56] bg-[#191D2B] text-[#F8F8F8] font-semibold px-5 py-2.5 text-xs hover:border-[#27AE60] transition-colors"
                >
                  <GithubIcon size={14} />
                  View Repository
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
