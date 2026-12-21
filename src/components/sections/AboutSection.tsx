"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Cpu, Database, Layers } from "lucide-react";
import { ABOUT_STATS, SKILL_BARS } from "@/data/portfolio";

type SkillTab = "All" | "Backend" | "Frontend" | "Data & AI";

const SKILL_GROUPS: { name: string; level: number; group: Exclude<SkillTab, "All"> }[] = [
  { name: "TypeScript", level: 92, group: "Frontend" },
  { name: "Python", level: 92, group: "Backend" },
  { name: "JavaScript", level: 94, group: "Frontend" },
  { name: "Next.js / React", level: 90, group: "Frontend" },
  { name: "Node.js / NestJS", level: 88, group: "Backend" },
  { name: "FastAPI", level: 88, group: "Backend" },
  { name: "Go (Gin)", level: 82, group: "Backend" },
  { name: "PostgreSQL & Redis", level: 88, group: "Data & AI" },
  { name: "MongoDB", level: 85, group: "Data & AI" },
  { name: "AI Agents & Docker", level: 86, group: "Data & AI" },
];

const TABS: { label: SkillTab; icon: typeof Layers }[] = [
  { label: "All", icon: Layers },
  { label: "Backend", icon: Code2 },
  { label: "Frontend", icon: Cpu },
  { label: "Data & AI", icon: Database },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<SkillTab>("All");
  const [animateBars, setAnimateBars] = useState(false);

  const replayBars = () => {
    setAnimateBars(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimateBars(true);
      });
    });
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          replayBars();
        } else {
          setAnimateBars(false);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);

    const onHash = () => {
      if (window.location.hash === "#about") replayBars();
    };
    window.addEventListener("hashchange", onHash);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const handleTabChange = (tab: SkillTab) => {
    setActiveTab(tab);
    replayBars();
  };

  const visibleSkills =
    activeTab === "All"
      ? SKILL_BARS.map((s) => ({
          ...s,
          group:
            SKILL_GROUPS.find((g) => g.name === s.name)?.group ?? "Backend",
        }))
      : SKILL_GROUPS.filter((s) => s.group === activeTab);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full lg:w-[100vw] min-h-screen lg:h-screen flex-shrink-0 flex items-center justify-center px-6 py-24 lg:py-20 lg:px-14"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Narrative + Stat Cards */}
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
            {ABOUT_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className={`relative border border-[#454E56] bg-[#222837] p-4 hover:border-[#27AE60] hover:-translate-y-1 transition-all duration-500 group overflow-hidden ${
                  animateBars ? "opacity-100 translate-y-0" : "opacity-60 translate-y-2"
                }`}
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-[#27AE60] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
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

        {/* Right: Interactive Tabbed & Animated Skill Matrix */}
        <div className="lg:col-span-7 border border-[#454E56] bg-[#222837] p-6 sm:p-7 space-y-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#27AE60]" />

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#454E56] pb-3.5">
            <h3 className="font-display text-lg font-bold text-[#F8F8F8]">
              My Skills
            </h3>

            <div className="flex flex-wrap items-center gap-1 border border-[#454E56] bg-[#191D2B] p-1">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.label;
                return (
                  <button
                    key={tab.label}
                    onClick={() => handleTabChange(tab.label)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono-code font-semibold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? "#27AE60" : "transparent",
                      color: active ? "#000000" : "#B2BECD",
                    }}
                  >
                    <Icon size={12} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-4">
            {visibleSkills.map((skill, idx) => (
              <div
                key={`${activeTab}-${skill.name}`}
                className="space-y-1.5 p-2.5 border border-transparent hover:border-[#454E56] hover:bg-[#191D2B]/60 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#F8F8F8] group-hover:text-[#27AE60] transition-colors">
                    {skill.name}
                  </span>
                  <span className="font-mono-code text-[#27AE60] tabular-nums">
                    {animateBars ? `${skill.level}%` : "0%"}
                  </span>
                </div>

                <div className="relative h-2.5 w-full bg-[#191D2B] border border-[#454E56]/70 overflow-hidden">
                  <div
                    className="relative h-full bg-[#27AE60] group-hover:bg-[#41C271] transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      width: animateBars ? `${skill.level}%` : "0%",
                      transitionDelay: `${idx * 60}ms`,
                    }}
                  >
                    <span className="absolute right-0 top-0 bottom-0 w-1 bg-[#F8F8F8]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
