import React from "react";

const readLeads = () => {
  try {
    return JSON.parse(localStorage.getItem("collegewalle:leads:v1")) || [];
  } catch {
    return [];
  }
};

export default function AdminOverview({ list, groq, onOpen }) {
  const leads = readLeads();
  const pending = list.filter((x) => x.status === "Pending review");
  const stats = [
    ["Pending review", pending.length, "requests"],
    ["Approved universities", list.length - pending.length, "requests"],
    ["Apply leads", leads.length, "leads"],
    ["AI assistant", groq ? "Connected" : "Setup needed", "settings"],
  ];
  const boxes = [
    [
      "Waiting for approval",
      "requests",
      pending.slice(0, 5).map((x) => [x.name, x.city]),
    ],
    [
      "Latest leads",
      "leads",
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
            <small>{label}</small>
            <b>{value}</b>
          </button>
        ))}
      </section>
      <div className="dash-cols">
        {boxes.map(([title, to, rows]) => (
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
            <ul className="dash-check">
              {rows.map(([a, b], i) => (
                <li key={i}>
                  {a}
                  <small>{b}</small>
                </li>
              ))}
            </ul>
            {!rows.length && <p className="dash-note">Nothing here yet.</p>}
          </section>
        ))}
      </div>
      <p className="dash-note">
        Demo mode: data is stored in this browser only.
      </p>
    </>
  );
}
