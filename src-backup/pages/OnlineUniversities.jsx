// src/pages/OnlineUniversities.jsx
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ONLINE_UNIS, UGC_DEB_PORTAL } from "../onlineUniversities.js";
import "./OnlineUniversities.css";

const ALL = "All";
const PROGRAMME_FILTERS = [ALL, "MBA", "MCA", "BBA", "BCA", "B.Com", "MA"];

export default function OnlineUniversities() {
  const [query, setQuery] = useState("");
  const [programme, setProgramme] = useState(ALL);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ONLINE_UNIS.filter(
      (u) =>
        (programme === ALL || u.programmes.includes(programme)) &&
        (!q ||
          `${u.name} ${u.programmes.join(" ")} ${u.streams.join(" ")}`
            .toLowerCase()
            .includes(q)),
    );
  }, [query, programme]);

  return (
    <main className="online-page">
      <section className="online-hero">
        <span className="eyebrow">
          Online universities · admissions open online
        </span>
        <h1>Earn a recognised degree, from anywhere.</h1>
        <p>
          UGC-DEB entitled universities offering online UG and PG programmes.
          Apply directly on the university’s official website.
        </p>
      </section>

      <div className="online-tools">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search university or programme…"
          aria-label="Search online universities"
        />
        <div className="online-filters">
          {PROGRAMME_FILTERS.map((p) => (
            <button
              key={p}
              type="button"
              className={programme === p ? "active" : ""}
              onClick={() => setProgramme(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {!visible.length ? (
        <div className="empty-panel">
          No online universities match this search.
        </div>
      ) : (
        <div className="online-grid">
          {visible.map((u, i) => (
            <motion.article
              className="online-card"
              key={u.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
            >
              <div className="online-card-top">
                <span className="online-crest">{u.short}</span>
                <div>
                  <h3>{u.name}</h3>
                  <small>{u.type} university</small>
                </div>
              </div>

              <div className="online-badges">
                <span>UGC-DEB entitled</span>
                <span>NAAC {u.naac}</span>
              </div>

              <div className="online-programmes">
                {u.programmes.map((p) => (
                  <span key={p} className={programme === p ? "hit" : ""}>
                    {p}
                  </span>
                ))}
              </div>

              <a
                className="btn online-apply"
                href={u.site}
                target="_blank"
                rel="noreferrer"
              >
                Apply online ↗
              </a>
            </motion.article>
          ))}
        </div>
      )}

      <div className="online-note">
        <b>Before you apply:</b> check that your exact programme is listed for
        the current session on the{" "}
        <a href={UGC_DEB_PORTAL} target="_blank" rel="noreferrer">
          UGC-DEB portal ↗
        </a>
        , and confirm fees, eligibility and dates on the university’s official
        site.
      </div>
    </main>
  );
}
