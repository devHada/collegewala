import React, { useState } from "react";
import {
  submitUniversityRequest,
  signInUniversity,
} from "../universityRequests.js";
import { useStore } from "../store.jsx";

const REQUEST_FIELDS = ["name", "city", "site", "email", "stream", "courses"];
const STREAMS = [
  "Engineering",
  "MBA",
  "Medical",
  "Law",
  "Design",
  "Commerce",
  "Arts",
];

const readForm = (form, fields) => {
  const f = new FormData(form);
  return Object.fromEntries(
    fields.map((k) => [k, String(f.get(k) || "").trim()]),
  );
};

export default function PortalAuth({ initialMode, onSignIn }) {
  const { setUser } = useStore();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");

  function switchMode(next) {
    setMode(next);
    setError("");
  }

  function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      submitUniversityRequest(readForm(e.currentTarget, REQUEST_FIELDS));
      setSent(true);
    } catch (x) {
      setError(x.message || "Could not save this request in this browser.");
    } finally {
      setBusy(false);
    }
  }

  async function login(e) {
    e.preventDefault();
    setError("");
    try {
      const account = signInUniversity(email, code);
      await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
      setUser(null);
      onSignIn(account);
    } catch (x) {
      setError(x.message);
    }
  }

  // ---------- Request / sign-in ----------
  return (
    <main className="portal-wrap">
      <div className="portal-card university-card">
        <span className="eyebrow">University portal</span>
        <div className="role-tabs">
          <button
            type="button"
            className={mode === "request" ? "selected" : ""}
            onClick={() => switchMode("request")}
          >
            Request a listing
          </button>
          <button
            type="button"
            className={mode === "signin" ? "selected" : ""}
            onClick={() => switchMode("signin")}
          >
            University sign in
          </button>
        </div>

        {mode === "signin" ? (
          <>
            <h1>Manage your university profile.</h1>
            <p>
              Use the email submitted for review and the access code we email
              you after approval, within 24–48 working hours. Check your Spam or
              Junk folder too.
            </p>
            <form className="stack" onSubmit={login}>
              <label>
                University contact email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                />
              </label>
              <label>
                University access code
                <input
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="8-character code"
                  autoCapitalize="characters"
                />
              </label>
              {error && <p className="form-error">{error}</p>}
              <button className="btn">Open university portal</button>
            </form>
          </>
        ) : (
          <>
            <h1>Your campus, represented well.</h1>
            <p>
              Request a verified profile on CollegeWalle. Our review team checks
              the institution and confirms before listing it.
            </p>
            {sent ? (
              <div className="success-note">
                <b>Request received.</b>
                <span>
                  Your request is saved in this browser. After approval, your
                  access code will reach your email within 24–48 working hours.
                  Please check your Spam or Junk folder too, and mark our mail
                  as “Not spam”.
                </span>
              </div>
            ) : (
              <form className="stack" onSubmit={submit}>
                <label>
                  University name
                  <input
                    required
                    name="name"
                    placeholder="Official institution name"
                  />
                </label>
                <label>
                  City / State
                  <input required name="city" placeholder="City, State" />
                </label>
                <label>
                  Official website
                  <input
                    required
                    type="url"
                    name="site"
                    placeholder="https://university.edu"
                  />
                </label>
                <label>
                  Contact email
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="name@university.edu"
                  />
                </label>
                <label>
                  Main study area
                  <select name="stream">
                    {STREAMS.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Featured programme
                  <input
                    name="courses"
                    placeholder="e.g. B.Tech Computer Science"
                  />
                </label>
                {error && <p className="form-error">{error}</p>}
                <button className="btn" disabled={busy}>
                  {busy ? "Saving…" : "Submit for verification"}
                </button>
              </form>
            )}
          </>
        )}

        <div className="review-steps">
          <span>01 · Submit details</span>
          <span>02 · Admin review</span>
          <span>03 · Manage your listing</span>
        </div>
      </div>
    </main>
  );
}
