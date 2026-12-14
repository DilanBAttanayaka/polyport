"use client";

import React, { useState, useEffect } from "react";
import Script from "next/script";
import { SOCIAL_LINKS, STORE_LINKS } from "@/data/links";
import { ExternalLinkIcon } from "@/components/ExternalLinkIcon";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    (window as unknown as { onTurnstileCallback?: (token: string) => void }).onTurnstileCallback =
      (token: string) => {
        setTurnstileToken(token);
      };
    return () => {
      delete (window as unknown as { onTurnstileCallback?: (token: string) => void })
        .onTurnstileCallback;
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("polyportofficial@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!turnstileToken) {
      setErrorMessage("Please complete the security check.");
      setSubmitStatus("error");
      return;
    }
    setSubmitStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, turnstileToken }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTurnstileToken("");
      const win = window as unknown as { turnstile?: { reset: () => void } };
      if (win.turnstile) {
        win.turnstile.reset();
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to send message.";
      setErrorMessage(message);
      setSubmitStatus("error");
    }
  };

  return (
    <section id="contact" className="py-14 border-t border-[#e6dfd5]">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="afterInteractive"
      />
      <div className="bg-[#f3ede3] border border-[#e6dfd5] rounded-3xl p-6 sm:p-10 shadow-cozy grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white text-[#d96b52] border border-[#e6dfd5] shadow-cozy-sm">
              Commissions &amp; Licensing
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#262220]">
              Build your next game world with Polyport.
            </h2>
            <p className="text-sm text-[#6e655f] font-medium leading-relaxed">
              Whether you need custom low-poly character packs, modular
              environments, blendshape rigs, or studio licensing, tell us about
              your project and target platform.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-2 w-full">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#7b716a]">
                Direct Studio Email
              </label>
              <div className="flex items-center gap-2 p-1.5 bg-white border border-[#e6dfd5] rounded-2xl shadow-cozy-sm">
                <input
                  type="text"
                  readOnly
                  value="polyportofficial@gmail.com"
                  className="min-w-0 flex-1 bg-transparent px-2.5 sm:px-3 text-xs sm:text-sm text-[#262220] focus:outline-none font-mono font-semibold"
                />
                <button
                  type="button"
                  onClick={copyEmail}
                  className="px-3.5 py-2 rounded-xl bg-[#d96b52] hover:bg-[#c85c44] text-white text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copied ? <span>Copied!</span> : <span>Copy</span>}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#7b716a] block">
                Follow Polyport
              </label>
              <div className="flex gap-2 flex-wrap">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white hover:bg-[#faf7f2] border border-[#e6dfd5] text-[#262220] shadow-cozy-sm hover:-translate-y-0.5 transition-all flex items-center gap-1.5"
                  >
                    <ExternalLinkIcon id={item.id} className="w-3.5 h-3.5 text-[#d96b52]" />
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#7b716a] block">
                Our Stores
              </label>
              <div className="flex gap-2 flex-wrap">
                {STORE_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white hover:bg-[#faf7f2] border border-[#e6dfd5] text-[#262220] shadow-cozy-sm hover:-translate-y-0.5 transition-all"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleFormSubmit}
          className="lg:col-span-7 bg-white border border-[#e6dfd5] rounded-2xl p-6 shadow-cozy-sm space-y-4"
        >
          <h3 className="font-bold text-[#262220] text-lg">
            Send a project inquiry
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#7b716a]">
                Your Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-[#faf7f2] border border-[#e6dfd5] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#262220] focus:outline-none focus:ring-2 focus:ring-[#d96b52]/25 focus:border-[#d96b52]"
                placeholder="Alex Rivera"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#7b716a]">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full bg-[#faf7f2] border border-[#e6dfd5] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#262220] focus:outline-none focus:ring-2 focus:ring-[#d96b52]/25 focus:border-[#d96b52]"
                placeholder="alex@studio.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#7b716a]">
              Project Details / Requirements
            </label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full bg-[#faf7f2] border border-[#e6dfd5] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#262220] focus:outline-none focus:ring-2 focus:ring-[#d96b52]/25 focus:border-[#d96b52] resize-none"
              placeholder="Tell us about your game style, target engine (Unity/Unreal), polygon budget, and timeline..."
            />
          </div>

          <div className="flex flex-col gap-1.5 py-1">
            <div
              className="cf-turnstile"
              data-sitekey={
                process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
                "1x00000000000000000000AA"
              }
              data-callback="onTurnstileCallback"
            />
          </div>

          {submitStatus === "success" && (
            <div className="p-3 bg-[#5f9670]/10 border border-[#5f9670]/40 text-[#3e6b4d] rounded-xl text-xs font-semibold">
              Inquiry sent successfully! We will get back to you shortly.
            </div>
          )}

          {submitStatus === "error" && (
            <div className="p-3 bg-[#d96b52]/10 border border-[#d96b52]/40 text-[#b44b34] rounded-xl text-xs font-semibold">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={submitStatus === "sending" || !turnstileToken}
            className="w-full py-2.5 rounded-xl bg-[#d96b52] hover:bg-[#c85c44] text-white text-xs font-bold shadow-cozy-sm hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-2"
          >
            {submitStatus === "sending" ? "Sending..." : "Submit Inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}
