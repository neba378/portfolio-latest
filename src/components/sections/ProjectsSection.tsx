"use client";

import { useEffect, useState } from "react";
import {
  ExternalLink,
  X,
  ArrowUpRight,
  Activity,
  Terminal,
  Layers,
  MapPin,
  BookOpen,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import {
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  ProjectItem,
} from "@/data/portfolio";

function ProjectPreviewGraphic({ variant }: { variant: ProjectItem["layoutVariant"] }) {
  if (variant === "hakimhub") {
    return (
      <div className="border border-[#454E56] bg-[#191D2B] p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-[#454E56] pb-2">
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-[#27AE60]" />
            <span className="font-mono-code text-[11px] text-[#F8F8F8]">
              HAKIMHUB // CLINICAL PORTAL
            </span>
          </div>
          <span className="font-mono-code text-[10px] text-[#27AE60] border border-[#27AE60] px-1.5 py-0.5">
            AI ENABLED
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-[11px] font-mono-code">
          <div className="border border-[#454E56] bg-[#222837] p-2.5">
            <div className="text-[#6C7983]">DISCOVERY</div>
            <div className="text-[#F8F8F8] font-semibold mt-1">Hospitals &amp; MDs</div>
          </div>
          <div className="border border-[#454E56] bg-[#222837] p-2.5">
            <div className="text-[#6C7983]">BOOKING</div>
            <div className="text-[#F8F8F8] font-semibold mt-1">Appointments</div>
          </div>
          <div className="border border-[#454E56] bg-[#222837] p-2.5">
            <div className="text-[#6C7983]">RECORDS</div>
            <div className="text-[#27AE60] font-semibold mt-1">Real-time Sync</div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "patchpilot") {
    return (
      <div className="border border-[#27AE60]/60 bg-[#000000] p-4 font-mono-code text-[11px] space-y-1.5">
        <div className="flex items-center justify-between border-b border-[#454E56] pb-1.5">
          <span className="text-[#27AE60] flex items-center gap-1.5">
            <Terminal size={13} />
            PATCHPILOT // AI ON-CALL SRE
          </span>
          <span className="text-[10px] text-[#B2BECD]">DRAFT PR</span>
        </div>
        <div className="text-[#B2BECD]">&gt; webhook: sentry_error_ingested</div>
        <div className="text-[#6C7983]">&gt; sandbox: mutation_tests_passed</div>
        <div className="text-[#27AE60]">&gt; github: verified_draft_pr_opened</div>
      </div>
    );
  }

  if (variant === "jobhunter") {
    return (
      <div className="border border-[#454E56] bg-[#000000] p-4 font-mono-code text-[11px] space-y-1.5">
        <div className="flex items-center gap-2 text-[#27AE60] border-b border-[#454E56] pb-1.5">
          <Terminal size={13} />
          <span>ai-job-hunter // pipeline</span>
        </div>
        <div className="text-[#B2BECD]">&gt; ingest: global_feeds --filter=preferences</div>
        <div className="text-[#6C7983]">&gt; rank: llm_matcher --score &gt;= 0.85</div>
        <div className="text-[#27AE60]">&gt; dispatch: telegram_bot --alerts=live</div>
      </div>
    );
  }

  if (variant === "ims") {
    return (
      <div className="border border-[#454E56] bg-[#191D2B] p-3.5 space-y-2 text-[11px] font-mono-code">
        <div className="flex items-center justify-between text-[#B2BECD]">
          <span className="flex items-center gap-1.5">
            <Layers size={13} className="text-[#27AE60]" />
            ADMIN WORKFLOWS
          </span>
          <span className="text-[#6C7983]">RBAC</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="border border-[#454E56] bg-[#222837] px-2 py-1.5 text-[#F8F8F8]">
            Users
          </div>
          <div className="border border-[#454E56] bg-[#222837] px-2 py-1.5 text-[#F8F8F8]">
            Cohorts
          </div>
          <div className="border border-[#454E56] bg-[#222837] px-2 py-1.5 text-[#27AE60]">
            Microservices
          </div>
        </div>
      </div>
    );
  }

  if (variant === "taxitera") {
    return (
      <div className="border border-[#454E56] bg-[#191D2B] p-3.5 space-y-2 text-[11px] font-mono-code">
        <div className="flex items-center justify-between text-[#B2BECD]">
          <span className="flex items-center gap-1.5">
            <MapPin size={13} className="text-[#27AE60]" />
            ADDIS ABABA TRANSIT MAP
          </span>
          <span className="text-[#27AE60]">PWA</span>
        </div>
        <div className="border border-[#454E56] bg-[#222837] px-3 py-2 text-[#B2BECD]">
          Terminal → Route Lookup → Minibus Corridors
        </div>
      </div>
    );
  }

  return (
    <div className="border border-[#454E56] bg-[#191D2B] p-3.5 space-y-2 text-[11px] font-mono-code">
      <div className="flex items-center justify-between text-[#B2BECD]">
        <span className="flex items-center gap-1.5">
          <BookOpen size={13} className="text-[#27AE60]" />
          GRADE 9 PILOT // EDTECH
        </span>
        <span className="text-[#6C7983]">WEB + FLUTTER</span>
      </div>
      <div className="border border-[#454E56] bg-[#222837] px-3 py-2 text-[#B2BECD]">
        Low-bandwidth delivery · Student learning flows
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    document.body.dataset.modalOpen = selected ? "true" : "false";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section
      id="projects"
      className="relative w-full lg:w-[100vw] min-h-screen lg:h-screen flex-shrink-0 flex flex-col justify-center px-6 py-24 lg:py-20 lg:px-14"
    >
      <div className="max-w-6xl w-full mx-auto space-y-6 lg:max-h-[78vh] lg:overflow-y-auto custom-scroll pr-2">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#454E56] pb-4">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#27AE60] mb-1">
              03 — Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8F8F8]">
              Engineered Products &amp; Systems
            </h2>
          </div>
          <span className="font-mono-code text-xs text-[#6C7983]">
            CLICK ANY PROJECT FOR ARCHITECTURE DETAILS
          </span>
        </div>

        {/* 01 & 02 Flagship Editorial Pair */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {FEATURED_PROJECTS.slice(0, 2).map((project) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              className="border border-[#454E56] bg-[#222837] p-6 flex flex-col justify-between gap-5 hover:border-[#27AE60] transition-colors cursor-pointer group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs text-[#27AE60]">
                    PROJECT {project.num} // {project.category.toUpperCase()}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#6C7983] group-hover:text-[#27AE60] transition-colors"
                  />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#F8F8F8]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#B2BECD] mt-1.5 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <ProjectPreviewGraphic variant={project.layoutVariant} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#454E56]">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-code text-[11px] px-2 py-0.5 border border-[#454E56] bg-[#191D2B] text-[#B2BECD]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#27AE60] hover:underline"
                  >
                    <span>Live</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* 03 - 06 Featured Systems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FEATURED_PROJECTS.slice(2).map((project) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              className="border border-[#454E56] bg-[#222837] p-5 flex flex-col justify-between gap-4 hover:border-[#27AE60] transition-colors cursor-pointer group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-[11px] text-[#27AE60]">
                    {project.num} — {project.category}
                  </span>
                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="text-[#B2BECD] hover:text-[#F8F8F8]"
                      >
                        <GithubIcon size={14} />
                      </a>
                    )}
                    <ArrowUpRight
                      size={15}
                      className="text-[#6C7983] group-hover:text-[#27AE60]"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-[#F8F8F8]">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#B2BECD] mt-1 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <ProjectPreviewGraphic variant={project.layoutVariant} />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono-code text-[11px] px-2 py-0.5 border border-[#454E56] bg-[#191D2B] text-[#B2BECD]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Secondary Project Archive */}
        <div className="border border-[#454E56] bg-[#222837] p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#454E56] pb-2.5">
            <h3 className="font-display text-base font-bold text-[#F8F8F8]">
              Project Archive
            </h3>
            <span className="font-mono-code text-[11px] text-[#6C7983]">
              ADDITIONAL SYSTEMS &amp; REPOSITORIES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {ARCHIVE_PROJECTS.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelected(item)}
                className="border border-[#454E56] bg-[#191D2B] p-3.5 flex flex-col justify-between gap-2.5 hover:border-[#27AE60] transition-colors cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-[#F8F8F8]">
                      {item.title}
                    </span>
                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.githubUrl && (
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${item.title} GitHub`}
                          className="text-[#B2BECD] hover:text-[#F8F8F8]"
                        >
                          <GithubIcon size={13} />
                        </a>
                      )}
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${item.title} Live`}
                          className="text-[#27AE60] hover:text-[#41C271]"
                        >
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-[#B2BECD] mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono-code text-[10px] text-[#6C7983]"
                    >
                      [{t}]
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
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
            className="border border-[#454E56] bg-[#222837] max-w-xl w-full p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#454E56] pb-4">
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

            <p className="text-sm leading-relaxed text-[#B2BECD]">
              {selected.description}
            </p>

            <div className="space-y-2">
              <div className="font-mono-code text-[11px] uppercase tracking-wider text-[#6C7983]">
                Key Capabilities
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#F8F8F8]">
                {selected.highlights.map((h) => (
                  <li
                    key={h}
                    className="border border-[#454E56] bg-[#191D2B] px-3 py-2 flex items-center gap-2"
                  >
                    <span className="h-1.5 w-1.5 bg-[#27AE60] flex-shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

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
