import type { Metadata } from "next";
import { PageShell } from "@/components/shared/page-shell";
import { personalInfo } from "@/data/personal";

export const metadata: Metadata = {
  title: "Terms & Privacy",
  description: `Terms of use and privacy information for ${personalInfo.fullName}'s website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PageShell title="Terms & Privacy" intro={`This is the personal portfolio website of ${personalInfo.fullName}.`}>
      <h2>Use of this site</h2>
      <p>
        The content is provided for general information about professional experience and services. It is not
        professional advice, and using the site does not create a client relationship.
      </p>
      <h2>Ownership</h2>
      <p>
        Text and original material belong to {personalInfo.fullName}. Certificates, badges, logos and trademarks
        belong to their respective issuers and owners.
      </p>
      <h2>Information you send</h2>
      <p>
        If you use the contact form or email, the details you provide are used only to respond to you. The form
        sends your name, email address, subject and message to this website&apos;s server, which records the name,
        email address and subject in its server log.
      </p>
      <h2>Technical data</h2>
      <p>
        Your browser may store your light or dark theme preference. The hosting provider may keep standard server
        logs, such as IP address and browser type. Some images load from TryHackMe, and links to other websites
        are covered by their own terms.
      </p>
      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>.
      </p>
    </PageShell>
  );
}
