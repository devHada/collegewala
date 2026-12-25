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
  const toggle = (id) =>
    commit(rows.map((r) => (r.id === id ? { ...r, hidden: !r.hidden } : r)));
  const remove = (c) =>
    window.confirm(`Delete ${c.name}?`) &&
    commit(rows.filter((r) => r.id !== c.id));
  const shown = rows.filter((c) =>
    `${c.name} ${c.city} ${c.stream}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  return (
    <section className="admin-section">
      <div className="dash-toolbar">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, city or stream"
          aria-label="Search colleges"
        />
        <button type="button" className="btn sm" onClick={() => setEdit({})}>
          Add college
        </button>
      </div>
      {edit && (
        <CollegeForm
          key={edit.id || "new"}
          college={edit}
          onSave={save}
          onCancel={() => setEdit(null)}
        />
      )}
      <div className="dash-table">
        <table>
          <thead>
            <tr>
              <th>College</th>
              <th>Stream</th>
              <th>Fees</th>
              <th>Status</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {shown.map((c) => (
              <tr key={c.id}>
                <td>
                  <b>{c.name}</b>
                  <small>{c.city}</small>
                </td>
                <td>{c.stream}</td>
                <td>₹{c.fees} lakh</td>
                <td>
                  <span className={c.hidden ? "pill off" : "pill"}>
                    {c.hidden ? "Hidden" : "Live"}
                  </span>
                </td>
                <td className="row-actions">
                  <button type="button" onClick={() => setEdit(c)}>
                    Edit
                  </button>
                  <button type="button" onClick={() => toggle(c.id)}>
                    {c.hidden ? "Show" : "Hide"}
                  </button>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => remove(c)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="dash-note">
        {shown.length} of {rows.length} colleges. Refresh the site to see
        changes.
      </p>
    </section>
  );
}
