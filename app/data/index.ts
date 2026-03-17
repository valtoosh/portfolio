export interface Project {
  id: string;
  title: string;
  fantasyName: string;
  role: string;
  description: string;
  tech: string[];
  link: string;
  github?: string;
  period: string;
  image: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  org: string;
  type: "award" | "research";
  year: string;
}

export const projects: Project[] = [
  {
    id: "krexa",
    title: "Krexa",
    fantasyName: "The Kingdom",
    role: "Founding Engineer",
    description:
      "Programmable credit infrastructure for the agent economy. Revenue-enforced lending on Solana — repayment by code, not courts. $2.4M TVL. 0% default rate.",
    tech: ["Solana", "Anchor", "USDC", "x402", "TypeScript"],
    link: "https://krexa.xyz",
    period: "2026 – Present",
    image: "",
  },
  {
    id: "zktoosh",
    title: "zktoosh",
    fantasyName: "The Dark Art",
    role: "Creator & Researcher",
    description:
      "Monero-style financial privacy brought to Ethereum. Stealth addresses, dual-key cryptography, PLONK proofs. 84% gas reduction over state-of-the-art. Research paper targeting Q1 2026.",
    tech: ["Circom", "Solidity", "PLONK", "zk-SNARKs", "React", "Node.js"],
    link: "https://github.com/valtoosh",
    period: "Sep 2025 – Present",
    image: "",
  },
  {
    id: "latchai",
    title: "LatchAI",
    fantasyName: "The Oracle",
    role: "Solo Builder",
    description:
      "AI-powered conversation intelligence. Trained on 29,852+ real conversations. RAG-powered suggestions, personality assessments, engagement scoring. Built 0 to 1.",
    tech: ["Electron.js", "Node.js", "Ollama", "Gemini API", "RAG", "TF-IDF"],
    link: "https://github.com/valtoosh",
    period: "2025",
    image: "",
  },
];

export const experiences: Experience[] = [
  {
    id: "krexa",
    title: "Founding Engineer",
    company: "Krexa",
    companyUrl: "https://krexa.xyz",
    location: "Dubai, UAE",
    period: "Jan 2026 – Present",
    description:
      "Building the credit layer for the agent economy. Architecting programmable lending infrastructure on Solana — smart contract-enforced repayment, automatic credit scoring, revenue-backed vaults.",
  },
  {
    id: "zktoosh-research",
    title: "Researcher",
    company: "Independent",
    location: "Dubai, UAE",
    period: "Sep 2025 – Present",
    description:
      "Novel PLONK circuit design achieving Monero-style privacy on Ethereum. 84% gas reduction vs state-of-the-art. Full-stack implementation on Ethereum Sepolia testnet.",
  },
  {
    id: "odex",
    title: "Product Management Intern",
    company: "Odex Solutions",
    location: "Mumbai, India",
    period: "Jun – Aug 2024",
    description:
      "Shipped OAuth 2.0 SSO across enterprise applications. Designed API automation reducing manual processing by 60%. CRM integration serving 100+ daily ticket interactions.",
  },
  {
    id: "bits",
    title: "B.Tech Computer Science Engineering",
    company: "BITS Pilani Dubai Campus",
    location: "Dubai, UAE",
    period: "2022 – May 2026",
    description: "Specialization in systems, blockchain, and applied cryptography.",
  },
];

export const achievements: Achievement[] = [
  {
    id: "maskex",
    title: "MaskEX UAE University Trading Competition",
    org: "MaskEX",
    type: "award",
    year: "2022",
  },
  {
    id: "bigshort",
    title: "The Big Short Competition",
    org: "BITS Pilani Dubai Campus",
    type: "award",
    year: "2023",
  },
  {
    id: "zkpaper",
    title: "zktoosh: Monero-Style Privacy on Ethereum with PLONK",
    org: "Research Paper — Target Publication Q1 2026",
    type: "research",
    year: "2025–2026",
  },
];

export const skills = {
  "Forged in Fire": [
    "Solidity",
    "Ethereum",
    "Solana / Anchor",
    "zk-SNARKs",
    "PLONK",
    "Circom",
    "Smart Contracts",
    "DeFi",
  ],
  "Tools of the Trade": [
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "JavaScript",
    "Python",
    "Electron.js",
    "REST APIs",
  ],
  "The Mind's Edge": [
    "RAG",
    "LLMs",
    "NLP",
    "TF-IDF",
    "Ollama",
    "Gemini API",
    "Product Strategy",
    "Go-to-Market",
  ],
};
