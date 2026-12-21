"use client";

import {
  Briefcase,
  Code2,
  ExternalLink,
  GraduationCap,
  Rocket,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { EXPERIENCE, PROFILE } from "@/data/portfolio";

const ROLE_ICONS = [Rocket, ShieldCheck, Server, Code2, Terminal];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full lg:w-[100vw] min-h-screen lg:h-screen flex-shrink-0 flex flex-col justify-center px-6 py-24 lg:py-20 lg:px-14"
    >
      <div className="max-w-6xl w-full mx-auto space-y-6 lg:max-h-[78vh] lg:overflow-y-auto custom-scroll pr-2">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#454E56] pb-3.5">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#27AE60] mb-1">
              04 — Experience &amp; Education
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8F8F8]">
              My <span className="text-[#27AE60]">Timeline</span>
            </h2>
          </div>
          <span className="font-mono-code text-xs text-[#6C7983]">
            CAREER · LEADERSHIP · EDUCATION
          </span>
        </div>

        {/* Classic 2-Column Visual Timeline with Circular Icon Nodes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-5 pt-1">
          {EXPERIENCE.map((item, idx) => {
            const Icon = ROLE_ICONS[idx % ROLE_ICONS.length] ?? Briefcase;
            return (
              <div
                key={idx}
                className="relative pl-12 pb-2 group"
              >
                {/* Vertical Timeline Spine */}
                <span className="absolute left-[19px] top-10 bottom-0 w-[2px] bg-[#454E56] group-hover:bg-[#27AE60]/60 transition-colors" />

                {/* Circular Icon Node */}
                <div
                  className={`absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center border transition-transform duration-300 group-hover:scale-110 ${
                    item.isFounder
                      ? "bg-[#27AE60] text-[#000000] border-[#27AE60]"
                      : "bg-[#222837] text-[#27AE60] border-[#454E56] group-hover:border-[#27AE60]"
                  }`}
                >
                  <Icon size={17} />
                </div>

                {/* Timeline Content Card */}
                <div
                  className={`border p-4 transition-all duration-300 group-hover:-translate-y-0.5 ${
                    item.isFounder
                      ? "border-[#27AE60] bg-[#222837]"
                      : "border-[#454E56] bg-[#222837] group-hover:border-[#27AE60]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`font-mono-code text-[11px] px-2.5 py-0.5 ${
                        item.isFounder
                          ? "bg-[#27AE60] text-[#000000] font-bold"
                          : "bg-[#191D2B] text-[#B2BECD] border border-[#454E56]"
                      }`}
                    >
                      {item.isFounder ? "CO-FOUNDER" : item.period}
                    </span>
                    <span className="font-mono-code text-[11px] text-[#6C7983]">
                      {item.location}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-[#F8F8F8]">
                    {item.role}{" "}
                    <span className="text-[#27AE60] font-semibold">
                      — {item.organization}
                    </span>
                  </h3>

                  <p className="text-xs leading-relaxed text-[#B2BECD] mt-1.5">
                    {item.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Education & Competitive Programming Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
          <div className="lg:col-span-7 border border-[#454E56] bg-[#222837] p-4 flex items-center gap-4 hover:border-[#27AE60] transition-colors">
            <div className="w-10 h-10 rounded-full bg-[#191D2B] border border-[#27AE60] text-[#27AE60] flex items-center justify-center flex-shrink-0">
              <GraduationCap size={18} />
            </div>
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-sm font-bold text-[#F8F8F8]">
                  Adama Science and Technology University (ASTU)
                </h3>
                <span className="font-mono-code text-[11px] bg-[#27AE60] text-[#000000] font-bold px-2 py-0.5">
                  CGPA 3.98 / 4.0
                </span>
              </div>
              <p className="text-xs text-[#B2BECD]">
                BSc Computer Science &amp; Engineering · CSEC Club VP · 2nd Place A2SV Hackathon
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#454E56] bg-[#222837] p-4 flex flex-col justify-center gap-2.5">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
              {[
                { label: "GitHub", href: PROFILE.socials.github, icon: GithubIcon },
                { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: LinkedinIcon },
                { label: "LeetCode", href: PROFILE.socials.leetcode, icon: Code2 },
                { label: "Codeforces", href: PROFILE.socials.codeforces, icon: Terminal },
              ].map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between border border-[#454E56] bg-[#191D2B] px-3 py-1.5 text-xs text-[#B2BECD] hover:text-[#F8F8F8] hover:border-[#27AE60] transition-colors"
                  >
                    <span className="flex items-center gap-1.5">
                      <Icon size={13} />
                      {link.label}
                    </span>
                    <ExternalLink size={11} className="text-[#6C7983]" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
