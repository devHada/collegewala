import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";
import { INDIA } from "../data.js";
import { openApply } from "./ApplyModal.jsx";

const LINKS = [
  ["/", "Home", { end: true }],
  ["/colleges", "Colleges"],
  ["/exams", "Exams"],
  ["/study-abroad", "Study abroad", { soon: true }],
  ["/online-universities", "Online universities"],
  ["/university", "Universities"],
  ["/about", "About"],
];

export default function Header() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const nav = useNavigate();
  const { pathname } = useLocation();
  const { user, setUser, compare } = useStore();

  // body scroll lock
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  // route badle to menu + search band
  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Esc se sab band
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);
  const go = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    nav("/colleges?q=" + encodeURIComponent(q));
    setSearchOpen(false);
    close();
  };
  const term = q.trim().toLowerCase();
  const matches =
    term.length > 1
      ? INDIA.filter((c) =>
          `${c.name} ${c.city} ${c.state} ${c.stream} ${(c.courses || []).join(" ")}`
            .toLowerCase()
            .includes(term),
        ).slice(0, 6)
      : [];
  const logout = () => {
    if (user?.role === "admin") fetch("/api/admin/logout", { method: "POST" });
    setUser(null);
    close();
    nav("/");
  };
  const pickResult = () => {
    setQ("");
    setSearchOpen(false);
    close();
  };
  const type = (e) => {
    setQ(e.target.value);
    setSearchOpen(true);
  };
  const results = (list, extra = "") => (
    <div className={`nav-results ${extra}`}>
      {list.map((c) => (
        <Link to={`/college/${c.id}`} key={c.id} onClick={pickResult}>
          <span className="nav-result-icon">
            {c.short?.slice(0, 2) || "CW"}
          </span>
          <span>
            <b>{c.name}</b>
            <small>
              {c.city}, {c.state} · {c.stream}
            </small>
          </span>
          <i>↗</i>
        </Link>
      ))}
      {!list.length && <p>No quick matches.</p>}
      <Link
        className="nav-results-all"
        to={`/colleges?q=${encodeURIComponent(q)}`}
        onClick={pickResult}
      >
        See all results for “{q}” <span>→</span>
      </Link>
    </div>
  );

  return (
    <header className="hd">
      <div className="row nav-row">
        <Link
          to="/"
          className="logo"
          aria-label="CollegeWalle home"
          onClick={close}
        >
          <img src="/collegewalle-logo.svg" alt="CollegeWalle" />
        </Link>

        <div className="nav-search-wrap">
          <form onSubmit={go} className="sf nav-search">
            <span aria-hidden="true">⌕</span>
            <input
              value={q}
              onFocus={() => setSearchOpen(true)}
              onChange={type}
              placeholder="Search colleges, cities, courses"
              aria-label="Search colleges"
            />
            <kbd>↵</kbd>
          </form>
          {searchOpen && term.length > 1 && (
            <>
              <button
                className="search-dismiss"
                aria-label="Close search suggestions"
                onClick={() => setSearchOpen(false)}
              />
              {results(matches)}
            </>
          )}
        </div>

        <button
          className={`nav-toggle ${open ? "is-open" : ""}`}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="nav-panel"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div id="nav-panel" className={`nav-panel ${open ? "open" : ""}`}>
          {/* mobile search — drawer me sabse upar */}
          <div className="nav-mobile-search">
            <form onSubmit={go}>
              <input
                value={q}
                onFocus={() => setSearchOpen(true)}
                onChange={type}
                placeholder="Search colleges and courses"
                aria-label="Search colleges"
              />
              <button aria-label="Search">⌕</button>
            </form>
            {searchOpen &&
              term.length > 1 &&
              results(matches.slice(0, 4), "mobile-results")}
          </div>

          <nav className="main-nav" aria-label="Main navigation">
            {LINKS.map(([to, label, opt = {}]) =>
              opt.soon ? (
                <span
                  key={to}
                  className="nav-soon"
                  aria-disabled="true"
                  title="Coming soon"
                >
                  {label} <em>Soon</em>
                </span>
              ) : (
                <NavLink key={to} to={to} end={opt.end} onClick={close}>
                  {label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="nav-account">
            <button
              type="button"
              className="btn sm"
              onClick={() => {
                close();
                openApply();
              }}
            >
              Apply
            </button>
            <NavLink to="/compare" className="nav-compare" onClick={close}>
              Compare <span>{compare.length}</span>
            </NavLink>
            {user?.role === "admin" ? (
              <NavLink className="nav-login" to="/admin" onClick={close}>
                Admin panel
              </NavLink>
            ) : (
              <NavLink className="nav-login" to="/login" onClick={close}>
                {user ? "My account" : "Log in"}{" "}
                <span aria-hidden="true">↗</span>
              </NavLink>
            )}
            {user && (
              <button className="nav-logout" onClick={logout}>
                Log out
              </button>
            )}
          </div>
        </div>
      </div>

      {open && (
        <button
          className="nav-backdrop"
          aria-label="Close menu"
          onClick={close}
        />
      )}
    </header>
  );
}
