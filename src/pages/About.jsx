import React from "react";
import { Link } from "react-router-dom";
import LegalLayout, { SITE } from "../components/LegalLayout.jsx";

const VALUES = [
  [
    "🔍",
    "Honest data",
    "Fees, cutoffs and placements from official sources wherever possible.",
  ],
  ["⚖️", "Fair comparison", "No college can pay to rank higher."],
  ["🤝", "Student first", "Free tools, no spam calls."],
];

export default function About() {
  return (
    <LegalLayout
      eyebrow="About us"
      title="Choosing a college shouldn't be confusing."
      intro={`${SITE.name} helps students discover colleges, compare them and understand entrance exams, all in one place.`}
    >
      <section>
        <h2>Our story</h2>
        <p>
          {SITE.name} started in {SITE.city} with one simple question: why is it
          so hard for students to find the right information after Class 12? We
          bring college profiles, exam guides, side-by-side comparison and
          AI-powered guidance together in one clean interface.
        </p>
      </section>

      <div className="about-values">
        {VALUES.map(([emo, t, d]) => (
          <div key={t} className="card">
            <span className="emo">{emo}</span>
            <b>{t}</b>
            <p className="m">{d}</p>
          </div>
        ))}
      </div>

      <section>
        <h2>For universities</h2>
        <p>
          Want to list your college or update its profile? Use the{" "}
          <Link to="/university" className="text-link">
            university portal
          </Link>{" "}
          to send a request.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Email:{" "}
          <a className="text-link" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <br />
          {SITE.city}
        </p>
      </section>
    </LegalLayout>
  );
}
