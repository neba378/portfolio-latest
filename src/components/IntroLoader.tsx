"use client";

import { useEffect, useState } from "react";

export default function IntroLoader({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"enter" | "split" | "done">("enter");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      onComplete();
      return;
    }

    const t0 = requestAnimationFrame(() => setProgress(100));
    const splitTimer = setTimeout(() => setPhase("split"), 1150);
    const doneTimer = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 1750);

    return () => {
      cancelAnimationFrame(t0);
      clearTimeout(splitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-auto overflow-hidden flex items-center justify-center bg-[#000000]"
      style={{ perspective: "1400px" }}
    >
      {/* Left Architectural Panel */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 bg-[#191D2B] border-r border-[#454E56] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform:
            phase === "split"
              ? "translate3d(-102%, 0, 0) rotateY(8deg)"
              : "translate3d(0, 0, 0) rotateY(0deg)",
        }}
      />

      {/* Right Architectural Panel */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-[#191D2B] border-l border-[#454E56] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform:
            phase === "split"
              ? "translate3d(102%, 0, 0) rotateY(-8deg)"
              : "translate3d(0, 0, 0) rotateY(0deg)",
        }}
      />

      {/* Top & Bottom Subtle Framing Bars */}
      <div
        className="absolute top-0 inset-x-0 h-16 bg-[#222837] border-b border-[#454E56] transition-transform duration-600 ease-out"
        style={{
          transform: phase === "split" ? "translateY(-100%)" : "translateY(0)",
        }}
      />
      <div
        className="absolute bottom-0 inset-x-0 h-16 bg-[#222837] border-t border-[#454E56] transition-transform duration-600 ease-out"
        style={{
          transform: phase === "split" ? "translateY(100%)" : "translateY(0)",
        }}
      />

      {/* Central NM Identity + Thin Green Progress Line */}
      <div
        className="relative z-10 flex flex-col items-center gap-4 transition-all duration-500"
        style={{
          opacity: phase === "split" ? 0 : 1,
          transform: phase === "split" ? "scale(0.94)" : "scale(1)",
        }}
      >
        <div className="flex items-center gap-3 border border-[#454E56] bg-[#222837] px-5 py-3">
          <span className="font-display text-2xl font-bold tracking-tight text-[#F8F8F8]">
            NM
          </span>
          <span className="h-4 w-px bg-[#454E56]" />
          <span className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#B2BECD]">
            Nebiyu Musbah
          </span>
        </div>

        <div className="w-48 h-[2px] bg-[#222837] overflow-hidden">
          <div
            className="h-full bg-[#27AE60] transition-all duration-1000 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
