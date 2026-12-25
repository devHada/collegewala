import React from "react";
import { loadColleges } from "./collegeStore.js";

const readLeads = () => {
  try {
    return JSON.parse(localStorage.getItem("collegewalle:leads:v1")) || [];
  } catch {
    return [];
  }
};

export default function AdminOverview({ list, groq, onOpen }) {
  const leads = readLeads();
  const colleges = loadColleges();
  const pending = list.filter((x) => x.status === "Pending review");
  const hidden = colleges.filter((c) => c.hidden).length;
  const stats = [
    ["Colleges live", colleges.length - hidden, "colleges"],
    ["Apply leads", leads.length, "leads"],
    ["Pending approvals", pending.length, "requests"],
    ["AI assistant", groq ? "On" : "Off", "settings"],
  ];
  const boxes = [
    [
      "Waiting for approval",
      "requests",
      "No university is waiting.",
      pending.slice(0, 5).map((x) => [x.name, x.city]),
    ],
    [
      "Latest leads",
      "leads",
      "Leads from Apply Now will show here.",
      leads
        .slice(-5)
        .reverse()
        .map((x) => [x.name || x.email || "Lead", x.phone || x.course]),
    ],
  ];
  return (
    <>
      <section className="dash-stats">
        {stats.map(([label, value, to]) => (
          <button type="button" key={label} onClick={() => onOpen(to)}>
            <b>{value}</b>
            <small>{label}</small>
          </button>
        ))}
      </section>
      <div className="dash-cols">
        {boxes.map(([title, to, empty, rows]) => (
          <section className="admin-section" key={title}>
            <div className="section-head">
              <h2>{title}</h2>
              <button
                type="button"
                className="ghost sm"
                onClick={() => onOpen(to)}
              >
                View all
              </button>
            </div>
            {rows.length ? (
              <ul className="dash-check">
                {rows.map(([a, b], i) => (
                  <li key={i}>
                    {a}
                    <small>{b}</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="dash-note">{empty}</p>
            )}
          </section>
        ))}
      </div>
      <p className="dash-note">
        Demo mode: data is stored in this browser only.
      </p>
    </>
  );
}
