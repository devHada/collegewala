import React from "react";
import { SECTIONS, toDraft, isDone } from "../admin/pageFields.js";

export default function PortalOverview({ university, onOpen }) {
  const draft = toDraft(university.page);
  const items = [
    [
      "Profile details",
      "profile",
      ["name", "city", "site", "stream", "courses"].every((k) => university[k]),
    ],
    ["Logo", "profile", Boolean(university.logo)],
    ["Campus photos", "photos", Boolean(university.photos?.length)],
    ...SECTIONS.map(([title, fields]) => [
      title,
      "page",
      isDone(fields, draft),
    ]),
  ];
  const done = items.filter((x) => x[2]).length;
  return (
    <section className="admin-section">
      <div className="section-head">
        <h2>Your listing</h2>
        <span>
          {done} of {items.length} started
        </span>
      </div>
      <progress className="listing-progress" value={done} max={items.length} />
      <ul className="dash-check">
        {items.map(([label, tab, ok]) => (
          <li key={label} className={ok ? "done" : ""}>
            {label}
            <button
              type="button"
              className="ghost sm"
              onClick={() => onOpen(tab)}
            >
              {ok ? "Edit" : "Add"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
