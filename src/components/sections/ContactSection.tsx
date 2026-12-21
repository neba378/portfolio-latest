"use client";

import { useRef, useState } from "react";
import {
  MapPin,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");
    setErrorMsg("");

    const formData = new FormData(formRef.current);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Failed to send message.");
      }
      setStatus("sent");
      formRef.current.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to send. Please email directly."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full lg:w-[100vw] min-h-screen lg:h-screen flex-shrink-0 flex items-center justify-center px-6 py-24 lg:py-20 lg:px-14"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Headline & Visual Contact Cards */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#27AE60] mb-2">
              05 — Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#F8F8F8]">
              Have an interesting{" "}
              <span className="text-[#27AE60]">problem to solve?</span>
            </h2>
            <p className="text-sm text-[#B2BECD] mt-2.5 leading-relaxed">
              Whether you&apos;re building a product, exploring AI, or looking for
              an engineer to join your team, let&apos;s talk.
            </p>
          </div>

          {/* Direct Contact Cards with Circular Icon Badges */}
          <div className="space-y-2.5">
            <div className="border border-[#454E56] bg-[#222837] p-3.5 flex items-center justify-between gap-3 hover:border-[#27AE60] transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#191D2B] border border-[#27AE60] text-[#27AE60] flex items-center justify-center flex-shrink-0">
                  <Mail size={15} />
                </div>
                <div className="min-w-0">
                  <div className="font-mono-code text-[10px] text-[#6C7983] uppercase">
                    Email
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-xs sm:text-sm font-medium text-[#F8F8F8] hover:text-[#27AE60] transition-colors truncate block"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email"
                className="px-2.5 py-1.5 border border-[#454E56] bg-[#191D2B] text-[11px] font-mono-code text-[#B2BECD] hover:text-[#F8F8F8] hover:border-[#27AE60] inline-flex items-center gap-1 cursor-pointer flex-shrink-0"
              >
                {copied ? <Check size={12} className="text-[#27AE60]" /> : <Copy size={12} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="border border-[#454E56] bg-[#222837] p-3.5 flex items-center gap-3 hover:border-[#27AE60] transition-colors">
              <div className="w-9 h-9 rounded-full bg-[#191D2B] border border-[#454E56] text-[#27AE60] flex items-center justify-center flex-shrink-0">
                <MapPin size={15} />
              </div>
              <div>
                <div className="font-mono-code text-[10px] text-[#6C7983] uppercase">
                  Location
                </div>
                <div className="text-xs sm:text-sm font-medium text-[#F8F8F8]">
                  {PROFILE.location} · Remote Globally
                </div>
              </div>
            </div>
          </div>

          {/* Social Channel Buttons */}
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "LinkedIn", href: PROFILE.socials.linkedin, icon: LinkedinIcon },
              { label: "GitHub", href: PROFILE.socials.github, icon: GithubIcon },
              { label: "Telegram", href: PROFILE.socials.telegram, icon: Send },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-[#454E56] bg-[#222837] p-3 flex items-center justify-between text-xs font-medium text-[#B2BECD] hover:text-[#F8F8F8] hover:border-[#27AE60] hover:-translate-y-0.5 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Icon size={14} />
                    <span>{s.label}</span>
                  </span>
                  <ExternalLink size={11} className="text-[#6C7983]" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Right: Nodemailer SMTP Form Card */}
        <div className="lg:col-span-7 border border-[#454E56] bg-[#222837] p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#27AE60]" />

          <div className="flex items-center justify-between border-b border-[#454E56] pb-4 mb-5">
            <div>
              <h3 className="font-display text-lg font-bold text-[#F8F8F8]">
                Send a Message
              </h3>
              <p className="text-xs text-[#6C7983] mt-0.5">
                Delivered directly to {PROFILE.email}
              </p>
            </div>
            <span className="font-mono-code text-[11px] text-[#27AE60] border border-[#27AE60] px-2.5 py-1">
              ONLINE
            </span>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono-code text-[11px] uppercase tracking-wider text-[#B2BECD] block">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full bg-[#191D2B] border border-[#454E56] px-4 py-3 text-sm text-[#F8F8F8] placeholder:text-[#6C7983] outline-none focus:border-[#27AE60] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono-code text-[11px] uppercase tracking-wider text-[#B2BECD] block">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@company.com"
                  className="w-full bg-[#191D2B] border border-[#454E56] px-4 py-3 text-sm text-[#F8F8F8] placeholder:text-[#6C7983] outline-none focus:border-[#27AE60] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono-code text-[11px] uppercase tracking-wider text-[#B2BECD] block">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Tell me about the problem, product, or opportunity..."
                className="w-full bg-[#191D2B] border border-[#454E56] px-4 py-3 text-sm text-[#F8F8F8] placeholder:text-[#6C7983] outline-none focus:border-[#27AE60] transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2.5 bg-[#27AE60] text-[#000000] font-semibold px-6 py-3 text-sm hover:bg-[#41C271] hover:-translate-y-0.5 disabled:opacity-60 transition-all cursor-pointer"
              >
                <span>{status === "sending" ? "Sending..." : "Send message"}</span>
                <Send size={15} />
              </button>

              {status === "sent" && (
                <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#27AE60]">
                  <CheckCircle2 size={15} />
                  Message delivered.
                </span>
              )}
              {status === "error" && (
                <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#FF897D]">
                  <AlertCircle size={15} />
                  {errorMsg || "Failed to send. Please email directly."}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
