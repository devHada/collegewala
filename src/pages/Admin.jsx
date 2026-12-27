// src/pages/Admin.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../store.jsx";
import {
  approveUniversityRequest,
  generateUniversityPortalCode,
  getUniversityRequests,
} from "../universityRequests.js";
import { readJson } from "../lib/readJson.js";
import DashboardShell from "../admin/DashboardShell.jsx";
import RequestsPanel from "../admin/RequestsPanel.jsx";
import AdminOverview from "../admin/AdminOverview.jsx";
import GroqPanel from "../admin/GroqPanel.jsx";
import CollegesPanel from "../admin/CollegesPanel.jsx";
import LeadsPanel from "../admin/LeadsPanel.jsx";
import { usePortalMail } from "../admin/usePortalMail.js";

export default function Admin() {
  const { user, setUser } = useStore();
  const [tab, setTab] = useState("overview");

  const [list, setList] = useState([]);
  const [authorized, setAuthorized] = useState(null);
  const [groq, setGroq] = useState(false);
  const [listError, setListError] = useState("");

  const { mail, sendCode } = usePortalMail(loadRequests);

  function loadRequests() {
    setListError("");
    try {
      setList(getUniversityRequests());
    } catch (e) {
      setListError(e.message);
    }
  }

  // Server-side session check (cookie) + Groq status
  useEffect(() => {
    let live = true;
    Promise.all([fetch("/api/admin/check"), fetch("/api/status")])
      .then(async ([a, s]) => {
        if (!a.ok) {
          if (live) setAuthorized(false);
          return;
        }
        const status = await readJson(s);
        if (!live) return;
        setGroq(status.groqConfigured);
        setAuthorized(true);
      })
      .catch(() => live && setAuthorized(false));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (authorized) loadRequests();
  }, [authorized]);

  if (authorized === null)
    return (
      <main className="admin-page">
        <p>Checking administrator session…</p>
      </main>
    );

  if (!authorized || user?.role !== "admin") {
    return (
      <main className="portal-wrap">
        <div className="portal-card">
          <h1>Administrator sign in required</h1>
          <p>
            Use your server configured email and password to open this
            dashboard.
          </p>
          <Link className="btn" to="/login">
            Go to login
          </Link>
        </div>
      </main>
    );
  }

  // Approve ya code generate hote hi email chala jata hai
  function updateAndMail(action, id) {
    try {
      const rows = action(id);
      setList(rows);
      const row = rows.find((x) => String(x.id) === String(id));
      if (row?.portalCode) sendCode(row);
    } catch (e) {
      setListError(e.message);
    }
  }
  const approve = (id) => updateAndMail(approveUniversityRequest, id);
  const issuePortalCode = (id) =>
    updateAndMail(generateUniversityPortalCode, id);

  const pending = list.filter((x) => x.status === "Pending review").length;
  const approved = list.length - pending;
  const tabs = [
    ["overview", "Overview"],
    ["requests", "Universities", pending],
    ["colleges", "Colleges"],
    ["leads", "Leads"],
    ["settings", "AI settings"],
  ];
  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    setUser(null);
  };

  return (
    <DashboardShell
      title="CollegeWalle Admin"
      subtitle={user.email}
      tabs={tabs}
      active={tab}
      onTab={setTab}
      onLogout={logout}
    >
      {tab === "overview" && (
        <AdminOverview list={list} groq={groq} onOpen={setTab} />
      )}
      {tab === "requests" && (
        <RequestsPanel
          list={list}
          listError={listError}
          approve={approve}
          issuePortalCode={issuePortalCode}
          mail={mail}
          sendCode={sendCode}
        />
      )}
      {tab === "colleges" && <CollegesPanel />}
      {tab === "leads" && <LeadsPanel />}
      {tab === "settings" && <GroqPanel groq={groq} setGroq={setGroq} />}
    </DashboardShell>
  );
}
