import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";
import { INDIA } from "../data.js";
import { openApply } from "./ApplyModal.jsx";

const PRIMARY = [
  ["/", "Home", { end: true }],
  ["/colleges", "Colleges"],
  ["/exams", "Exams"],
  ["/university", "Universities"],
  ["/online-universities", "Online"],
];

const MORE = [
  ["/study-abroad", "Study abroad", { soon: true }],
  ["/about", "About us"],
];

export default function Header() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mSearch, setMSearch] = useState(false);
  const moreRef = useRef(null);
  const nav = useNavigate();
  const { pathname } = useLocation();
  const { user, setUser, compare } = useStore();

  // drawer khula ho to body scroll lock
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  // route badle to sab band
  useEffect(() => {
    setOpen(false);
    setMore(false);
    setSearchOpen(false);
    setMSearch(false);
  }, [pathname]);

  // Esc + More dropdown ke bahar click
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMore(false);
        setSearchOpen(false);
        setMSearch(false);
      }
    };
    const onClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target))
        setMore(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const close = () => setOpen(false);

  const go = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    nav("/colleges?q=" + encodeURIComponent(q));
    setSearchOpen(false);
    setMSearch(false);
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
    setMSearch(false);
    close();
  };

  const type = (e) => {
    setQ(e.target.value);
    setSearchOpen(true);
  };

  const moreActive = MORE.some(([to]) => pathname.startsWith(to));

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

  const linkItem = ([to, label, opt = {}], i) =>
    opt.soon ? (
      <span key={to} className="nav-link nav-soon" aria-disabled="true">
        <small>{String(i + 1).padStart(2, "0")}</small>
        {label} <em>Soon</em>
      </span>
    ) : (
      <NavLink
        key={to}
        to={to}
        end={opt.end}
        className="nav-link"
        onClick={close}
      >
        <small>{String(i + 1).padStart(2, "0")}</small>
        {label}
        <i aria-hidden="true">→</i>
      </NavLink>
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

        {/* desktop search */}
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
        {/* mobile apply */}
        <button
          type="button"
          className="nav-apply-m"
          onClick={() => {
            close();
            setMSearch(false);
            openApply();
          }}
        >
          Apply <span aria-hidden="true">↗</span>
        </button>

        {/* mobile search button */}
        <button
          className={`nav-search-btn ${mSearch ? "on" : ""}`}
          aria-label={mSearch ? "Close search" : "Search colleges"}
          aria-expanded={mSearch}
          onClick={() => {
            setMSearch(!mSearch);
            setOpen(false);
          }}
        >
          {mSearch ? "✕" : "⌕"}
        </button>

        {/* hamburger */}
        <button
          className={`nav-toggle ${open ? "is-open" : ""}`}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="nav-panel"
          onClick={() => {
            setOpen(!open);
            setMSearch(false);
          }}
        >
          <span />
          <span />
        </button>

        <div id="nav-panel" className={`nav-panel ${open ? "open" : ""}`}>
          <div className="drawer-head">
            <b>Menu</b>
            <button
              className="drawer-close"
              aria-label="Close navigation"
              onClick={close}
            >
              ✕
            </button>
          </div>

          <nav className="main-nav" aria-label="Main navigation">
            {PRIMARY.map(linkItem)}

            <div className={`nav-more ${more ? "on" : ""}`} ref={moreRef}>
              <button
                type="button"
                className={`nav-more-btn ${moreActive ? "active" : ""}`}
                aria-expanded={more}
                onClick={() => setMore(!more)}
              >
                More <span aria-hidden="true">▾</span>
              </button>
              <div className="nav-more-menu">
                {MORE.map((l, i) => linkItem(l, i + PRIMARY.length))}
              </div>
            </div>
          </nav>

          <div className="nav-account">
            <NavLink to="/compare" className="nav-compare" onClick={close}>
              Compare {compare.length > 0 && <span>{compare.length}</span>}
            </NavLink>
            {user?.role === "admin" ? (
              <NavLink className="nav-login" to="/admin" onClick={close}>
                Admin panel
              </NavLink>
            ) : (
              <NavLink
                className="nav-login"
                to={user ? "/profile" : "/login"}
                onClick={close}
              >
                {user ? "My account" : "Log in"}
              </NavLink>
            )}
            <button
              type="button"
              className="btn sm nav-apply"
              onClick={() => {
                close();
                openApply();
              }}
            >
              Apply now
            </button>
            {user && (
              <button className="nav-logout" onClick={logout}>
                Log out
              </button>
            )}
          </div>
        </div>
      </div>

      {/* mobile slide-down search */}
      {mSearch && (
        <div className="m-search">
          <form onSubmit={go}>
            <span aria-hidden="true">⌕</span>
            <input
              autoFocus
              value={q}
              onChange={type}
              placeholder="Search colleges, cities, courses"
              aria-label="Search colleges"
            />
            {q && (
              <button type="button" aria-label="Clear" onClick={() => setQ("")}>
                ✕
              </button>
            )}
          </form>
          {term.length > 1 && results(matches.slice(0, 5), "mobile-results")}
        </div>
      )}

      <button
        className={`nav-backdrop ${open ? "show" : ""}`}
        aria-label="Close menu"
        tabIndex={open ? 0 : -1}
        onClick={close}
      />
    </header>
  );
}
