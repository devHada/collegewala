// src/pages/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";
import { signOutUniversity } from "../universityRequests.js";
import { signUp, logIn, signInWithGoogle, resetPassword } from "../lib/auth.js";
import { readJson } from "../lib/readJson.js";

export default function Login() {
  const { setUser, setOnboarding } = useStore();
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  const isStudent = role === "student";
  const isSignup = isStudent && mode === "signup";

  async function submit(e) {
    e.preventDefault();
    setMsg("");

    if (isSignup && password !== confirm) {
      setMsg("Passwords do not match.");
      return;
    }
    if (isStudent && password.length < 6) {
      setMsg("Use at least 6 characters.");
      return;
    }

    // Admin: verified on the server
    if (role === "admin") {
      setBusy(true);
      try {
        signOutUniversity();
        const r = await fetch("/api/admin/login", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const d = await readJson(r);
        if (!r.ok) throw Error(d.error || "Unable to sign in.");
        setUser({ role: "admin", email: d.email });
        navigate("/admin");
      } catch (x) {
        setMsg(x.message);
      } finally {
        setBusy(false);
      }
      return;
    }

    await student(() =>
      isSignup ? signUp({ name, email, password }) : logIn({ email, password }),
    );
  }

  async function student(fn) {
    setMsg("");
    setBusy(true);
    try {
      const u = await fn();
      await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
      signOutUniversity();
      setUser(u);
      setOnboarding("pending");
      navigate("/");
    } catch (x) {
      setMsg(x.message);
    } finally {
      setBusy(false);
    }
  }

  async function forgot() {
    if (!email) return setMsg("Enter your email first.");
    try {
      await resetPassword(email);
      setMsg("If this email has an account, a reset link is on its way.");
    } catch (x) {
      setMsg(x.message);
    }
  }

  function chooseRole(next) {
    setRole(next);
    setMode("login");
    setMsg("");
  }
  function chooseMode(next) {
    setMode(next);
    setMsg("");
  }

  return (
    <main className="auth-page">
      <div className="auth-art">
        <Link to="/" className="auth-brand">
          <img src="/collegewalle-logo.svg" alt="CollegeWalle" />
        </Link>
        <div className="auth-art-copy">
          <span className="eyebrow">A clearer way forward</span>
          <h2>
            Find your place.
            <br />
            Make your next move.
          </h2>
          <p>
            Explore colleges, compare paths and get thoughtful guidance for what
            comes next.
          </p>
          <div className="auth-proof">
            <span>✳</span>
            <div>
              <b>Made for your next chapter</b>
              <small>College discovery, without the overwhelm.</small>
            </div>
          </div>
        </div>
        <span className="auth-orbit orbit-one" />
        <span className="auth-orbit orbit-two" />
      </div>

      <section className="auth-side">
        <div className="auth-top">
          <span>Already exploring?</span>
          <Link to="/colleges">Browse colleges ↗</Link>
        </div>

        <div className="auth-card">
          <div className="auth-card-heading">
            <span className="eyebrow">
              {isStudent
                ? "COLLEGEWALLE · STUDENT ACCESS"
                : "COLLEGEWALLE · ADMIN ACCESS"}
            </span>
            <h1>
              {!isStudent
                ? "Welcome back, admin."
                : isSignup
                  ? "Create your account."
                  : "Good to see you."}
            </h1>
            <p>
              {!isStudent
                ? "Sign in to manage university requests and site settings."
                : isSignup
                  ? "Save colleges and keep your shortlist in one place."
                  : "Sign in to pick up where your college search left off."}
            </p>
          </div>

          <div className="auth-role-switch">
            <button
              type="button"
              className={isStudent ? "active" : ""}
              onClick={() => chooseRole("student")}
            >
              <span>♙</span> Student
            </button>
            <button
              type="button"
              className={!isStudent ? "active" : ""}
              onClick={() => chooseRole("admin")}
            >
              <span>⌘</span> Admin
            </button>
          </div>

          {isStudent && (
            <div className="auth-mode-switch">
              <button
                type="button"
                className={mode === "login" ? "active" : ""}
                onClick={() => chooseMode("login")}
              >
                Log in
              </button>
              <button
                type="button"
                className={mode === "signup" ? "active" : ""}
                onClick={() => chooseMode("signup")}
              >
                Create account
              </button>
            </div>
          )}

          <form className="auth-form" onSubmit={submit}>
            {isSignup && (
              <label>
                Your name
                <input
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aanya Sharma"
                />
              </label>
            )}
            <label>
              Email address
              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Password
              <span className="auth-password">
                <input
                  type={show ? "text" : "password"}
                  required
                  minLength={6}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                />
                <button type="button" onClick={() => setShow(!show)}>
                  {show ? "Hide" : "Show"}
                </button>
              </span>
            </label>
            {isSignup && (
              <label>
                Confirm password
                <input
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Enter it once more"
                />
              </label>
            )}
            {msg && (
              <p className="auth-error" role="alert">
                {msg}
              </p>
            )}
            <button className="auth-submit" disabled={busy}>
              {busy
                ? "Signing you in…"
                : !isStudent
                  ? "Sign in to admin"
                  : isSignup
                    ? "Create student account"
                    : "Sign in"}
              <span>→</span>
            </button>
          </form>

          {isStudent && (
            <p className="auth-admin-link">
              <button
                type="button"
                disabled={busy}
                onClick={() => student(signInWithGoogle)}
              >
                Continue with Google (demo)
              </button>
              {!isSignup && (
                <>
                  {" · "}
                  <button type="button" onClick={forgot}>
                    Forgot password?
                  </button>
                </>
              )}
            </p>
          )}

          <div className="auth-footnote">
            <span className="auth-lock">⌑</span>
            {isStudent
              ? "Demo account, saved only in this browser."
              : "Administrator credentials are checked securely on the server."}
          </div>

          {isStudent && (
            <p className="auth-admin-link">
              Managing CollegeWalle?{" "}
              <button type="button" onClick={() => chooseRole("admin")}>
                Go to admin sign in
              </button>
            </p>
          )}
        </div>

        <div className="auth-legal">
          By continuing, you agree to use CollegeWalle as a college discovery
          guide. <Link to="/">Back to home</Link>
        </div>
      </section>
    </main>
  );
}
