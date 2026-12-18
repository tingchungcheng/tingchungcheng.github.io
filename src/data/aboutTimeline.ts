// Education and work history shown in the About section's scroll chapters.
// Source: Ting Chung Cheng's resume (Canva, "Clean Resume Ver26").

export type EducationEntry = {
  period: string;
  degree: string;
  school: string;
  location: string;
  result: string;
  notes: string[];
};

export type ExperienceEntry = {
  period: string;
  role: string;
  company: string;
  current?: boolean;
  /** Work project (workProjects.json id) opened when the card is clicked. */
  projectId?: string;
  projectLabel?: string;
  highlights: string[];
  stack: string[];
};

export const education: EducationEntry = {
  period: "2020 — 2023",
  degree: "BSc Computer Science with Artificial Intelligence",
  school: "University of Nottingham Malaysia",
  location: "Semenyih, Selangor",
  result: "Second Class Upper (2:1)",
  notes: [
    "Focused on mobile app development and artificial intelligence.",
    "Dissertation: real-time sign language recognition, benchmarking SSD models from the TensorFlow 2 Detection Model Zoo.",
  ],
};

export const experience: ExperienceEntry[] = [
  {
    period: "Dec 2023 — Present",
    role: "Software Developer (React Native)",
    company: "Daikin Malaysia Sdn Bhd",
    current: true,
    projectId: "project-three-phase-4",
    projectLabel: "Go Daikin Phase 4",
    highlights: [
      "Contributed to Go Daikin Phase 3 and led development of Phase 4.",
      "Delivered core features for Daikin 4-star (2024) and 5-star (2025–2026) models.",
      "Hardened auth with SSO, session validation and token refresh.",
      "Supported Thailand, Indonesia and Philippines affiliates, and ran releases on Google Play, App Store and AppGallery.",
    ],
    stack: ["React Native", "Redux", "IoT / MQTT", "AWS", "Bitrise"],
  },
  {
    period: "Jun 2022 — Sep 2022",
    role: "Web Developer Intern (WordPress)",
    company: "BP Healthcare",
    projectId: "project-one",
    projectLabel: "Lovy Pharmacy Website",
    highlights: [
      "Built the Lovy Pharmacy website from scratch with the design and marketing teams.",
    ],
    stack: ["WordPress"],
  },
];
