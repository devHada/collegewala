import React from "react";

export default function DashboardShell({
  title,
  subtitle,
  logo,
  tabs,
  active,
  onTab,
  onLogout,
  children,
}) {
  return (
    <main className="dash">
      <aside className="dash-side">
        <div className="dash-brand">
          {logo && <img className="dash-logo" src={logo} alt="" />}
          <b>{title}</b>
          <small>{subtitle}</small>
        </div>
        <nav aria-label={title}>
          {tabs.map(([id, label, count]) => (
            <button
              key={id}
              type="button"
              className={id === active ? "on" : ""}
              aria-current={id === active ? "page" : undefined}
              onClick={() => onTab(id)}
            >
              {label}
              {count > 0 && <em>{count}</em>}
            </button>
          ))}
        </nav>
        {onLogout && (
          <button type="button" className="dash-out" onClick={onLogout}>
            Sign out
          </button>
        )}
      </aside>
      <div className="dash-body">
        <h1>{tabs.find(([id]) => id === active)?.[1]}</h1>
        {children}
      </div>
    </main>
  );
}
