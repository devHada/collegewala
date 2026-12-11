import React from "react";
import LegalLayout from "../components/LegalLayout.jsx";

const ROWS = [
  ["Essential", "Login session and security", "Always on"],
  [
    "Preferences",
    "Compare list and filters (localStorage)",
    "Clear anytime from your browser",
  ],
  ["Analytics", "Which pages get used (if enabled)", "Optional"],
];

const sections = [
  {
    id: "what",
    title: "What are cookies",
    body: (
      <p>
        Cookies and localStorage are small pieces of data saved in your browser
        so the site can remember your settings.
      </p>
    ),
  },
  {
    id: "types",
    title: "What we use",
    body: (
      <div className="sc">
        <table className="legal-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Purpose</th>
              <th>Control</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r[0]}>
                {r.map((c) => (
                  <td key={c}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: "manage",
    title: "Managing cookies",
    body: (
      <p>
        You can delete or block cookies and site data from your browser
        settings. Blocking essential cookies will stop login from working.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes",
    body: <p>We'll update this page when we add new tools.</p>,
  },
];

export default function Cookies() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Cookie policy"
      intro="What we store in your browser and how you can control it."
      sections={sections}
    />
  );
}
