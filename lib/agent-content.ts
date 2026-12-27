/** Markdown representations of the site, built from the same data as the pages. */
import { personalInfo } from "@/data/personal";
import { experiences } from "@/data/experience";
import { services, projects } from "@/data/projects";
import { credentials } from "@/data/credentials";
import { publications } from "@/data/publications";
import { liveTools, toolUrl } from "@/data/saastoolz";
import { sitePages, siteUrl } from "@/data/site";

const list = (lines: string[]) => lines.join("\n");

const pageLinks = () =>
  list(sitePages.map((p) => `- [${p.label}](${siteUrl}${p.path}): ${p.summary}`));

export function llmsTxt(): string {
  return `# ${personalInfo.fullName}

> ${personalInfo.bio}

## Pages
- [Home](${siteUrl}/): Portfolio overview
${pageLinks()}

## Resources
- [Full profile in Markdown](${siteUrl}/index.md): Experience, services, credentials and writing
- [CV (PDF)](${siteUrl}${personalInfo.resumeUrl}): Downloadable resume
- [MCP server card](${siteUrl}/.well-known/mcp/server-card.json): Read-only profile tools

## Free tools
${list(liveTools.map((t) => `- [${t.name}](${toolUrl(t.slug)}): ${t.description}`))}
`;
}

export function homeMarkdown(): string {
  return `# ${personalInfo.fullName}

${personalInfo.title} · ${personalInfo.location}

${personalInfo.bio}

## Experience
${list(experiences.map((e) => `- **${e.role}**, ${e.company} (${e.startDate} – ${e.endDate}): ${e.description}`))}

## Services
${list(services.map((s) => `- **${s.title}**: ${s.description}`))}

## Certifications
${list(
  credentials
    .filter((c) => c.category !== "badges")
    .map((c) => `- ${c.title} — ${c.issuer} (${c.date}${c.status === "expired" ? ", expired" : ""})`)
)}

## Projects
${list(projects.map((p) => `- **${p.title}**: ${p.description}${p.demoUrl ? ` [Visit](${p.demoUrl})` : ""}`))}

## Writing
${list(publications.map((p) => `- [${p.title}](${p.url}) (${p.date})`))}

## Pages
${pageLinks()}

## Contact
- Email: ${personalInfo.email}
${list(personalInfo.social.map((s) => `- [${s.label}](${s.url})`))}
`;
}
