// src/pages/Admin.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../store.jsx";
import {
  approveUniversityRequest,
  generateUniversityPortalCode,
  getUniversityRequests,
} from "../universityRequests.js";
import { readJson } from "../lib/readJson.js";

const FILTERS = ["All", "Pending review", "Approved"];

export default function Admin() {
  const { user } = useStore();

  const [list, setList] = useState([]);
  const [authorized, setAuthorized] = useState(null);
  const [groq, setGroq] = useState(false);
  const [groqKey, setGroqKey] = useState("");
  const [groqMessage, setGroqMessage] = useState("");
  const [groqOk, setGroqOk] = useState(false);
  const [savingKey, setSavingKey] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [listError, setListError] = useState("");

  function loadRequests() {
    setListError("");
    try {
      setList(getUniversityRequests());
    } catch (e) {
      setListError(e.message);
    }
  }

  // Server-side session check (cookie) + Groq status
  useEffect(() => {
    let live = true;
    Promise.all([fetch("/api/admin/check"), fetch("/api/status")])
      .then(async ([a, s]) => {
        if (!a.ok) {
          if (live) setAuthorized(false);
          return;
        }
        const status = await readJson(s);
        if (!live) return;
        setGroq(status.groqConfigured);
        setAuthorized(true);
      })
      .catch(() => live && setAuthorized(false));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (authorized) loadRequests();
  }, [authorized]);

  if (authorized === null)
    return (
      <main className="admin-page">
        <p>Checking administrator session…</p>
      </main>
    );

  if (!authorized || user?.role !== "admin") {
    return (
      <main className="portal-wrap">
        <div className="portal-card">
          <h1>Administrator sign in required</h1>
          <p>
            Use your server configured email and password to open this
            dashboard.
          </p>
          <Link className="btn" to="/login">
            Go to login
          </Link>
        </div>
      </main>
    );
  }

  async function saveGroq(e) {
    e.preventDefault();
    setSavingKey(true);
    setGroqMessage("");
    try {
      const r = await fetch("/api/admin/groq-key", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key: groqKey }),
      });
      const d = await readJson(r);
      if (!r.ok) throw Error(d.error || "Could not save the key.");
      setGroq(true);
      setGroqKey("");
      setGroqOk(true);
      setGroqMessage(
        d.message || "Key saved on the server. Student guidance is ready.",
      );
    } catch (err) {
      setGroqOk(false);
      setGroqMessage(err.message);
    } finally {
      setSavingKey(false);
    }
  }

  function approve(id) {
    try {
      setList(approveUniversityRequest(id));
    } catch (e) {
      setListError(e.message);
    }
  }

  function issuePortalCode(id) {
    try {
      setList(generateUniversityPortalCode(id));
    } catch (e) {
      setListError(e.message);
    }
  }

  const visible = list.filter(
    (x) =>
      (filter === "All" || x.status === filter) &&
      `${x.name} ${x.city} ${x.email} ${x.stream}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const pending = list.filter((x) => x.status === "Pending review").length;
  const approved = list.filter((x) => x.status === "Approved").length;
  const countFor = (x) =>
    x === "All" ? list.length : x === "Pending review" ? pending : approved;

  return (
    <main className="admin-page">
      <div className="admin-heading">
        <div>
          <span className="eyebrow">CollegeWalle operations</span>
          <h1>Admin overview</h1>
          <p>
            Review university submissions and monitor the student experience.
          </p>
        </div>
        <div className="admin-actions">
          <button className="ghost sm" onClick={loadRequests}>
            Refresh requests
          </button>
          <Link to="/university" className="btn sm">
            University portal ↗
          </Link>
        </div>
      </div>

      <section className="admin-stats">
        <article>
          <small>Pending review</small>
          <b>{pending}</b>
        </article>
        <article>
          <small>Approved listings</small>
          <b>{approved}</b>
        </article>
        <article>
          <small>AI status</small>
          <b className="status-soft">
            {groq ? "Groq connected" : "Setup needed"}
          </b>
        </article>
      </section>

      <section className="admin-section">
        <div className="section-head">
          <div>
            <h2>University requests</h2>
            <span>
              {list.length} total submissions · {pending} waiting for review
            </span>
          </div>
          <Link className="ghost sm" to="/university">
            Open university portal ↗
          </Link>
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
        {listError && (
          <div className="demo-hint request-error">{listError}</div>
        )}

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

      <section className="admin-section">
        <div className="section-head">
          <h2>Groq AI setup</h2>
        </div>
        <div className="empty-panel">
          <b>{groq ? "Groq is connected" : "Groq key needed"}</b>
          <p>
            {groq
              ? "The key is stored on the server and is never sent back to this page."
              : "On Vercel, set GROQ_API_KEY in Project Settings → Environment Variables and redeploy. The form below works for the local dev server."}
          </p>
          <form className="groq-key-form" onSubmit={saveGroq}>
            <label>
              Groq API key
              <input
                type="password"
                autoComplete="new-password"
                required
                value={groqKey}
                onChange={(e) => setGroqKey(e.target.value)}
                placeholder="Paste Groq API key"
              />
            </label>
            <button className="btn sm" disabled={savingKey}>
              {savingKey ? "Saving…" : groq ? "Replace key" : "Save key"}
            </button>
            {groqMessage && (
              <small className={groqOk ? "success-text" : "form-error"}>
                {groqMessage}
              </small>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
