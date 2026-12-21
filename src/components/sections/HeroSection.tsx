"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, Download, MapPin, Briefcase } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

const TYPING_PHRASES = [
  "a Backend & Distributed Systems Engineer.",
  "an AI Agents & Applied AI Engineer.",
  "a Competitive Programmer (900+ Problems).",
  "a Top-of-Class CS Graduate (CGPA 3.98/4.00).",
];

function TypewriterRole() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCharCount(TYPING_PHRASES[0].length);
      return;
    }

    const current = TYPING_PHRASES[phraseIdx];
    let delay = isDeleting ? 32 : 58;

    if (!isDeleting && charCount === current.length) {
      delay = 1400;
    } else if (isDeleting && charCount === 0) {
      delay = 320;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setPhraseIdx((i) => (i + 1) % TYPING_PHRASES.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, phraseIdx]);

  return (
    <div className="font-mono-code text-sm sm:text-base text-[#F8F8F8] min-h-[28px] flex items-center">
      <span className="text-[#6C7983] mr-2">&gt;</span>
      <span className="text-[#B2BECD] mr-1.5">I am</span>
      <span className="text-[#27AE60] font-semibold">
        {TYPING_PHRASES[phraseIdx].slice(0, charCount)}
      </span>
      <span className="inline-block w-[2px] h-4 bg-[#27AE60] ml-0.5 animate-pulse" />
    </div>
  );
}

export default function HeroSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setTilt({ x: rx, y: ry });
  };

  const navigateToIndex = (index: number) => {
    const navButtons = document.querySelectorAll("header nav button");
    (navButtons[index] as HTMLElement | undefined)?.click();
  };

  return (
    <section
      id="home"
      className="relative w-full lg:w-[100vw] min-h-screen lg:h-screen flex-shrink-0 flex items-center justify-center px-6 pt-24 pb-20 lg:py-20 lg:px-14"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Copy & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 border border-[#454E56] bg-[#222837] px-3.5 py-1.5">
            <span className="h-2 w-2 bg-[#27AE60]" />
            <span className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-[#B2BECD]">
              {PROFILE.roleLabel}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl xl:text-[56px] font-bold leading-[1.06] tracking-tight text-[#F8F8F8]">
            {PROFILE.heroHeadlineLine1}
            <br />
            <span className="text-[#27AE60]">{PROFILE.heroHeadlineLine2}</span>
          </h1>

          <TypewriterRole />

          <p className="text-base sm:text-lg max-w-xl leading-relaxed text-[#B2BECD]">
            {PROFILE.heroSupporting}
          </p>

          {/* Compact Metadata Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-y border-[#454E56] py-3.5 text-xs text-[#B2BECD]">
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-[#27AE60] flex-shrink-0" />
              <span>{PROFILE.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase size={14} className="text-[#27AE60] flex-shrink-0" />
              <span>{PROFILE.experienceYears}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-[#27AE60] flex-shrink-0" />
              <span>Remote &amp; collaborations</span>
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => navigateToIndex(2)}
              className="inline-flex items-center gap-2.5 bg-[#27AE60] text-[#000000] font-semibold px-6 py-3 text-sm hover:bg-[#41C271] transition-colors cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => navigateToIndex(4)}
              className="inline-flex items-center gap-2 border border-[#454E56] bg-[#222837] text-[#F8F8F8] font-semibold px-6 py-3 text-sm hover:border-[#27AE60] transition-colors cursor-pointer"
            >
              <span>Let&apos;s Connect</span>
            </button>

            <a
              href={PROFILE.cvPath}
              download="Nebiyu_Musbah_CV.pdf"
              className="inline-flex items-center gap-2 border border-[#454E56] bg-[#191D2B] text-[#B2BECD] px-4 py-3 text-xs font-mono-code hover:text-[#F8F8F8] hover:border-[#27AE60] transition-colors"
            >
              <Download size={14} />
              <span>CV</span>
            </a>

            <div className="flex items-center gap-2 ml-1">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 border border-[#454E56] bg-[#222837] text-[#B2BECD] hover:text-[#F8F8F8] hover:border-[#27AE60] transition-colors"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 border border-[#454E56] bg-[#222837] text-[#B2BECD] hover:text-[#F8F8F8] hover:border-[#27AE60] transition-colors"
              >
                <LinkedinIcon size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Architectural 3D Portrait Composition */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{
              transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: "transform 0.25s ease-out",
            }}
            className="relative w-80 h-[420px] sm:w-[400px] sm:h-[500px] lg:w-[420px] lg:h-[520px]"
          >
            {/* Offset Architectural Back-Frame */}
            <div
              className="absolute -top-3 -right-3 w-full h-full border border-[#27AE60] bg-[#222837] -z-10"
              style={{ transform: "translateZ(-24px)" }}
            />
            <div
              className="absolute -bottom-3 -left-3 w-24 h-24 border-l-2 border-b-2 border-[#27AE60] -z-10"
              style={{ transform: "translateZ(-12px)" }}
            />

            {/* Main Solid Architectural Portrait Frame */}
            <div className="relative w-full h-full border border-[#454E56] bg-[#222837] overflow-hidden">
              <Image
                src={PROFILE.portraitPath}
                alt={PROFILE.fullName}
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 320px, 420px"
                className="object-cover object-[50%_22%] scale-[1.18]"
              />
              {/* Bottom Architectural Caption Strip */}
              <div className="absolute bottom-0 inset-x-0 bg-[#191D2B]/95 border-t border-[#454E56] px-4 py-3 flex items-center justify-between">
                <div>
                  <div className="font-display text-sm font-bold text-[#F8F8F8]">
                    {PROFILE.name}
                  </div>
                  <div className="font-mono-code text-[11px] text-[#6C7983]">
                    {PROFILE.location}
                  </div>
                </div>
                <span className="font-mono-code text-[11px] font-semibold text-[#27AE60] border border-[#27AE60] px-2 py-0.5">
                  3.98 CGPA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
