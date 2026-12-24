import React, { useState } from "react";

const FILTERS = ["All", "Pending review", "Approved"];

export default function RequestsPanel({
  list,
  listError,
  approve,
  issuePortalCode,
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const visible = list.filter(
    (x) =>
      (filter === "All" || x.status === filter) &&
      `${x.name} ${x.city} ${x.email} ${x.stream}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const countFor = (f) =>
    f === "All" ? list.length : list.filter((x) => x.status === f).length;
  const pending = countFor("Pending review");

  return (
    <section className="admin-section">
      <div className="section-head">
        <div>
          <h2>University requests</h2>
          <span>
            {list.length} total submissions · {pending} waiting for review
          </span>
        </div>
      </div>

      <div className="request-tools">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, city, email…"
          aria-label="Search university requests"
        />
        <div className="request-filters">
          {FILTERS.map((x) => (
            <button
              type="button"
              key={x}
              className={filter === x ? "active" : ""}
              onClick={() => setFilter(x)}
            >
              {x} · {countFor(x)}
            </button>
          ))}
        </div>
      </div>

      <div className="demo-hint">
        Demo mode: requests are stored in this browser only. Submissions from
        other browsers or devices will not appear here.
      </div>
      {listError && <div className="demo-hint request-error">{listError}</div>}

      {!visible.length ? (
        <div className="empty-panel">
          {list.length
            ? "No requests match this search."
            : "No university submissions yet. Requests sent through the University portal will appear here."}
        </div>
      ) : (
        <div className="request-list">
          {visible.map((x) => (
            <article className="request-card" key={x.id}>
              <div className="request-title">
                <div>
                  <span className="eyebrow">
                    {x.stream || "University submission"}
                  </span>
                  <h3>{x.name}</h3>
                  <p>{x.city}</p>
                </div>
                <span
                  className={
                    x.status === "Approved" ? "badge approved" : "badge"
                  }
                >
                  {x.status}
                </span>
              </div>

              <div className="request-meta">
                <span>
                  <b>Contact</b>
                  <a href={`mailto:${x.email}`}>{x.email}</a>
                </span>
                <span>
                  <b>Website</b>
                  <a href={x.site} target="_blank" rel="noreferrer">
                    {x.site} ↗
                  </a>
                </span>
                <span>
                  <b>Featured programme</b>
                  {x.courses || "Not provided"}
                </span>
                <span>
                  <b>Submitted</b>
                  {x.submitted ? new Date(x.submitted).toLocaleString() : "—"}
                </span>
              </div>

              {x.status === "Pending review" && (
                <div className="request-actions">
                  <button className="btn sm" onClick={() => approve(x.id)}>
                    Approve listing
                  </button>
                </div>
              )}

              {x.status === "Approved" &&
                (x.portalCode ? (
                  <div className="portal-code-note">
                    <span>University portal access code</span>
                    <code>{x.portalCode}</code>
                    <small>
                      Share this with the verified university contact. Demo
                      access is limited to this browser.
                    </small>
                  </div>
                ) : (
                  <div className="request-actions">
                    <button
                      className="ghost sm"
                      onClick={() => issuePortalCode(x.id)}
                    >
                      Generate access code
                    </button>
                  </div>
                ))}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
