"use client";

import { useState } from "react";
import { ArrowUpRight, CalendarDays, Check, Copy, Mail } from "lucide-react";
import Reveal from "@/components/Reveal";
import { GithubIcon, XIcon } from "@/components/BrandIcons";
import { BOOKING_URL, EMAIL, GITHUB_URL, X_URL } from "@/data/links";
import { Burst } from "./Stickers";

const card = "relative flex flex-col rounded-3xl p-6 sm:p-7";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the mailto link still works
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 px-3 pb-3 pt-10 sm:px-6 sm:pb-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-panel px-6 py-16 text-panel-foreground sm:rounded-[3rem] sm:px-14 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-accent/25 blur-[120px]" />

        <Burst className="absolute -right-5 -top-5 h-24 w-24 rotate-12 text-[#fbbf24] sm:right-6 sm:top-6">
          <span className="font-mono text-[11px] font-bold uppercase leading-tight tracking-wider text-[#1d0f14]">
            Let&apos;s
            <br />
            talk
          </span>
        </Burst>

        <Reveal className="text-center">
          <p className="relative text-xs font-semibold uppercase tracking-[0.3em] text-panel-foreground/70">Contact</p>
          <h2 className="font-display font-soft relative mx-auto mt-4 text-balance text-[clamp(1.9rem,4.2vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] md:whitespace-nowrap">
            Let&apos;s build something <span className="italic text-accent">together.</span>
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-lg leading-relaxed text-panel-foreground/80">
            Book a time, send an email, or find me on GitHub. Whichever is easiest.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-10 grid gap-4 sm:mt-14 md:grid-cols-3">
            {/* Book a meeting (primary) */}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer noopener"
              className={`${card} group bg-accent text-accent-foreground transition-transform duration-200 hover:-translate-y-1`}
            >
              <CalendarDays aria-hidden className="h-8 w-8" />
              <h3 className="font-display font-soft mt-6 text-3xl font-semibold tracking-[-0.04em]">Book a meeting</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-accent-foreground/90">
                Pick a time that suits you. A call or a catch-up, building things, collabs or just saying hi.
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
                Choose a time
                <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>

            {/* Email */}
            <div className={`${card} border border-panel-foreground/20 bg-panel-foreground/5`}>
              <Mail aria-hidden className="h-8 w-8 text-[#ff8cc3]" />
              <h3 className="font-display font-soft mt-6 text-3xl font-semibold tracking-[-0.04em]">Email</h3>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-2 flex-1 break-all text-sm leading-relaxed text-panel-foreground/85 underline decoration-panel-foreground/30 underline-offset-4 transition-colors hover:text-panel-foreground hover:decoration-[#ff8cc3]"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copy}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-panel-foreground px-5 py-2 text-sm font-semibold text-panel transition-transform hover:scale-105 active:scale-95"
              >
                {copied ? <Check aria-hidden className="h-4 w-4" /> : <Copy aria-hidden className="h-4 w-4" />}
                {copied ? "Copied" : "Copy email"}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email copied to clipboard" : ""}
              </span>
            </div>

            {/* GitHub */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer noopener"
              className={`${card} group border border-panel-foreground/20 bg-panel-foreground/5 transition-transform duration-200 hover:-translate-y-1`}
            >
              <GithubIcon aria-hidden className="h-8 w-8 text-[#ff8cc3]" />
              <h3 className="font-display font-soft mt-6 text-3xl font-semibold tracking-[-0.04em]">GitHub</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-panel-foreground/85">
                github.com/MarvyNwaokobia. The code behind everything above.
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
                See the repos
                <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </div>
        </Reveal>

        <div className="relative mt-14 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-panel-foreground/70 sm:mt-20">
          <p>{`© ${new Date().getFullYear()} Marvy Nwaokobia · built with Next.js & Framer Motion`}</p>
          <a
            href={X_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 transition-colors hover:text-panel-foreground"
          >
            <XIcon aria-hidden className="h-3.5 w-3.5" /> @marvysmind
          </a>
        </div>
      </div>
    </section>
  );
}
