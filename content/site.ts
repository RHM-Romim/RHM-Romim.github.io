import { siteSchema } from "./schema";

// SEO, metadata, and optional interactive theme effects.
export const site = siteSchema.parse({
  title: "Romim — Md. Robiul Hasan Murshed Romim | AI/ML Engineer & Researcher",
  description:
    "Romim (Md. Robiul Hasan Murshed Romim) — AI/ML Engineer & Researcher in Rajshahi, Bangladesh. Technical Product Specialist at Linkfy, Python/XGBoost network IDS builder & Taylor & Francis Hybrid Quantum–HPC researcher.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rhm-romim.github.io",
  themeColor: "#fbfaf6",
  ambientEffects: true,
  soundEffects: true,
  easterEggMessage: "thanks for stopping by!",
});
