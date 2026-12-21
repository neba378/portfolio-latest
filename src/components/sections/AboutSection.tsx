"use client";

import { ABOUT_STATS, SKILL_BARS } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full lg:w-[100vw] min-h-screen lg:h-screen flex-shrink-0 flex items-center justify-center px-6 py-24 lg:py-20 lg:px-14"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Concise Narrative + Animated Stat Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#27AE60] mb-2">
              02 — About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#F8F8F8]">
              Beyond writing code,{" "}
              <span className="text-[#27AE60]">I engineer solutions.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#B2BECD]">
            BSc in Computer Science &amp; Engineering from{" "}
            <span className="text-[#F8F8F8] font-medium">ASTU (3.98/4.0)</span>,{" "}
            <span className="text-[#F8F8F8] font-medium">A2SV</span> Backend Lead,
            and Co-founder of{" "}
            <span className="text-[#F8F8F8] font-medium">Rhizan Technologies</span>.
            I build scalable backends, full-stack products, and applied AI systems.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-[#454E56] bg-[#222837] p-4 hover:border-[#27AE60] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="font-display text-2xl font-bold text-[#27AE60]">
                  {stat.value}
                </div>
                <div className="font-mono-code text-[11px] text-[#B2BECD] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Old-Portfolio-Inspired Animated Skill Progress Bars */}
        <div className="lg:col-span-7 border border-[#454E56] bg-[#222837] p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between border-b border-[#454E56] pb-3">
            <h3 className="font-display text-lg font-bold text-[#F8F8F8]">
              My Skills
            </h3>
            <span className="font-mono-code text-[11px] text-[#27AE60]">
              BACKEND · FULL-STACK · AI
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {SKILL_BARS.map((skill) => (
              <div key={skill.name} className="space-y-1.5 group">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#F8F8F8] group-hover:text-[#27AE60] transition-colors">
                    {skill.name}
                  </span>
                  <span className="font-mono-code text-[#6C7983]">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 w-full bg-[#191D2B] border border-[#454E56]/60 overflow-hidden">
                  <div
                    className="h-full bg-[#27AE60] transition-all duration-700 ease-out group-hover:bg-[#41C271]"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
