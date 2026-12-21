"use client";

import { useRef, useState } from "react";
import {
  MapPin,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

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
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
        {/* Left: Headline & Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#27AE60] mb-2">
              05 — Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#F8F8F8]">
              Have an interesting problem to solve?
            </h2>
            <p className="text-sm sm:text-base text-[#B2BECD] mt-3 leading-relaxed">
              Whether you&apos;re building a product, exploring AI, or looking for
              an engineer to join your team, let&apos;s talk.
            </p>
          </div>

          <div className="border border-[#454E56] bg-[#222837] divide-y divide-[#454E56] text-sm">
            <div className="p-4 flex items-center gap-3">
              <MapPin size={16} className="text-[#27AE60] flex-shrink-0" />
              <span className="text-[#F8F8F8]">{PROFILE.location}</span>
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              className="p-4 flex items-center justify-between gap-3 text-[#B2BECD] hover:text-[#F8F8F8] transition-colors"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Mail size={16} className="text-[#27AE60] flex-shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </span>
              <ExternalLink size={13} className="text-[#6C7983] flex-shrink-0" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-4 flex items-center justify-between gap-3 text-[#B2BECD] hover:text-[#F8F8F8] transition-colors"
            >
              <span className="flex items-center gap-3">
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </span>
              <ExternalLink size={13} className="text-[#6C7983]" />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-4 flex items-center justify-between gap-3 text-[#B2BECD] hover:text-[#F8F8F8] transition-colors"
            >
              <span className="flex items-center gap-3">
                <GithubIcon size={16} />
                <span>GitHub</span>
              </span>
              <ExternalLink size={13} className="text-[#6C7983]" />
            </a>
            <a
              href={PROFILE.socials.telegram}
              target="_blank"
              rel="noreferrer"
              className="p-4 flex items-center justify-between gap-3 text-[#B2BECD] hover:text-[#F8F8F8] transition-colors"
            >
              <span className="flex items-center gap-3">
                <Send size={15} className="text-[#27AE60]" />
                <span>Telegram</span>
              </span>
              <ExternalLink size={13} className="text-[#6C7983]" />
            </a>
          </div>
        </div>

        {/* Right: Nodemailer SMTP Contact Form */}
        <div className="lg:col-span-7 border border-[#454E56] bg-[#222837] p-6 sm:p-8">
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
                rows={5}
                required
                placeholder="Tell me about the problem, product, or opportunity..."
                className="w-full bg-[#191D2B] border border-[#454E56] px-4 py-3 text-sm text-[#F8F8F8] placeholder:text-[#6C7983] outline-none focus:border-[#27AE60] transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2.5 bg-[#27AE60] text-[#000000] font-semibold px-6 py-3 text-sm hover:bg-[#41C271] disabled:opacity-60 transition-colors cursor-pointer"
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
