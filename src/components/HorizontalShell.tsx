"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import IntroLoader from "@/components/IntroLoader";
import { PROFILE } from "@/data/portfolio";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

export interface SectionMeta {
  id: string;
  num: string;
  label: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: "home", num: "01", label: "Home" },
  { id: "about", num: "02", label: "About" },
  { id: "projects", num: "03", label: "Work" },
  { id: "experience", num: "04", label: "Experience" },
  { id: "contact", num: "05", label: "Contact" },
];

export default function HorizontalShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Continuous physics state (0 .. SECTIONS.length - 1)
  const targetPosRef = useRef<number>(0);
  const currentPosRef = useRef<number>(0);
  const scrollProgressRef = useRef<number>(0);
  const anchorIndexRef = useRef<number>(0);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const edgeCooldownRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const activeIdxRef = useRef<number>(0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [progressPct, setProgressPct] = useState(20);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  const goToSection = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(SECTIONS.length - 1, idx));
    if (typeof window !== "undefined" && window.innerWidth >= 1024) {
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      targetPosRef.current = clamped;
      anchorIndexRef.current = clamped;
      const track = trackRef.current;
      if (track) {
        const panel = track.children[clamped] as HTMLElement | undefined;
        if (panel) panel.scrollTop = 0;
      }
      try {
        window.history.replaceState(null, "", `#${SECTIONS[clamped].id}`);
      } catch {
        // ignore
      }
    } else {
      setCurrentIndex(clamped);
      const el = document.getElementById(SECTIONS[clamped].id);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // 60/120fps continuous damped animation loop on desktop
  useEffect(() => {
    let rafId = 0;
    const maxIndex = SECTIONS.length - 1;

    const tick = () => {
      if (window.innerWidth >= 1024 && trackRef.current) {
        const target = targetPosRef.current;
        const curr = currentPosRef.current;
        const diff = target - curr;
        const next = Math.abs(diff) < 0.0003 ? target : curr + diff * 0.075;
        currentPosRef.current = next;

        // Sync 3D WebGL scene progress (0..1)
        const norm = next / maxIndex;
        scrollProgressRef.current = norm;

        // Smooth GPU translation of track & parallax rail
        trackRef.current.style.transform = `translate3d(-${next * 100}vw, 0, 0)`;
        if (railRef.current) {
          railRef.current.style.transform = `translate3d(-${next * 65}vw, 0, 0)`;
        }

        // Continuous 3D perspective & scale on each panel
        const panels = Array.from(trackRef.current.children) as HTMLElement[];
        panels.forEach((panel, i) => {
          const dist = i - next;
          const absDist = Math.min(1, Math.abs(dist));
          const scale = 1 - absDist * 0.07;
          const opacity = 1 - absDist * 0.72;
          const rotateY = dist * -4.2;
          const translateY = absDist * 14;
          panel.style.transform = `perspective(1800px) rotateY(${rotateY}deg) translateY(${translateY}px) scale(${scale})`;
          panel.style.opacity = `${opacity}`;
        });

        // Update React HUD state only when rounded index or % changes
        const nearest = Math.round(next);
        if (nearest !== activeIdxRef.current) {
          activeIdxRef.current = nearest;
          setCurrentIndex(nearest);
          try {
            window.history.replaceState(null, "", `#${SECTIONS[nearest].id}`);
          } catch {
            // ignore
          }
        }
        if (progressBarRef.current) {
          progressBarRef.current.textContent = `${Math.round(
            ((next + 1) / SECTIONS.length) * 100
          )}%`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Continuous wheel & keyboard navigation on desktop
  useEffect(() => {
    const maxIndex = SECTIONS.length - 1;

    const scheduleSnap = () => {
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      settleTimerRef.current = setTimeout(() => {
        const nearest = Math.max(0, Math.min(maxIndex, Math.round(targetPosRef.current)));
        targetPosRef.current = nearest;
        anchorIndexRef.current = nearest;
      }, 280);
    };

    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return;
      if (document.body.dataset.modalOpen === "true") return;

      const track = trackRef.current;
      if (track) {
        const activePanel = track.children[activeIdxRef.current] as
          | HTMLElement
          | undefined;
        if (activePanel) {
          const target = e.target as HTMLElement | null;
          const insideInner = target?.closest(".custom-scroll") as HTMLElement | null;
          const innerScroll =
            insideInner ||
            (activePanel.querySelector(".custom-scroll") as HTMLElement | null);
          if (innerScroll && innerScroll.scrollHeight > innerScroll.clientHeight + 4) {
            const innerDown =
              innerScroll.scrollTop + innerScroll.clientHeight <
              innerScroll.scrollHeight - 4;
            const innerUp = innerScroll.scrollTop > 4;
            if (e.deltaY > 0 && innerDown) {
              if (!insideInner) innerScroll.scrollTop += e.deltaY;
              edgeCooldownRef.current = Date.now() + 650;
              return;
            }
            if (e.deltaY < 0 && innerUp) {
              if (!insideInner) innerScroll.scrollTop += e.deltaY;
              edgeCooldownRef.current = Date.now() + 650;
              return;
            }
            if (Date.now() < edgeCooldownRef.current) return;
          }

          const canScrollDown =
            activePanel.scrollTop + activePanel.clientHeight <
            activePanel.scrollHeight - 4;
          const canScrollUp = activePanel.scrollTop > 4;
          if (e.deltaY > 0 && canScrollDown) {
            edgeCooldownRef.current = Date.now() + 650;
            return;
          }
          if (e.deltaY < 0 && canScrollUp) {
            edgeCooldownRef.current = Date.now() + 650;
            return;
          }
          if (Date.now() < edgeCooldownRef.current) return;
        }
      }

      const rawDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const pixelDelta = e.deltaMode === 1 ? rawDelta * 24 : rawDelta;
      // Weighted scroll speed, hard-clamped to at most 1 section from the current anchor
      const step = Math.max(-0.28, Math.min(0.28, pixelDelta * 0.00055));
      const minAllowed = Math.max(0, anchorIndexRef.current - 1);
      const maxAllowed = Math.min(maxIndex, anchorIndexRef.current + 1);
      targetPosRef.current = Math.max(
        minAllowed,
        Math.min(maxAllowed, targetPosRef.current + step)
      );
      scheduleSnap();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (document.body.dataset.modalOpen === "true") return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") goToSection(activeIdxRef.current + 1);
      else if (e.key === "ArrowLeft") goToSection(activeIdxRef.current - 1);
      else if (e.key === "Home") {
        e.preventDefault();
        goToSection(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToSection(maxIndex);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [goToSection]);

  // Mobile vertical scroll spy
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth >= 1024) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      targetPosRef.current = p * (SECTIONS.length - 1);
      currentPosRef.current = p * (SECTIONS.length - 1);
      scrollProgressRef.current = p;
      const idx = Math.min(
        SECTIONS.length - 1,
        Math.round(p * (SECTIONS.length - 1))
      );
      setCurrentIndex(idx);
      setProgressPct(Math.round(((idx + 1) / SECTIONS.length) * 100));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={viewportRef}
      className="exhibition-viewport relative min-h-screen w-full bg-[#191D2B]"
    >
      {!introDone && <IntroLoader onComplete={handleIntroComplete} />}
      <Scene3D scrollProgressRef={scrollProgressRef} />

      {/* Subtle Parallax Architectural Grid */}
      <div ref={railRef} className="spatial-rail hidden lg:block">
        <div
          className="h-full w-full opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #454E56 1px, transparent 1px), linear-gradient(to bottom, #454E56 1px, transparent 1px)",
            backgroundSize: "96px 96px",
          }}
        />
      </div>

      {/* Minimal Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-40 h-16 bg-[#191D2B]/95 border-b border-[#454E56] px-5 lg:px-10 flex items-center justify-between">
        <button
          onClick={() => goToSection(0)}
          className="flex items-center gap-3 text-left cursor-pointer group"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center border border-[#454E56] bg-[#222837] font-display text-xs font-bold tracking-wider text-[#F8F8F8] group-hover:border-[#27AE60] transition-colors">
            NM
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-[#F8F8F8]">
            {PROFILE.name}
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {SECTIONS.map((sec, idx) => {
            const active = currentIndex === idx;
            return (
              <button
                key={sec.id}
                onClick={() => goToSection(idx)}
                className="relative py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer"
                style={{ color: active ? "#F8F8F8" : "#B2BECD" }}
              >
                <span className="font-mono-code text-[11px] text-[#6C7983] mr-1.5">
                  {sec.num}
                </span>
                {sec.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#27AE60]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 border border-[#454E56] bg-[#222837] px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#27AE60]" />
            <span className="font-mono-code text-[11px] text-[#B2BECD]">
              {PROFILE.availability}
            </span>
          </div>

          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="p-2 border border-[#454E56] bg-[#222837] text-[#B2BECD] hover:text-[#F8F8F8] hover:border-[#27AE60] transition-colors"
          >
            <GithubIcon size={16} />
          </a>
        </div>
      </header>

      {/* Main Continuous Horizontal / Vertical Track */}
      <div
        ref={trackRef}
        onTouchStart={(e) => {
          touchStartRef.current = {
            x: e.changedTouches[0].clientX,
            y: e.changedTouches[0].clientY,
          };
        }}
        onTouchEnd={(e) => {
          if (window.innerWidth < 1024) return;
          if (document.body.dataset.modalOpen === "true") return;
          const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
          const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) goToSection(activeIdxRef.current + 1);
            else goToSection(activeIdxRef.current - 1);
          }
        }}
        className="exhibition-track flex flex-col lg:flex-row"
      >
        {children}
      </div>

      {/* Bottom Spatial Progress & Controls */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 h-12 bg-[#191D2B]/95 border-t border-[#454E56] px-5 lg:px-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono-code text-xs text-[#27AE60] font-semibold">
            {SECTIONS[currentIndex]?.num} / 0{SECTIONS.length}
          </span>
          <span className="text-xs text-[#6C7983] hidden sm:inline">
            {SECTIONS[currentIndex]?.label.toUpperCase()}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-2">
          {SECTIONS.map((sec, idx) => (
            <button
              key={sec.id}
              onClick={() => goToSection(idx)}
              aria-label={`Go to ${sec.label}`}
              className="h-1.5 transition-all cursor-pointer"
              style={{
                width: currentIndex === idx ? "32px" : "16px",
                backgroundColor: currentIndex === idx ? "#27AE60" : "#454E56",
              }}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => goToSection(currentIndex - 1)}
            disabled={currentIndex === 0}
            aria-label="Previous section"
            className="p-1.5 border border-[#454E56] bg-[#222837] text-[#B2BECD] hover:text-[#F8F8F8] hover:border-[#27AE60] disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            onClick={() => goToSection(currentIndex + 1)}
            disabled={currentIndex === SECTIONS.length - 1}
            aria-label="Next section"
            className="p-1.5 border border-[#454E56] bg-[#222837] text-[#B2BECD] hover:text-[#F8F8F8] hover:border-[#27AE60] disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronRight size={15} />
          </button>
          <span
            ref={progressBarRef}
            className="font-mono-code text-[11px] text-[#6C7983] ml-2 tabular-nums"
          >
            {progressPct}%
          </span>
        </div>
      </footer>
    </div>
  );
}
