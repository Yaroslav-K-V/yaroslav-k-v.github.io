import { ExperienceItem } from "../types";

export const experience: ExperienceItem[] = [
  {
    id: "grenergy",
    role: "AI Agent Developer Intern",
    company: "Grenergy LLC",
    location: "Istanbul",
    program: "Erasmus+ Traineeship",
    period: "Jun 2026 – Aug 2026",
    highlights: [
      "Completed an Erasmus+ Traineeship developing and maintaining a production AI platform spanning a web application, Chrome extension, and Supabase backend as the sole developer.",
      "Architected an OAuth 2.1 authorization server in TypeScript for Model Context Protocol (MCP) connectors and external tool integrations.",
      "Designed a multi-tenant PostgreSQL/Supabase database schema with granular Row-Level Security (RLS) policies.",
      "Implemented end-to-end Stripe billing, customer entitlements, and transactional email via Resend.",
      "Built lightweight API clients from scratch for OpenRouter (LLM routing) and payment gateways without external SDK dependencies.",
      "Managed VPS infrastructure and automated CI/CD deployment pipelines.",
    ],
    link: {
      text: "meetbadi.com",
      url: "https://meetbadi.com",
    },
  },
];
