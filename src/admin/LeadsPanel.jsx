import React, { useState } from "react";

const KEY = "collegewalle:leads:v1";
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

export default function LeadsPanel() {
  const [leads, setLeads] = useState(read);
  const remove = (i) => {
    if (!window.confirm("Delete this lead?")) return;
    const next = leads.filter((_, n) => n !== i);
    localStorage.setItem(KEY, JSON.stringify(next));
    setLeads(next);
  };
  return (
    <section className="admin-section">
      <div className="section-head">
        <h2>Apply leads</h2>
        <span>{leads.length} in this browser</span>
      </div>
      {!leads.length && <div className="empty-panel">No leads yet.</div>}
      <div className="request-list">
        {leads.map(({ at, ...lead }, i) => (
          <article className="request-card" key={`${at}-${i}`}>
            {Object.entries(lead).map(
              ([k, v]) =>
                v && (
                  <p key={k}>
                    <b>{k}:</b> {v}
                  </p>
                ),
            )}
            <small>{at && new Date(at).toLocaleString()}</small>
            <div className="request-actions">
              <button className="ghost sm" onClick={() => remove(i)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
