import React from "react";
import { NavLink } from "react-router-dom";

const PAGES = [
  ["/about", "About us"],
  ["/terms", "Terms of use"],
  ["/privacy", "Privacy policy"],
  ["/cookies", "Cookie policy"],
];

export const SITE = {
  name: "CollegeWalle",
  email: "support@collegewalle.in", // 👈 asli email laga
  city: "Jaipur, Rajasthan, India",
  updated: "11 December 2026",
};

export default function LegalLayout({
  eyebrow,
  title,
  intro,
  sections,
  children,
}) {
  return (
    <div className="legal-page">
      <header className="legal-hero">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        <small>Last updated: {SITE.updated}</small>
      </header>

      <div className="legal-body">
        <aside className="legal-side">
          <nav>
            {PAGES.map(([to, label]) => (
              <NavLink key={to} to={to}>
                {label}
              </NavLink>
            ))}
          </nav>
          {sections?.length > 0 && (
            <div className="legal-toc">
              <b>On this page</b>
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`}>
                  {s.title}
                </a>
              ))}
            </div>
          )}
        </aside>

        <article className="legal-content">
          {children}
          {sections?.map((s, i) => (
            <section key={s.id} id={s.id}>
              <h2>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
