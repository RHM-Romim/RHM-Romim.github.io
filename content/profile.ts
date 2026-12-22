import { profileSchema } from "./schema";

// Edit your personal details here.
export const profile = profileSchema.parse({
  name: "Md. Robiul Hasan Murshed Romim",
  firstName: "Romim",
  role: "AI/ML Engineer & Researcher",
  // Replace public/images/avatar.jpg (cropped thumbnail) & portrait.jpg (click-to-zoom full portrait).
  avatar: "/images/avatar.jpg",
  portrait: "/images/portrait.jpg",
  location: "Rajshahi, BD",
  fullLocation: "Rajshahi, Bangladesh",
  timeZone: "Asia/Dhaka",
  locationNote: "training models & agents in rajshahi",
  tldr: "CS graduate and published researcher in machine learning, generative AI, and workflow automation. Built a Python/XGBoost network IDS with Suricata, accepted at Taylor & Francis (Hybrid Quantum–HPC), and Technical Product Specialist at Linkfy.",
  cvSummary:
    "Computer Science graduate and published researcher in machine learning, generative AI, and workflow automation. Experienced in building Python/XGBoost network intrusion detection systems with Suricata, alongside technical product consulting, market analysis, and multi-channel content strategy as a Technical Product Specialist at Linkfy.",
  email: "mdrobiulhasanmurshedr+office@gmail.com",
  phone: "+8801518629885",
  cvPdf: "/cv/Md_Robiul_Hasan_Murshed_Romim_CV.pdf",
});
