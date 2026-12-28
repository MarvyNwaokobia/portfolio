import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";

const tones = ["bg-sky", "bg-rose", "bg-mint", "bg-butter", "bg-lilac", "bg-peach"];

export default function More() {
  return (
    <section id="more" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="font-display font-soft text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-headline">
            More <span className="italic text-accent">builds.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance text-lg leading-relaxed text-foreground/70">
            Cryptography, payments and systems I&apos;ve built along the way.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.name} delay={Math.min(i % 3, 2) * 0.06} className="h-full">
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer noopener"
                className={`group flex h-full min-h-[17rem] flex-col rounded-[2rem] p-6 transition-transform duration-300 hover:-translate-y-1.5 sm:p-7 ${tones[i % tones.length]}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-foreground/70">
                    {project.category}
                  </p>
                  <ArrowUpRight
                    aria-hidden
                    className="h-6 w-6 shrink-0 text-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <h3 className="font-display font-soft mt-5 break-words text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-[1] tracking-[-0.03em] text-foreground">
                  {project.name}
                </h3>
                <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-relaxed text-foreground/75">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-card/70 px-2.5 py-0.5 font-mono text-[11px] text-foreground/80">
                      {tag}
                    </li>
                  ))}
                </ul>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
