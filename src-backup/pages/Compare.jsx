import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../store.jsx";
import { INDIA } from "../data.js";
import Photo from "../components/Photo.jsx";

const place = (c) =>
  [c.city, c.state !== c.city && c.state].filter(Boolean).join(", ") || "—";
const rows = [
  { label: "Location", value: place },
  { label: "Study area", value: (c) => c.stream || "—" },
  {
    label: "Approx. fees",
    value: (c) => (c.fees ? `₹${c.fees} lakh` : "Contact university"),
    best: (c, all) =>
      all.length > 1 &&
      c.fees > 0 &&
      c.fees === Math.min(...all.filter((x) => x.fees > 0).map((x) => x.fees)),
  },
  {
    label: "Courses",
    value: (c) =>
      (c.courses || []).slice(0, 4).join(", ") || "Check official site",
  },
  {
    label: "Scholarships",
    value: (c) => c.scholarship || "Check with the university",
  },
];

export default function Compare() {
  const { compare, toggle, clear } = useStore();
  if (!compare.length) {
    const suggestions = INDIA.slice(0, 3);
    return (
      <main className="compare-page">
        <div className="compare-empty">
          <div className="compare-empty-icon">⇄</div>
          <h1>Nothing to compare yet.</h1>
          <p>
            Pick up to four colleges to see their fees, courses and scholarships
            next to each other.
          </p>
          <Link to="/colleges" className="btn">
            Browse colleges
          </Link>
        </div>
        <section className="compare-suggestions">
          <h2>Add one to begin</h2>
          <div className="compare-suggestion-grid">
            {suggestions.map((c) => (
              <article key={c.id}>
                <Link
                  to={`/college/${c.id}`}
                  className="compare-suggestion-photo"
                >
                  <Photo c={c} tall />
                </Link>
                <div>
                  <b>{c.name}</b>
                  <small>
                    {c.city} · {c.stream}
                  </small>
                  <button onClick={() => toggle(c)}>+ Add to compare</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    );
  }
  const selected = compare.slice(0, 4);
  return (
    <main className="compare-page">
      <header className="compare-heading">
        <div>
          <h1>Compare colleges.</h1>
          <p>Your shortlist, side by side.</p>
        </div>
        <div className="compare-heading-actions">
          <span>{selected.length} of 4 selected</span>
          <Link className="ghost" to="/colleges">
            + Add college
          </Link>
          <button className="ghost" onClick={clear}>
            Clear all
          </button>
        </div>
      </header>
      <div className="compare-table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th className="compare-label-cell">
                <b>College details</b>
              </th>
              {selected.map((c) => (
                <th key={c.id}>
                  <article className="compare-college">
                    <Link to={`/college/${c.id}`} className="compare-photo">
                      <Photo c={c} tall />
                    </Link>
                    <div className="compare-card-content">
                      <h2>
                        <Link to={`/college/${c.id}`}>{c.name}</Link>
                      </h2>
                      <p>{place(c)}</p>
                      <div>
                        <Link
                          className="compare-profile"
                          to={`/college/${c.id}`}
                        >
                          View profile ↗
                        </Link>
                        <button
                          className="compare-remove"
                          onClick={() => toggle(c)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {selected.map((c) => {
                  const best = row.best?.(c, selected);
                  return (
                    <td key={c.id} className={best ? "compare-best" : ""}>
                      {best && <span className="best-tag">Lowest listed</span>}
                      {row.value(c)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="compare-note">
        Listed fees are approximate. Confirm fees, eligibility and scholarships
        with the institution.
      </p>
    </main>
  );
}
