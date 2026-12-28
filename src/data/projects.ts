import type { StaticImageData } from "next/image";
import covenShot from "../../public/work/coven.jpg";
import valorShot from "../../public/work/valor.jpg";
import bityieldShot from "../../public/work/bityield.jpg";
import foxgladeShot from "../../public/work/foxglade.jpg";

export type Project = {
  name: string;
  description: string;
  tags: string[];
  href: string;
  category: "Privacy & Cryptography" | "Payments & Financial Infra" | "Apps & Systems";
};

export const projects: Project[] = [
  {
    name: "Shielded Protocol",
    description:
      "A ZK privacy protocol on Stellar/Soroban that I lead. Circom circuits (Groth16 withdraw proof, Poseidon hash, nullifier derivation), Rust/Soroban contracts (commitment pool, Groth16 verifier, compliance registry), a TypeScript SDK, and a Next.js frontend.",
    tags: ["Rust", "Soroban", "Circom", "Groth16", "TypeScript"],
    href: "https://github.com/Shielded-Protocol",
    category: "Privacy & Cryptography",
  },
  {
    name: "Covert",
    description:
      "Confidential payroll on Ethereum using Zama's FHEVM. Salaries, bonuses, and peer recognition are processed fully encrypted on-chain, with per-employee decryption via EIP-712 signatures.",
    tags: ["Solidity", "FHEVM", "TypeScript"],
    href: "https://github.com/MarvyNwaokobia/Covert",
    category: "Privacy & Cryptography",
  },
  {
    name: "ficho",
    description: "Sealed-bid cross-border FX matching powered by fully homomorphic encryption.",
    tags: ["Solidity", "FHE", "TypeScript"],
    href: "https://github.com/MarvyNwaokobia/ficho",
    category: "Privacy & Cryptography",
  },
  {
    name: "StarkBet",
    description:
      "A privacy-preserving prediction market on Starknet. Bitcoin deposits via the Lightning Network are atomically swapped to STRK and shielded in a Pedersen commitment vault, keeping bets and positions unlinked on-chain.",
    tags: ["Cairo", "Starknet", "TypeScript"],
    href: "https://github.com/MarvyNwaokobia/Prediction-Market",
    category: "Privacy & Cryptography",
  },
  {
    name: "OpenBridge",
    description:
      "A Rafiki-based Open Payments account provider issuing real wallet addresses to Nigerian, UK, and US accounts.",
    tags: ["TypeScript", "Open Payments", "Noir"],
    href: "https://github.com/MarvyNwaokobia/OpenBridge",
    category: "Payments & Financial Infra",
  },
  {
    name: "Lepta",
    description: "Pay-per-second livestream payments, provably delivered and settled in USDC on Arc.",
    tags: ["TypeScript", "USDC"],
    href: "https://github.com/MarvyNwaokobia/Lepta",
    category: "Payments & Financial Infra",
  },
  {
    name: "Proov",
    description:
      "A habit-tracking and accountability dApp on Celo. Habits, focus timers, AI-verified activity logs, and friend accountability circles, with every action recorded on-chain.",
    tags: ["Solidity", "Celo", "Next.js"],
    href: "https://github.com/MarvyNwaokobia/Proov",
    category: "Apps & Systems",
  },
  {
    name: "toy_evm",
    description: "A modular Ethereum Virtual Machine implementation in Rust.",
    tags: ["Rust", "EVM"],
    href: "https://github.com/MarvyNwaokobia/toy_evm",
    category: "Apps & Systems",
  },
  {
    name: "banking-system",
    description:
      "A command-line banking system in Rust with SQLite-backed persistence for accounts and transactions.",
    tags: ["Rust", "SQLite"],
    href: "https://github.com/MarvyNwaokobia/banking-system",
    category: "Apps & Systems",
  },
];

export type FeaturedProject = {
  name: string;
  kind: string;
  headline: string;
  description: string;
  tags: string[];
  live: string;
  repo: string;
  image: StaticImageData;
  alt: string;
  tint: string;
};

export const featured: FeaturedProject[] = [
  {
    name: "Coven",
    kind: "Social payments",
    headline: "Send money to a name, not an address.",
    description:
      "USDC payments on Arc: pay an @username, split bills, save toward a shared goal, and cash out to a bank account in Nigeria, Ghana, Kenya or South Africa.",
    tags: ["TypeScript", "Arc", "USDC", "Circle Wallets"],
    live: "https://covenpay.com",
    repo: "https://github.com/MarvyNwaokobia/Coven",
    image: covenShot,
    alt: "Coven landing page showing a USDC balance and recent payments",
    tint: "#6366f1",
  },
  {
    name: "Valor",
    kind: "Founder · Web3 game",
    headline: "One verified human, one operator.",
    description:
      "A first-person tactical shooter on GoodDollar and Celo, with a solo campaign, an endless Kill-House and a ranked seasonal Gauntlet. Rust API, Solidity contracts, no gas fees for players.",
    tags: ["Next.js", "Three.js", "Rust", "Solidity", "Celo"],
    live: "https://playvalor.app",
    repo: "https://github.com/MarvyNwaokobia/Valor",
    image: valorShot,
    alt: "Valor title screen with three armed operators",
    tint: "#f59e0b",
  },
  {
    name: "bityield",
    kind: "Bitcoin DeFi",
    headline: "Hold Bitcoin, earn Bitcoin.",
    description:
      "A yield dashboard that routes sBTC into live protocols on Stacks, with sponsored fees so users only need one token. Running on Bitcoin mainnet as a controlled demo.",
    tags: ["Clarity", "Stacks", "sBTC", "Next.js"],
    live: "https://bityield.click",
    repo: "https://github.com/MarvyNwaokobia/bityield",
    image: bityieldShot,
    alt: "BitYield landing page with a sample sBTC portfolio",
    tint: "#fb923c",
  },
  {
    name: "FoxGlade",
    kind: "Browser survival game",
    headline: "Bank your treasure before the timer runs out.",
    description:
      "A walled-village survival game that runs in the browser: fight past blockers, sort real hints from planted decoys, trade in the market and raise a fox companion. Built on Avalanche.",
    tags: ["Three.js", "Next.js", "Solidity", "Avalanche"],
    live: "https://foxglade.app",
    repo: "https://github.com/MarvyNwaokobia/FoxGlade",
    image: foxgladeShot,
    alt: "FoxGlade in-game view of the walled village",
    tint: "#10b981",
  },
];

export const skills = {
  Languages: ["TypeScript", "JavaScript", "Python", "Rust", "Solidity", "Cairo"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Three.js / R3F", "HTML & CSS"],
  Backend: ["Node.js", "Express", "Rust (Actix-web)", "PostgreSQL", "REST APIs", "WebSockets"],
  "Web3 & Protocols": ["EVM / Solidity", "Foundry", "Soroban (Rust/Stellar)", "Cairo (Starknet)"],
  Cryptography: [
    "Zero-knowledge proofs (Circom, Groth16)",
    "Fully homomorphic encryption (FHE)",
    "Commitment schemes",
    "Merkle trees",
  ],
  Tooling: ["Git", "Docker", "Vercel", "Linux", "CI/CD"],
};

export const softSkills: { name: string; note: string }[] = [
  { name: "Founder mindset", note: "Owning a product from first idea to a live launch, as with Valor." },
  { name: "Leadership", note: "Leading the Shielded Protocol and setting direction across the stack." },
  { name: "Product thinking", note: "Turning a messy problem into something people actually use." },
  { name: "Clear communication", note: "Explaining ZK and FHE in plain language to non-experts." },
  { name: "Problem solving", note: "Breaking hard systems problems into small, testable steps." },
  { name: "Mentorship", note: "Helping others learn to build, one conversation at a time." },
  { name: "Fast learner", note: "Picking up Rust, Cairo, Circom and Solidity as the work demands." },
  { name: "Collaboration", note: "Shipping with teams and in open source." },
];
