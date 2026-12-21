"use client";

import { ABOUT_STATS, SKILL_CATEGORIES } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full lg:w-[100vw] min-h-screen lg:h-screen flex-shrink-0 flex items-center justify-center px-6 py-24 lg:py-20 lg:px-14"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start lg:items-center">
        {/* Left: Narrative + Compact Stats */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#27AE60] mb-2">
              02 — About
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#F8F8F8]">
              Beyond writing code,{" "}
              <span className="text-[#27AE60]">I engineer solutions.</span>
            </h2>
          </div>

          <div className="space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-[#B2BECD]">
            <p>
              I am a Software Engineer and Applied AI Engineer with a{" "}
              <span className="text-[#F8F8F8] font-medium">
                BSc in Computer Science and Engineering
              </span>{" "}
              from{" "}
              <span className="text-[#F8F8F8] font-medium">
                Adama Science and Technology University (CGPA: 3.98/4.0)
              </span>
              . I focus on designing reliable backend systems, full-stack products,
              and AI-enabled workflows that solve concrete operational problems.
            </p>
            <p>
              Through{" "}
              <span className="text-[#F8F8F8] font-medium">
                Africa to Silicon Valley (A2SV)
              </span>{" "}
              and competitive programming, I built strong foundations in algorithms
              and systems design. Today, as{" "}
              <span className="text-[#F8F8F8] font-medium">
                Co-founder of Rhizan Technologies
              </span>
              , I work alongside fellow engineers to build real software products for
              businesses.
            </p>
          </div>

          {/* Compact Statistics Row */}
          <div className="grid grid-cols-3 border border-[#454E56] bg-[#222837] divide-x divide-[#454E56]">
            {ABOUT_STATS.map((stat) => (
              <div key={stat.label} className="p-4">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#27AE60]">
                  {stat.value}
                </div>
                <div className="font-mono-code text-[11px] text-[#B2BECD] mt-1 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Organized Technical Skills Grid */}
        <div className="lg:col-span-6 border border-[#454E56] bg-[#222837] p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between border-b border-[#454E56] pb-3">
            <h3 className="font-display text-lg font-bold text-[#F8F8F8]">
              Technical Skills
            </h3>
            <span className="font-mono-code text-[11px] text-[#6C7983]">
              SYSTEMS • WEB • APPLIED AI
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="space-y-1.5">
                <div className="font-mono-code text-[11px] uppercase tracking-wider text-[#27AE60] font-semibold">
                  {cat.title}
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#B2BECD]">
                  {cat.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
