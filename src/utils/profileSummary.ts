import { contactsData } from "../data/contacts";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { certifications, competencyMatrices } from "../data/skills";

const PORTFOLIO_BASE_URL = "https://yaroslav-k-v.github.io";

/**
 * Builds a concise, machine-readable Markdown profile summary aligned with /llms.txt.
 * Excludes private contact details such as phone numbers.
 */
export function buildAiProfileSummary(): string {
  const experienceSection = experience
    .map((item) => {
      const linkLine = item.link ? `- Live Platform: ${item.link.url}\n` : "";
      const highlights = item.highlights.map((h) => `- ${h}`).join("\n");
      return [
        `### ${item.role} — ${item.company}`,
        `- Program & Location: ${item.program} · ${item.location} (${item.period})`,
        `${linkLine}${highlights}`,
      ].join("\n");
    })
    .join("\n\n");

  const projectsSection = projects
    .map((project) => {
      const links = [
        `Portfolio: ${PORTFOLIO_BASE_URL}/projects/${project.slug}/`,
        project.url ? `Live: ${project.url}` : null,
        project.github ? `GitHub: ${project.github}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      return `- **${project.title}** (${project.badge}) — ${project.description} [${project.tech.join(", ")}]\n  ${links}`;
    })
    .join("\n");

  const skillsSection = competencyMatrices
    .map((matrix) => {
      const combined = [
        ...matrix.primarySkills,
        ...matrix.secondarySkills,
        ...matrix.frameworks,
      ];
      return `- **${matrix.title}**: ${combined.join(", ")}`;
    })
    .join("\n");

  const certificationsSection = certifications
    .map((cert, index) => {
      const urlPart = cert.credentialUrl ? `: ${cert.credentialUrl}` : "";
      return `${index + 1}. **${cert.provider} — ${cert.title}** (${cert.date})${urlPart}`;
    })
    .join("\n");

  return [
    `# ${contactsData.name}`,
    ``,
    `> Junior Web Developer (AI Automation) — ${contactsData.location} (Open to remote / Junior / Internship roles)`,
    ``,
    `## Summary`,
    ``,
    `BSc Software Engineering student at Varna University of Management (Sep 2025 – Present). Completed an Erasmus+ Traineeship at Grenergy LLC (Jun 2026 – Aug 2026) developing and maintaining meetbadi.com as the sole developer. Daily user of Claude Code, Model Context Protocol (MCP), and agentic AI workflows.`,
    ``,
    `## Experience`,
    ``,
    experienceSection,
    ``,
    `## Selected Projects`,
    ``,
    projectsSection,
    ``,
    `## Technical Skills`,
    ``,
    skillsSection,
    `- **Spoken Languages**: Ukrainian (Native), English (B2, C1 Reading)`,
    ``,
    `## Verified Certifications`,
    ``,
    certificationsSection,
    ``,
    `## Public Contacts`,
    ``,
    `- Email: ${contactsData.email}`,
    `- Portfolio: ${PORTFOLIO_BASE_URL}/`,
    `- CV (PDF): ${PORTFOLIO_BASE_URL}${contactsData.resumeUrl}`,
    `- Book 15-min Intro Call: ${contactsData.bookingUrl}`,
    `- GitHub: ${contactsData.github}`,
    `- LinkedIn: ${contactsData.linkedin}`,
    `- Telegram: ${contactsData.telegram}`,
  ].join("\n");
}
