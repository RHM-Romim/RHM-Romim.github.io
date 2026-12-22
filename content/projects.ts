import { projectSchema } from "./schema";
import { z } from "zod";

// The flagship project you want to highlight.
export const featuredProject = projectSchema.parse({
  name: "Intelligent Network Traffic Monitoring and Threat Detection System",
  period: "2026",
  track: "both",
  tags: ["Python", "XGBoost", "Suricata", "Machine Learning", "Network Security"],
  cvTags: ["Python", "XGBoost", "Machine Learning", "Network Security"],
  description:
    "Real-time intrusion detection system combining Suricata and XGBoost classification to detect anomalous network traffic in SME environments.",
  highlights: [],
  cvHighlights: [
    "Developed an intelligent intrusion detection system integrating Suricata and machine learning for network threat monitoring.",
    "Applied XGBoost classification to analyze network traffic and detect suspicious activities in SME environments.",
  ],
  evidence: [
    {
      src: "/evidence/demo-ids-dashboard.svg",
      label: "Dashboard",
      caption: "Demo preview — Suricata + XGBoost live anomaly telemetry dashboard",
    },
    {
      src: "/evidence/demo-ids-arch.svg",
      label: "Architecture",
      caption: "Demo preview — End-to-end packet inspection and ML threat classification pipeline",
    },
  ],
  badge: { letter: "N", color: "indigo", logo: "/logos/network-ids.svg" },
});

// Other projects. Add an object to add a project.
export const moreProjects = z.array(projectSchema).parse([]);
