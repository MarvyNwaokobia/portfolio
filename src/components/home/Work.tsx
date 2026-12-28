"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import BrowserFrame from "@/components/BrowserFrame";
import Reveal from "@/components/Reveal";
import { featured, type FeaturedProject } from "@/data/projects";

// One pastel per product, in the order they stack
const tones = ["bg-lilac", "bg-butter", "bg-peach", "bg-mint"];

function Card({ project, index, covered }: { project: FeaturedProject; index: number; covered: boolean }) {
  const flipped = index % 2 === 1;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // While the next card slides over this one, it shrinks back and dims
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const active = covered && !reduce;
  const scale = useTransform(scrollYProgress, [0, 1], [1, active ? 0.92 : 1]);
  const dim = useTransform(scrollYProgress, [0, 1], ["brightness(1)", active ? "brightness(0.86)" : "brightness(1)"]);

  return (
    <article
      ref={ref}
      className="mb-8 lg:sticky lg:mb-10"
      style={{ top: `calc(5.5rem + ${index * 1.1}rem)` }}
      aria-label={project.name}
    >
      <motion.div
        style={{ scale, filter: dim, transformOrigin: "50% 0%" }}
        className={`relative overflow-hidden rounded-[2rem] p-6 shadow-[0_28px_60px_-34px_rgba(29,15,20,0.5)] sm:rounded-[2.75rem] sm:p-10 ${tones[index % tones.length]}`}
      >
        <div
          className={`relative grid gap-8 lg:items-center lg:gap-12 ${
            flipped ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]"
          }`}
        >
          {/* Screenshot runs off the bottom (and outer) edge of the card */}
          <motion.a
            href={project.live}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open ${project.name}`}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className={`order-2 -mb-6 block self-end sm:-mb-10 lg:order-none ${
              flipped ? "lg:order-1 lg:-ml-10" : "lg:order-2 lg:-mr-10"
            }`}
          >
            <BrowserFrame
              image={project.image}
              alt={project.alt}
              url={project.live}
              sizes="(min-width: 1024px) 660px, 100vw"
              eager={index === 0}
              className={`rounded-b-none border-b-0 ${
                flipped ? "lg:rounded-l-none lg:border-l-0" : "lg:rounded-r-none lg:border-r-0"
              }`}
            />
          </motion.a>

          <div className={`order-1 ${flipped ? "lg:order-2" : "lg:order-1"}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/70">{project.kind}</p>
            <h3 className="font-display font-soft mt-3 text-[clamp(2.75rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-foreground">
              {project.name}
            </h3>
            <p className="mt-3 text-xl font-medium leading-snug tracking-[-0.01em] text-foreground sm:text-2xl">
              {project.headline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/75">{project.description}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-card/70 px-3 py-1 font-mono text-xs text-foreground/80"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 items-center gap-1.5 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Visit site <ArrowUpRight aria-hidden className="h-4 w-4" />
              </a>
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 items-center rounded-full border-2 border-foreground/60 px-6 text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                View code
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="scroll-mt-20 px-4 pb-10 pt-6 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-8 text-center sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Selected work</p>
          <h2 className="font-display font-soft mt-2 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-[-0.04em] text-headline">
            Live products, <span className="italic text-accent">not mockups.</span>
          </h2>
        </Reveal>

        <div>
          {featured.map((project, i) => (
            <Card key={project.name} project={project} index={i} covered={i < featured.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
