import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/shared/page-shell";
import { personalInfo } from "@/data/personal";
import { experiences } from "@/data/experience";

export const metadata: Metadata = {
  title: "About",
  description: personalInfo.bio,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell title={`About ${personalInfo.fullName}`} intro={`${personalInfo.title} · ${personalInfo.location}`}>
      {personalInfo.bioLong.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <h2>Experience</h2>
      <ul>
        {experiences.map((e) => (
          <li key={e.id}>
            <strong className="text-foreground">{e.role}</strong>, {e.company} ({e.startDate} – {e.endDate})
          </li>
        ))}
      </ul>
      <p>
        See the <Link href="/#certifications">credentials vault</Link> for certificates, or{" "}
        <a href={personalInfo.resumeUrl}>download the CV</a>.
      </p>
    </PageShell>
  );
}
