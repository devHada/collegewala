import LegalLayout, { SITE } from "../components/LegalLayout.jsx";
import React from "react";

const sections = [
  {
    id: "acceptance",
    title: "Acceptance",
    body: (
      <p>
        By using {SITE.name}, you agree to these terms. If you don't agree,
        please don't use the site.
      </p>
    ),
  },
  {
    id: "service",
    title: "Our service",
    body: (
      <p>
        We provide general information about colleges, courses, exams and fees.
        It is for guidance only. Always confirm admissions, fees and deadlines
        on the college's official website.
      </p>
    ),
  },
  {
    id: "accuracy",
    title: "Accuracy of information",
    body: (
      <p>
        We try to keep our data accurate, but we don't guarantee that every
        detail is current or complete. AI answers can also be wrong.
      </p>
    ),
  },
  {
    id: "accounts",
    title: "Accounts",
    body: (
      <p>
        You are responsible for keeping your login details safe. We may suspend
        accounts that give false information or misuse the site.
      </p>
    ),
  },
  {
    id: "use",
    title: "Acceptable use",
    body: (
      <ul>
        <li>Don't scrape, hack or overload the site</li>
        <li>Don't submit fake university requests or false data</li>
        <li>Don't use someone else's account</li>
      </ul>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <p>
        The design, logo and original content belong to {SITE.name}. College
        names and logos belong to their respective owners.
      </p>
    ),
  },
  {
    id: "links",
    title: "Third-party links",
    body: (
      <p>
        We link to college websites and other sites. We are not responsible for
        their content or policies.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        {SITE.name} is not liable for any loss arising from decisions made based
        on information on this site.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <p>
        We may update these terms at any time. Check the "Last updated" date
        above.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by Indian law. Disputes fall under the courts
        of {SITE.city.split(",")[0]}.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms of use"
      intro="The rules for using the site, in plain language."
      sections={sections}
    />
  );
}
