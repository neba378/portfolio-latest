"use client";

import { ExternalLink, GraduationCap, Code2, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { EXPERIENCE, PROFILE } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full lg:w-[100vw] min-h-screen lg:h-screen flex-shrink-0 flex flex-col justify-center px-6 py-24 lg:py-20 lg:px-14"
    >
      <div className="max-w-6xl w-full mx-auto space-y-6 lg:max-h-[78vh] lg:overflow-y-auto custom-scroll pr-1">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#454E56] pb-4">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#27AE60] mb-1">
              04 — Experience &amp; Education
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8F8F8]">
              Engineering Timeline
            </h2>
          </div>
          <span className="font-mono-code text-xs text-[#6C7983]">
            INDUSTRY • LEADERSHIP • COMPETITIVE PROGRAMMING
          </span>
        </div>

        {/* Horizontal-Style Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXPERIENCE.map((item, idx) => (
            <div
              key={idx}
              className={`border p-5 flex flex-col justify-between gap-3 ${
                item.isFounder
                  ? "border-[#27AE60] bg-[#222837]"
                  : "border-[#454E56] bg-[#222837]"
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-code text-[11px] px-2 py-0.5 border ${
                      item.isFounder
                        ? "border-[#27AE60] text-[#27AE60]"
                        : "border-[#454E56] text-[#6C7983]"
                    }`}
                  >
                    {item.isFounder ? "CO-FOUNDER" : item.period}
                  </span>
                  <span className="font-mono-code text-[11px] text-[#6C7983]">
                    {item.location}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-[#F8F8F8]">
                    {item.organization}
                  </h3>
                  <p className="text-xs font-medium text-[#27AE60]">{item.role}</p>
                </div>

                <p className="text-xs leading-relaxed text-[#B2BECD]">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Education & Competitive Programming Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1">
          <div className="lg:col-span-7 border border-[#454E56] bg-[#222837] p-5 flex items-start gap-4">
            <div className="p-2.5 border border-[#27AE60] text-[#27AE60] flex-shrink-0">
              <GraduationCap size={18} />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-sm font-bold text-[#F8F8F8]">
                  Adama Science and Technology University (ASTU)
                </h3>
                <span className="font-mono-code text-[11px] text-[#27AE60] border border-[#27AE60] px-2 py-0.5">
                  CGPA 3.98 / 4.0
                </span>
              </div>
              <p className="text-xs text-[#B2BECD]">
                BSc in Computer Science and Engineering — Top of Class honors, CSEC Club Vice President, and 2nd Place at A2SV Internal Hackathon.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#454E56] bg-[#222837] p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#27AE60]">
                Profiles &amp; Problem Solving
              </span>
              <span className="font-mono-code text-[11px] text-[#6C7983]">
                900+ Solved
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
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
                    className="flex items-center justify-between border border-[#454E56] bg-[#191D2B] px-3 py-2 text-xs text-[#B2BECD] hover:text-[#F8F8F8] hover:border-[#27AE60] transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Icon size={13} />
                      {link.label}
                    </span>
                    <ExternalLink size={12} className="text-[#6C7983]" />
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
