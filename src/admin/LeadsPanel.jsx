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
  if (!leads.length)
    return (
      <div className="empty-panel">
        No leads yet. They appear here when a student uses Apply Now.
      </div>
    );
  return (
    <section className="admin-section">
      <div className="dash-table">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Details</th>
              <th>Received</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {leads
              .map(({ at, name, phone, email, ...rest }, i) => (
                <tr key={`${at}-${i}`}>
                  <td>
                    <b>{name || "No name"}</b>
                    <small>{[phone, email].filter(Boolean).join(", ")}</small>
                  </td>
                  <td>
                    {Object.entries(rest)
                      .filter(([, v]) => v)
                      .map(([k, v]) => (
                        <small key={k}>
                          {k}: {String(v)}
                        </small>
                      ))}
                  </td>
                  <td>{at ? new Date(at).toLocaleString() : "Unknown"}</td>
                  <td className="row-actions">
                    <button
                      type="button"
                      className="danger"
                      onClick={() => remove(i)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
              .reverse()}
          </tbody>
        </table>
      </div>
    </section>
  );
}
