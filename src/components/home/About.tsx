"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Reveal from "@/components/Reveal";
import { Sparkle } from "./Stickers";

type Piece = { text: string; tone?: string };

const sentence: Piece[] = [
  { text: "As a founder and developer, I build secure systems end to end:" },
  { text: "smart contracts", tone: "butter" },
  { text: "," },
  { text: "cryptography", tone: "mint" },
  { text: "," },
  { text: "backends", tone: "lilac" },
  { text: "and the apps people actually use on top of them." },
];

// Plain text is split into words so each one can fade in on its own; highlighted phrases stay whole
const pieces: Piece[] = sentence.flatMap((p) =>
  p.tone || p.text === "," ? [p] : p.text.split(" ").map((text) => ({ text })),
);

function Word({
  piece,
  index,
  total,
  progress,
  reduce,
}: {
  piece: Piece;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = index / total;
  const end = Math.min(start + 1.6 / total, 1);
  const opacity = useTransform(progress, [start, end], [reduce ? 1 : 0.16, 1]);
  const isPunct = piece.text === ",";

  return (
    <>
      {index === 0 || isPunct ? null : " "}
      <motion.span
        style={{ opacity, ...(piece.tone ? ({ "--marker": `var(--${piece.tone})` } as React.CSSProperties) : {}) }}
        className={piece.tone ? "marker" : undefined}
      >
        {piece.text}
      </motion.span>
    </>
  );
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion() ?? false;
  // Words light up one by one as the paragraph crosses the screen
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  return (
    <section id="about" className="relative scroll-mt-20 px-6 py-20 text-center sm:py-32">
      <Sparkle className="absolute left-[8%] top-14 hidden h-12 w-12 text-lilac md:block" />
      <Sparkle className="absolute bottom-16 right-[10%] hidden h-9 w-9 text-rose md:block" />
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">About</p>
        </Reveal>
        <p
          ref={ref}
          className="font-display font-soft mt-6 text-balance text-[clamp(1.9rem,4.4vw,3.7rem)] font-semibold leading-[1.12] tracking-[-0.04em] text-headline"
        >
          {pieces.map((piece, i) => (
            <Word key={i} piece={piece} index={i} total={pieces.length} progress={scrollYProgress} reduce={reduce} />
          ))}
        </p>
      </div>
    </section>
  );
}
