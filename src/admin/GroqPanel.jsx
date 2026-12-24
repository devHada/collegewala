import React, { useState } from "react";
import { readJson } from "../lib/readJson.js";

export default function GroqPanel({ groq, setGroq }) {
  const [groqKey, setGroqKey] = useState("");
  const [groqMessage, setGroqMessage] = useState("");
  const [groqOk, setGroqOk] = useState(false);
  const [savingKey, setSavingKey] = useState(false);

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

  return (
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
  );
}
