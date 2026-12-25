import React, { useEffect, useState } from "react";
import { SECTIONS, toDraft, toPage, isDone } from "./pageFields.js";
import RowList from "../portal/RowList.jsx";

const LISTS = {
  courses: [
    "Add course",
    [
      ["n", "Course", "B.Tech CSE"],
      ["dur", "Duration", "4 years"],
      ["el", "Eligibility", "12th PCM"],
      ["fee", "Fee (₹ lakh)", "8"],
    ],
  ],
  faqs: [
    "Add question",
    [
      ["q", "Question", "Is hostel available?"],
      ["a", "Answer", "Yes, separate hostels"],
    ],
  ],
};

export default function PageEditor({ page, onSave }) {
  const [draft, setDraft] = useState(() => toDraft(page));
  const [open, setOpen] = useState(SECTIONS[0][0]);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (key, value) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setDirty(true);
    setMsg("");
  };
  function submit(e) {
    e.preventDefault();
    try {
      onSave(toPage(draft));
      setDirty(false);
      setMsg("Saved. Refresh the site to see it on your college page.");
    } catch (err) {
      setMsg(err.message);
    }
  }
  const fields = SECTIONS.find(([title]) => title === open)[1];

  return (
    <form className="page-editor" onSubmit={submit} noValidate>
      <div className="section-tabs">
        {SECTIONS.map(([title, f]) => (
          <button
            type="button"
            key={title}
            className={title === open ? "on" : ""}
            onClick={() => setOpen(title)}
          >
            {title}
            {isDone(f, draft) && <span aria-label="filled">✓</span>}
          </button>
        ))}
      </div>
      <section className="admin-section editor-grid">
        {fields.map(([key, label, type, placeholder]) =>
          LISTS[type] ? (
            <RowList
              key={key}
              rows={draft[key]}
              addLabel={LISTS[type][0]}
              columns={LISTS[type][1]}
              onChange={(v) => set(key, v)}
            />
          ) : (
            <label
              key={key}
              className={type === "area" || type === "lines" ? "wide" : ""}
            >
              {label}
              {type === "area" || type === "lines" ? (
                <textarea
                  rows={5}
                  value={draft[key]}
                  placeholder={placeholder}
                  onChange={(e) => set(key, e.target.value)}
                />
              ) : (
                <input
                  type={type}
                  step="any"
                  value={draft[key]}
                  placeholder={placeholder}
                  onChange={(e) => set(key, e.target.value)}
                />
              )}
            </label>
          ),
        )}
      </section>
      <div className="page-save">
        <button className="btn">Save page</button>
        <span role="status">
          {msg ||
            (dirty
              ? "You have unsaved changes."
              : "Empty fields keep the default text.")}
        </span>
      </div>
    </form>
  );
}
