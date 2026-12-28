import Reveal from "@/components/Reveal";
import { skills, softSkills } from "@/data/projects";

const tones = ["bg-butter", "bg-rose", "bg-mint", "bg-lilac", "bg-sky", "bg-peach"];
const dots = ["bg-butter", "bg-rose", "bg-mint", "bg-lilac", "bg-sky", "bg-peach", "bg-butter", "bg-mint"];

export default function Stack() {
  const rows = Object.entries(skills) as [string, string[]][];

  return (
    <section id="stack" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="font-display font-soft text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-headline">
            <span className="italic text-accent">Skills.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance text-lg leading-relaxed text-foreground/70">
            Technical craft, and the human side of building.
          </p>
        </Reveal>

        {/* Technical */}
        <Reveal className="mt-14 sm:mt-20">
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Technical</h3>
        </Reveal>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(([category, items], i) => (
            <Reveal as="li" key={category} delay={Math.min(i % 3, 2) * 0.06} className="h-full">
              <div className={`h-full rounded-[2rem] p-6 sm:p-7 ${tones[i % tones.length]}`}>
                <h4 className="font-display font-soft text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                  {category}
                </h4>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-card/75 px-3.5 py-1.5 text-sm font-medium text-foreground transition-transform duration-200 hover:-rotate-2 hover:scale-105"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Soft skills */}
        <Reveal className="mt-14 sm:mt-20">
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Soft skills</h3>
        </Reveal>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {softSkills.map((skill, i) => (
            <Reveal as="li" key={skill.name} delay={Math.min(i % 4, 3) * 0.05} className="h-full">
              <div className="h-full rounded-[1.75rem] border border-border bg-card p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6">
                <span aria-hidden className={`block h-3 w-3 rounded-full ${dots[i % dots.length]}`} />
                <h4 className="font-display font-soft mt-4 text-xl font-semibold tracking-[-0.035em] text-foreground sm:text-2xl">
                  {skill.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{skill.note}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
