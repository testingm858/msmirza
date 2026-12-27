import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import { personalInfo } from "@/data/personal";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${personalInfo.fullName} about QHSE consulting, audit support and data projects.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell title="Contact" intro="Open to QHSE consulting, audit support and data-driven projects.">
      <h2>Email</h2>
      <p>
        <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
      </p>
      <h2>Location</h2>
      <p>{personalInfo.location}</p>
      <h2>Profiles</h2>
      <ul>
        {personalInfo.social.map((s) => (
          <li key={s.label}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
