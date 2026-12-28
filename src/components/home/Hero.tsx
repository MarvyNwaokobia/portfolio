"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowDown, CalendarDays } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import { BOOKING_URL } from "@/data/links";
import portrait from "../../../public/work/marvy.jpg";
import { Sparkle } from "./Stickers";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
};

const line: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Content drifts slower than the page and fades; the colour wash drifts the other way
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0]);
  const washY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);

  return (
    <section ref={ref} id="home" className="relative overflow-hidden px-6 pb-14 pt-32 text-center sm:pt-40">
      {/* Soft yellow-to-green colour wash that fades into the page */}
      <motion.div aria-hidden style={{ y: washY }} className="hero-fade pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute -left-[10%] -top-[25%] h-[34rem] w-[65%] rounded-full bg-wash-a opacity-90 blur-[110px]" />
        <div className="animate-aurora-slow absolute -right-[10%] -top-[15%] h-[38rem] w-[65%] rounded-full bg-wash-b opacity-90 blur-[120px]" />
      </motion.div>

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mb-7 h-28 w-28 -rotate-6 overflow-hidden rounded-full border-4 border-white shadow-[0_14px_34px_-12px_rgba(29,15,20,0.55)] sm:mb-9 sm:h-36 sm:w-36"
        >
          <Image
            src={portrait}
            alt="Illustrated portrait of Marvy"
            fill
            sizes="160px"
            placeholder="blur"
            loading="eager"
            className="object-cover object-[50%_18%]"
          />
        </motion.div>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="visible"
          className="font-display font-soft mx-auto text-balance text-[clamp(3rem,7.6vw,6.9rem)] font-medium leading-[0.94] tracking-[-0.04em] text-headline"
        >
          <motion.span variants={line} className="block">
            Hi. I&apos;m Marvy.
          </motion.span>
          <motion.span variants={line} className="block">
            Founder &amp; <span className="italic text-accent">developer.</span>
          </motion.span>
        </motion.h1>

        <Sparkle className="absolute -top-6 right-[6%] hidden h-14 w-14 text-white sm:block md:right-[10%]" />
        <Sparkle className="absolute left-[6%] top-[4%] hidden h-12 w-12 text-white sm:block md:left-[14%]" />
        <Sparkle className="absolute right-[14%] top-[78%] hidden h-5 w-5 text-accent md:block" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mx-auto mt-9 max-w-2xl text-balance text-lg leading-relaxed text-foreground/75 sm:text-xl">
            Founder of Valor. I build full-stack apps and on-chain protocols, from React frontends and
            Node.js backends to smart contracts and ZK proofs.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-accent-foreground shadow-[0_12px_30px_-12px_var(--accent)] transition-opacity hover:opacity-90"
            >
              <CalendarDays aria-hidden className="h-4 w-4" /> Book a meeting
            </MagneticButton>
            <MagneticButton
              href="#work"
              className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-foreground/70 px-7 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent-text"
            >
              See my work <ArrowDown aria-hidden className="h-4 w-4" />
            </MagneticButton>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
