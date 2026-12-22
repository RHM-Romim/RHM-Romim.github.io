import { skillGroupSchema } from "./schema";
import { z } from "zod";

export const skills = z.array(skillGroupSchema).parse([
  {
    category: "Programming",
    track: "both",
    items: ["Python", "C++", "SQL", "Bash"],
  },
  {
    category: "AI & Machine Learning",
    track: "both",
    items: [
      "Deep Learning",
      "Generative AI",
      "LLMs",
      "Prompt Engineering",
      "Scikit-learn",
      "XGBoost",
      "NumPy",
      "Pandas",
    ],
  },
  {
    category: "AI Automation & Workflows",
    track: "engineering",
    items: [
      "AI Agents",
      "Workflow Automation",
      "API Integration",
      "Retrieval-Augmented Generation (RAG)",
      "Prompt Pipelines",
      "Antigravity",
      "Kilo Code",
    ],
  },
  {
    category: "Tools & Platforms",
    track: "engineering",
    items: [
      "Git",
      "GitHub",
      "Linux",
      "Docker",
      "FastAPI",
      "Suricata",
      "Jupyter Notebook",
      "Google Colab",
      "Canva",
      "Meta Business Suite",
      "YouTube Studio",
    ],
  },
]);
