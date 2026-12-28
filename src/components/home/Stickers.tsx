import type { ReactNode } from "react";

// 24-point starburst, rounded by a matching stroke
const burstPoints = Array.from({ length: 24 }, (_, i) => {
  const angle = (i * Math.PI) / 12;
  const r = i % 2 ? 38 : 46;
  return `${50 + r * Math.cos(angle)},${50 + r * Math.sin(angle)}`;
}).join(" ");

export function Burst({ className = "", children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg aria-hidden viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full">
        <polygon points={burstPoints} fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <span className="relative text-center">{children}</span>
    </div>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" />
    </svg>
  );
}

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 104 14" preserveAspectRatio="none" className={className} fill="none">
      <path
        d="M2 7Q12 -1 22 7T42 7T62 7T82 7T102 7"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
