// src/pages/UniversityPortal.jsx
import React, { useState } from "react";
import DashboardShell from "../admin/DashboardShell.jsx";
import PageEditor from "../admin/PageEditor.jsx";
import { useStore } from "../store.jsx";
import {
  submitUniversityRequest,
  signInUniversity,
  getUniversitySession,
  updateUniversityRequest,
  signOutUniversity,
} from "../universityRequests.js";
import { compressDemoImage } from "../lib/compressImage.js";

const MAX_PHOTOS = 4;
const REQUEST_FIELDS = ["name", "city", "site", "email", "stream", "courses"];
const PROFILE_FIELDS = ["name", "city", "site", "stream", "courses"];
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

export default function UniversityPortal() {
  const { setUser } = useStore();

  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState("request");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [university, setUniversity] = useState(() => getUniversitySession());
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState("overview");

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
      setUniversity(account);
    } catch (x) {
      setError(x.message);
    }
  }

  function saveProfile(e) {
    e.preventDefault();
    setError("");
    try {
      setUniversity(
        updateUniversityRequest(
          university.id,
          readForm(e.currentTarget, PROFILE_FIELDS),
        ),
      );
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (x) {
      setError(x.message);
    }
  }

  async function addPhotos(e) {
    const files = [...(e.target.files || [])];
    e.target.value = "";
    if (!files.length) return;
    const current = university.photos || [];
    if (current.length + files.length > MAX_PHOTOS) {
      setError(
        `Demo portal allows up to ${MAX_PHOTOS} photos. Remove one before adding more.`,
      );
      return;
    }
    try {
      const photos = await Promise.all(files.map(compressDemoImage));
      setUniversity(
        updateUniversityRequest(university.id, {
          photos: [...current, ...photos],
        }),
      );
      setError("");
    } catch (x) {
      setError(x.message);
    }
  }

  function removePhoto(index) {
    try {
      setUniversity(
        updateUniversityRequest(university.id, {
          photos: (university.photos || []).filter((_, i) => i !== index),
        }),
      );
    } catch (x) {
      setError(x.message);
    }
  }

  async function logout() {
    signOutUniversity();
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    setUser(null);
    setUniversity(null);
    setCode("");
    setError("");
    setMode("signin");
  }

  // ---------- Signed-in dashboard ----------
  if (university) {
    const photos = university.photos || [];
    return (
      <DashboardShell
        title={university.name}
        subtitle="University portal"
        tabs={[
          ["overview", "Overview"],
          ["profile", "Profile"],
          ["page", "College page"],
          ["photos", "Campus photos"],
        ]}
        active={tab}
        onTab={setTab}
        onLogout={logout}
      >
        {error && <p className="form-error">{error}</p>}

        {tab === "overview" && (
          <section className="admin-section">
            <h2>Listing checklist</h2>
            <ul className="dash-check">
              {[
                ["Name", university.name],
                ["City", university.city],
                ["Website", university.site],
                ["Study area", university.stream],
                ["Programmes", university.courses],
                ["Campus photos", university.photos?.length],
              ].map(([label, done]) => (
                <li key={label} className={done ? "done" : ""}>
                  {label}
                  <span>{done ? "Added" : "Missing"}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="btn sm"
              onClick={() => setTab("profile")}
            >
              Edit profile
            </button>
          </section>
        )}

        {tab === "page" && (
          <PageEditor
            page={university.page}
            onSave={(page) =>
              setUniversity(updateUniversityRequest(university.id, { page }))
            }
          />
        )}

        {tab === "profile" && (
          <section className="admin-section">
            <div className="section-head">
              <h2>Profile details</h2>
              <span>{saved ? "Saved ✓" : "Approved listing"}</span>
            </div>
            {/* key forces inputs to reset if the profile changes underneath */}
            <form
              key={university.id}
              className="stack university-edit"
              onSubmit={saveProfile}
            >
              <label>
                University name
                <input name="name" required defaultValue={university.name} />
              </label>
              <label>
                City / State
                <input name="city" required defaultValue={university.city} />
              </label>
              <label>
                Official website
                <input
                  name="site"
                  required
                  type="url"
                  defaultValue={university.site}
                />
              </label>
              <label>
                Study area
                <input name="stream" defaultValue={university.stream} />
              </label>
              <label>
                Featured programmes
                <input name="courses" defaultValue={university.courses} />
              </label>
              <button className="btn">Save profile changes</button>
            </form>
          </section>
        )}

        {tab === "photos" && (
          <section className="admin-section">
            <div className="section-head">
              <div>
                <h2>Campus photos</h2>
                <span>
                  Demo uploads · up to {MAX_PHOTOS} images · stored in this
                  browser
                </span>
              </div>
              <label className="btn sm photo-upload">
                Add photos
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={addPhotos}
                  disabled={photos.length >= MAX_PHOTOS}
                />
              </label>
            </div>
            {!photos.length ? (
              <div className="empty-panel">
                No demo photos yet. Add a few campus images to preview the
                listing.
              </div>
            ) : (
              <div className="university-photo-grid">
                {photos.map((photo, i) => (
                  <article key={`${photo.name}-${i}`}>
                    <img
                      src={photo.src}
                      alt={photo.name || "University campus"}
                    />
                    <button className="ghost sm" onClick={() => removePhoto(i)}>
                      Remove
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </DashboardShell>
    );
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
              Use the email submitted for review and the access code shown in
              the Admin panel after approval.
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
                  Your request is saved in this browser. Once approved, the
                  Admin panel will show an access code for the University
                  portal.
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
