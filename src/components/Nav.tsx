"use client";

import { useEffect, useState } from "react";
import { BOOKING_URL } from "@/data/links";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Skills", id: "stack" },
  { label: "Contact", id: "contact" },
];

// Sections that should light up another link
const alias: Record<string, string> = { more: "work" };

const sectionIds = ["home", "work", "more", "about", "stack", "contact"];

export default function Nav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(alias[entry.target.id] ?? entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3">
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/40 bg-card/55 p-1.5 shadow-[0_10px_30px_-14px_rgba(29,15,20,0.35)] backdrop-blur-xl dark:border-white/10"
      >
        <a
          href="#home"
          className="hidden px-3 font-mono text-sm font-medium tracking-tight text-foreground transition-colors hover:text-accent sm:block"
        >
          marvys<span className="text-accent">mind</span>
        </a>

        <ul className="flex items-center">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={`block rounded-full px-3 py-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-sm ${
                  active === link.id
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="ml-1 hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:opacity-85 md:block"
        >
          Book a call
        </a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
