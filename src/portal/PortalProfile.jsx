import React, { useState } from "react";

const FIELDS = [
  ["name", "University name", "text"],
  ["city", "City / State", "text"],
  ["site", "Official website", "url"],
  ["stream", "Study area", "text"],
  ["courses", "Featured programmes", "text"],
];
const REQUIRED = ["name", "city", "site"];

export default function PortalProfile({ university, onSave }) {
  const [msg, setMsg] = useState("");
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    try {
      onSave(
        Object.fromEntries(
          FIELDS.map(([k]) => [k, String(data.get(k)).trim()]),
        ),
      );
      setMsg("Profile saved.");
    } catch (x) {
      setMsg(x.message);
    }
  }
  return (
    <section className="admin-section">
      <form onSubmit={submit} onChange={() => setMsg("")}>
        {FIELDS.map(([k, label, type]) => (
          <label key={k}>
            {label}
            <input
              name={k}
              type={type}
              required={REQUIRED.includes(k)}
              defaultValue={university[k]}
            />
          </label>
        ))}
        <button className="btn sm">Save profile</button>
      </form>
      {msg && (
        <p className="dash-note" role="status">
          {msg}
        </p>
      )}
    </section>
  );
}
