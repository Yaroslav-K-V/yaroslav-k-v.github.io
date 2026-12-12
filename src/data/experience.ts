import { ExperienceItem } from "../types";

export const experience: ExperienceItem[] = [
  {
    id: "grenergy",
    role: "AI Agent Developer Intern",
    company: "Grenergy LLC",
    location: "Istanbul, Türkiye",
    program: "Erasmus+ Traineeship",
    period: "Jun 2026 – Aug 2026",
    highlights: [
      "Worked on MeetBadi, a live AI meeting assistant with a web app, Chrome extension, and Supabase backend, using AI-assisted development.",
      "Added voice activity detection to MeetBadi's Chrome extension so it could detect speech before sending audio for transcription.",
      "Added a release check that blocks builds when the Chrome extension requests new permissions.",
      "Designed a PostgreSQL/Supabase database schema.",
      "Managed VPS infrastructure and automated CI/CD deployment pipelines.",
    ],
    link: {
      text: "meetbadi.com",
      url: "https://meetbadi.com",
    },
  },
];
