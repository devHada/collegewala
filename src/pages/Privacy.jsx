import React from "react";
import { Link } from "react-router-dom";
import LegalLayout, { SITE } from "../components/LegalLayout.jsx";

const Mail = () => (
  <a className="text-link" href={`mailto:${SITE.email}`}>
    {SITE.email}
  </a>
);

const sections = [
  {
    id: "collect",
    title: "What we collect",
    body: (
      <ul>
        <li>
          <b>What you give us:</b> name, email and phone number (from apply and
          login forms)
        </li>
        <li>
          <b>Usage:</b> pages visited, searches and your compare list
        </li>
        <li>
          <b>AI chat:</b> your questions, so we can generate answers
        </li>
      </ul>
    ),
  },
  {
    id: "use",
    title: "How we use it",
    body: (
      <ul>
        <li>To run login and your account</li>
        <li>To process apply requests</li>
        <li>To improve search and recommendations</li>
      </ul>
    ),
  },
  {
    id: "storage",
    title: "Where it's stored",
    body: (
      <p>
        Right now your compare list, preferences and some portal data are stored
        in your browser's localStorage. Clearing your browser data will remove
        them.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Sharing",
    body: (
      <p>
        We don't sell your data. Questions you ask the AI are sent to our AI
        provider (Groq). The site is hosted on Vercel. We may share data with
        authorities when required by law.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <p>
        Under the Digital Personal Data Protection Act, 2023, you can access,
        correct or request deletion of your data. Write to <Mail />.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        We use reasonable security measures, but no one can guarantee 100%
        security online.
      </p>
    ),
  },
  {
    id: "children",
    title: "Students under 18",
    body: (
      <p>
        If you are under 18, please use the site with a parent or guardian's
        permission.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        For details, see our{" "}
        <Link className="text-link" to="/cookies">
          Cookie policy
        </Link>
        .
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Privacy questions: <Mail />
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy policy"
      intro="What data we collect, why we collect it, and your rights."
      sections={sections}
    />
  );
}
