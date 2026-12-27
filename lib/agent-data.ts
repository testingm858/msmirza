/** Read-only public facts, shared by the Markdown, WebMCP and MCP outputs. */
import { personalInfo } from "@/data/personal";
import { services } from "@/data/projects";
import { credentials } from "@/data/credentials";
import { siteUrl } from "@/data/site";

export const agentTools = [
  {
    name: "get_profile",
    description: `Get ${personalInfo.fullName}'s professional summary, location and contact email.`,
    run: () => ({
      name: personalInfo.fullName,
      title: personalInfo.title,
      summary: personalInfo.bio,
      location: personalInfo.location,
      email: personalInfo.email,
      website: siteUrl,
      resume: `${siteUrl}${personalInfo.resumeUrl}`,
    }),
  },
  {
    name: "list_services",
    description: `List the consulting services offered by ${personalInfo.fullName}.`,
    run: () =>
      services.map(({ title, description, features }) => ({ title, description, features })),
  },
  {
    name: "list_credentials",
    description: `List the certifications and training held by ${personalInfo.fullName}.`,
    run: () =>
      credentials
        .filter((c) => c.category !== "badges")
        .map(({ title, issuer, date, status }) => ({ title, issuer, date, status })),
  },
];

export const emptyInputSchema = {
  type: "object",
  properties: {},
  additionalProperties: false,
} as const;
