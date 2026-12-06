import type { Locale } from "../i18n/translations";

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

// Mirrors the "Technical Skills" section of public/cv.pdf.
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    skills: [
      "Python",
      "TypeScript",
      "SQL",
      "C# / .NET",
      "Blazor Pages",
      "JavaScript",
      "HTML/CSS",
    ],
  },
  {
    id: "ai",
    title: "AI & Agentic Systems",
    skills: [
      "Agentic AI Development",
      "Model Context Protocol (MCP)",
      "Claude Code",
      "LLM Integration",
      "RAG",
      "Prompt Engineering",
      "LangChain",
      "AST Analysis",
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack & Cloud",
    skills: [
      "React",
      "PostgreSQL",
      "Supabase",
      "Row-Level Security (RLS)",
      "OAuth 2.1",
      "REST APIs",
      "Stripe Billing",
      "Resend",
      "VPS (Linux)",
      "Docker",
    ],
  },
  {
    id: "tools",
    title: "Tools & Practices",
    skills: [
      "Git",
      "CI/CD",
      "pytest",
      "Jupyter Notebook",
      "PyCharm",
      "Visual Studio",
      "Xcode",
      "OOP",
      "SDLC",
      "Agile",
    ],
  },
];

export interface CertificationItem {
  provider: string;
  title: string;
  date: string;
  detail: string;
  credentialUrl?: string;
}

export const certifications: CertificationItem[] = [
  {
    provider: "DataArt",
    title: "IT Camp 2026: Build Your Edge",
    date: "Dec 2026",
    detail:
      "Credential ID: 28e98e7346174c3c97f82e4516572895 • DataArt IT Camp 2026",
    credentialUrl:
      "https://learn.dataart.com/certificates/28e98e7346174c3c97f82e4516572895",
  },
  {
    provider: "Vanderbilt University",
    title: "AI Agents with Model Context Protocol Specialization",
    date: "Sep 2026",
    detail:
      "Credential ID: 7GNJTGZNZJJU • Model Context Protocol (MCP), Agentic AI architectures, tool orchestration, and GenAI workflows",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/7GNJTGZNZJJU",
  },
  {
    provider: "Vanderbilt University",
    title: "Generative AI Software Engineering Specialization",
    date: "Sep 2026",
    detail:
      "Credential ID: 8XRRZ8TGWFKL • Software engineering with LLMs, prompt patterns, software architecture & design",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/8XRRZ8TGWFKL",
  },
  {
    provider: "Sooezy Academy",
    title: "Agentic AI Sooezy - Season 1",
    date: "Aug 2026",
    detail:
      "Credential ID: SOOEZY-1E4FAF • Agentic AI development, autonomous coding workflows, Claude Code",
    credentialUrl:
      "https://certificatessooezy.netlify.app/?cert=agentic-ai-sooezy-season-1-yaroslav-krupoder",
  },
  {
    provider: "IBM",
    title: "Fundamentals of AI Agents Using RAG and LangChain",
    date: "Mar 2026",
    detail:
      "RAG-based systems with LangChain, embeddings, vector stores, and multi-step reasoning agents",
    credentialUrl:
      "https://coursera.org/share/4e285049dcd69c20bcf53e98de7d78fd",
  },
  {
    provider: "IBM",
    title: "Python for Data Science, AI & Development",
    date: "Feb 2026",
    detail:
      "Data analysis and manipulation with pandas & NumPy; REST APIs, JSON data, and Python fundamentals",
    credentialUrl:
      "https://www.credly.com/badges/a750bd49-bb10-419a-9fcf-d887a39b3c90/linked_in_profile",
  },
];

const certificationsByLocale: Record<Locale, CertificationItem[]> = {
  en: certifications,
  ua: [
    {
      provider: "DataArt",
      title: "IT Camp 2026: Build Your Edge",
      date: "Гру 2026",
      detail:
        "Credential ID: 28e98e7346174c3c97f82e4516572895 • DataArt IT Camp 2026",
      credentialUrl:
        "https://learn.dataart.com/certificates/28e98e7346174c3c97f82e4516572895",
    },
    {
      provider: "Vanderbilt University",
      title: "AI Agents with Model Context Protocol Specialization",
      date: "Вер 2026",
      detail:
        "Credential ID: 7GNJTGZNZJJU • Model Context Protocol (MCP), архітектури AI-агентів, оркестрація інструментів та GenAI-воркфлоу",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/specialization/7GNJTGZNZJJU",
    },
    {
      provider: "Vanderbilt University",
      title: "Generative AI Software Engineering Specialization",
      date: "Вер 2026",
      detail:
        "Credential ID: 8XRRZ8TGWFKL • Програмна інженерія з LLM, патерни промптів, архітектура та проєктування ПЗ",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/specialization/8XRRZ8TGWFKL",
    },
    {
      provider: "Sooezy Academy",
      title: "Agentic AI Sooezy - Season 1",
      date: "Сер 2026",
      detail:
        "Credential ID: SOOEZY-1E4FAF • Розробка агентних AI-систем, автономні воркфлоу кодування, Claude Code",
      credentialUrl:
        "https://certificatessooezy.netlify.app/?cert=agentic-ai-sooezy-season-1-yaroslav-krupoder",
    },
    {
      provider: "IBM",
      title: "Fundamentals of AI Agents Using RAG and LangChain",
      date: "Бер 2026",
      detail:
        "RAG-системи з LangChain, ембедінги, векторні сховища та багатокрокові агенти міркувань",
      credentialUrl:
        "https://coursera.org/share/4e285049dcd69c20bcf53e98de7d78fd",
    },
    {
      provider: "IBM",
      title: "Python for Data Science, AI & Development",
      date: "Лют 2026",
      detail:
        "Аналіз і обробка даних у pandas та NumPy; робота з REST API, JSON та основи Python",
      credentialUrl:
        "https://www.credly.com/badges/a750bd49-bb10-419a-9fcf-d887a39b3c90/linked_in_profile",
    },
  ],
  bg: [
    {
      provider: "DataArt",
      title: "IT Camp 2026: Build Your Edge",
      date: "Дек 2026",
      detail:
        "Credential ID: 28e98e7346174c3c97f82e4516572895 • DataArt IT Camp 2026",
      credentialUrl:
        "https://learn.dataart.com/certificates/28e98e7346174c3c97f82e4516572895",
    },
    {
      provider: "Vanderbilt University",
      title: "AI Agents with Model Context Protocol Specialization",
      date: "Сеп 2026",
      detail:
        "Credential ID: 7GNJTGZNZJJU • Model Context Protocol (MCP), агентни AI архитектури, оркестрация на инструменти и GenAI процеси",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/specialization/7GNJTGZNZJJU",
    },
    {
      provider: "Vanderbilt University",
      title: "Generative AI Software Engineering Specialization",
      date: "Сеп 2026",
      detail:
        "Credential ID: 8XRRZ8TGWFKL • Софтуерно инженерство с LLM, промпт шаблони, софтуерна архитектура и дизайн",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/specialization/8XRRZ8TGWFKL",
    },
    {
      provider: "Sooezy Academy",
      title: "Agentic AI Sooezy - Season 1",
      date: "Авг 2026",
      detail:
        "Credential ID: SOOEZY-1E4FAF • Разработка на агентни AI системи, автономни процеси за програмиране, Claude Code",
      credentialUrl:
        "https://certificatessooezy.netlify.app/?cert=agentic-ai-sooezy-season-1-yaroslav-krupoder",
    },
    {
      provider: "IBM",
      title: "Fundamentals of AI Agents Using RAG and LangChain",
      date: "Мар 2026",
      detail:
        "RAG системи с LangChain, ембединги, векторни бази и многостъпкови агенти",
      credentialUrl:
        "https://coursera.org/share/4e285049dcd69c20bcf53e98de7d78fd",
    },
    {
      provider: "IBM",
      title: "Python for Data Science, AI & Development",
      date: "Фев 2026",
      detail:
        "Анализ и обработка на данни с pandas и NumPy; REST API, JSON данни и основи на Python",
      credentialUrl:
        "https://www.credly.com/badges/a750bd49-bb10-419a-9fcf-d887a39b3c90/linked_in_profile",
    },
  ],
};

const skillGroupTitlesByLocale: Record<Locale, Record<string, string>> = {
  en: {
    languages: "Programming Languages",
    ai: "AI & Agentic Systems",
    fullstack: "Full-Stack & Cloud",
    tools: "Tools & Practices",
  },
  ua: {
    languages: "Мови та фреймворки",
    ai: "AI та агентні системи",
    fullstack: "Full-Stack та хмара",
    tools: "Інструменти та практики",
  },
  bg: {
    languages: "Езици и рамки",
    ai: "AI и агентни системи",
    fullstack: "Full-Stack и облак",
    tools: "Инструменти и практики",
  },
};

export function getSkillGroups(locale: Locale): SkillGroup[] {
  const titles =
    skillGroupTitlesByLocale[locale] || skillGroupTitlesByLocale.en;
  return skillGroups.map((group) => ({
    ...group,
    title: titles[group.id] || group.title,
  }));
}

export function getCertifications(locale: Locale): CertificationItem[] {
  return certificationsByLocale[locale] || certifications;
}
