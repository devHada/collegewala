import React, { useState } from "react";
import { GROUPS, parse, format } from "./pageFields.js";

export default function PageEditor({ page = {}, onSave }) {
  const [msg, setMsg] = useState("");
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const next = {};
    Object.values(GROUPS)
      .flat()
      .forEach(([k]) => (next[k] = parse(k, data.get(k) || "")));
    try {
      onSave(next);
      setMsg("Saved. Refresh the site to see it on your college page.");
    } catch (err) {
      setMsg(err.message);
    }
  }
  return (
    <form className="page-editor" onSubmit={submit} onChange={() => setMsg("")}>
      {Object.entries(GROUPS).map(([title, fields], i) => (
        <details className="admin-section" key={title} open={i === 0}>
          <summary>{title}</summary>
          {fields.map(([k, label, hint, rows]) => (
            <label key={k}>
              {label}
              {hint && <small>{hint}</small>}
              <textarea
                name={k}
                rows={rows}
                defaultValue={format(k, page[k])}
              />
            </label>
          ))}
        </details>
      ))}
      <div className="page-save">
        <button className="btn">Save page</button>
        <span role="status">
          {msg || "Empty fields keep the default text."}
        </span>
      </div>
    </form>
  );
}
