import { experienceSchema } from "./schema";
import { z } from "zod";

// Newest first.
export const experience = z.array(experienceSchema).parse([
  {
    company: "Linkfy",
    role: "Technical Product Specialist",
    location: "Rajshahi, Bangladesh",
    start: "08/26",
    end: "Present",
    cvPeriod: "Aug 2026 – Present",
    track: "engineering",
    badge: { letter: "L", color: "sky", logo: "/logos/linkfy.png" },
    highlights: [
      "Evaluate Routers, ONUs, CCTV/IP cameras, and ISP networking solutions in depth to advise customers on technical fit, directly driving both online and offline sales.",
      "Produce 30+ product review videos and educational technical content using Canva and AI-assisted workflows (Antigravity, Kilo Code) to simplify complex specifications for prospective buyers.",
      "Manage 4 social media channels (LinkedIn, Facebook, Instagram, and YouTube) via Meta Business Suite and YouTube Studio, expanding brand reach and generating daily customer inquiries.",
      "Analyze market and audience trends using platform analytics to identify high-demand ISP and security products, sharpening product positioning and campaign performance.",
    ],
  },
]);
