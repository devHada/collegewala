import React, { useState } from "react";
import { loadColleges, saveColleges } from "./collegeStore.js";
import CollegeForm from "./CollegeForm.jsx";

export default function CollegesPanel() {
  const [rows, setRows] = useState(loadColleges);
  const [edit, setEdit] = useState(null);
  const [query, setQuery] = useState("");

  const commit = (next) => {
    saveColleges(next);
    setRows(next);
    setEdit(null);
  };
  const save = (c) => {
    if (c.id) return commit(rows.map((r) => (r.id === c.id ? c : r)));
    const id = encodeURIComponent(c.name.trim());
    if (rows.some((r) => r.id === id))
      return window.alert("This college already exists.");
    commit([{ ...c, id }, ...rows]);
  };
  const shown = rows.filter((c) =>
    `${c.name} ${c.city} ${c.stream}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  return (
    <section className="admin-section">
      <div className="section-head">
        <div>
          <h2>Colleges</h2>
          <span>{rows.length} total · refresh the site to see changes</span>
        </div>
        <button className="btn sm" onClick={() => setEdit({})}>
          Add college
        </button>
      </div>
      <div className="request-tools">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search colleges"
          aria-label="Search colleges"
        />
      </div>
      {edit && (
        <CollegeForm
          key={edit.id || "new"}
          college={edit}
          onSave={save}
          onCancel={() => setEdit(null)}
        />
      )}
      <div className="request-list">
        {shown.map((c) => (
          <article className="request-card" key={c.id}>
            <h3>
              {c.name}
              {c.hidden ? " (hidden)" : ""}
            </h3>
            <p>
              {c.city} · {c.stream} · ₹{c.fees} lakh
            </p>
            <div className="request-actions">
              <button className="ghost sm" onClick={() => setEdit(c)}>
                Edit
              </button>
              <button
                className="ghost sm"
                onClick={() =>
                  commit(
                    rows.map((r) =>
                      r.id === c.id ? { ...r, hidden: !r.hidden } : r,
                    ),
                  )
                }
              >
                {c.hidden ? "Show" : "Hide"}
              </button>
              <button
                className="ghost sm"
                onClick={() =>
                  window.confirm(`Delete ${c.name}?`) &&
                  commit(rows.filter((r) => r.id !== c.id))
                }
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
