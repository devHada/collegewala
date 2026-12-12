import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useStore } from "../store.jsx";
import { signUp, logIn, signInWithGoogle, resetPassword } from "../lib/auth.js";

const DELAY = Number(import.meta.env.VITE_GATE_DELAY_MS) || 180000;
const SKIP = [
  "/login",
  "/admin",
  "/university",
  "/terms",
  "/privacy",
  "/cookies",
  "/ask-ai",
];
const input =
  "w-full box-border rounded-2xl border-2 border-solid border-transparent bg-tint px-4 py-3.5 text-base text-navy outline-none transition focus:border-orange focus:bg-white";
const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };

export default function LoginGate() {
  const { user, setUser, setOnboarding, gate, setGate } = useStore();
  const { pathname } = useLocation();
  const [mode, setMode] = useState("signup");
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const calm = useReducedMotion();
  const open = gate && !user && !SKIP.includes(pathname);

  // 3 minute ka timer, ek session mein ek hi baar apne aap khulta hai
  useEffect(() => {
    if (
      user ||
      SKIP.includes(pathname) ||
      sessionStorage.getItem("cw_gate_shown")
    )
      return;
    const id = setInterval(() => {
      if (document.hidden) return;
      const t = Number(sessionStorage.getItem("cw_gate_elapsed") || 0) + 1000;
      sessionStorage.setItem("cw_gate_elapsed", t);
      if (t >= DELAY && !document.querySelector(".am-bg")) {
        sessionStorage.setItem("cw_gate_shown", "1");
        setGate(true);
        clearInterval(id);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [user, pathname, setGate]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const esc = (e) => e.key === "Escape" && setGate(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open, setGate]);

  const attempt = async (fn) => {
    setMsg("");
    setBusy(true);
    try {
      setUser(await fn());
      setOnboarding("pending");
      setGate(false);
    } catch (x) {
      setMsg(x.message);
    } finally {
      setBusy(false);
    }
  };
  const forgot = async () => {
    if (!f.email) return setMsg("Enter your email first.");
    try {
      await resetPassword(f.email);
      setMsg("If this email has an account, a reset link is on its way.");
    } catch (x) {
      setMsg(x.message);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="bg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center bg-navy-d/70 backdrop-blur-md sm:p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Log in or sign up"
            initial={calm ? false : { y: 120, scale: 0.94 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 60, scale: 0.96 }}
            transition={{ type: "spring", damping: 24, stiffness: 260 }}
            className="relative grid w-full max-w-3xl max-h-[92dvh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-white shadow-2xl sm:grid-cols-[2fr_3fr]"
          >
            <aside className="relative hidden overflow-hidden bg-navy p-8 text-white sm:flex sm:flex-col sm:justify-end">
              <motion.div
                aria-hidden
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange"
                animate={calm ? {} : { scale: [0.6, 1.05, 1] }}
                transition={{ duration: 0.9, delay: 0.15 }}
              />
              <h2 className="relative m-0 text-3xl leading-tight text-white">
                Find the college that fits you
              </h2>
              <p className="relative mb-0 mt-3 text-white/70">
                Shortlist, compare and see matches for your stream.
              </p>
            </aside>

            <motion.div
              initial={calm ? false : "hidden"}
              animate="show"
              transition={{ staggerChildren: 0.07, delayChildren: 0.12 }}
              className="p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setGate(false)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 h-9 w-9 rounded-full border-0 bg-tint text-navy cursor-pointer transition hover:rotate-90"
              >
                ✕
              </button>
              <motion.h2
                variants={item}
                className="m-0 pr-10 text-2xl text-navy"
              >
                {mode === "signup" ? "Create your account" : "Welcome back"}
              </motion.h2>

              <motion.div
                variants={item}
                className="mt-5 grid grid-cols-2 rounded-full bg-tint p-1"
              >
                {[
                  ["signup", "Sign up"],
                  ["login", "Log in"],
                ].map(([k, l]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setMode(k)}
                    className="relative rounded-full border-0 bg-transparent py-2.5 font-bold text-navy cursor-pointer"
                  >
                    {mode === k && (
                      <motion.span
                        layoutId="tab"
                        className="absolute inset-0 rounded-full bg-white shadow"
                      />
                    )}
                    <span className="relative">{l}</span>
                  </button>
                ))}
              </motion.div>

              <form
                className="mt-5 flex flex-col gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  attempt(() => (mode === "signup" ? signUp(f) : logIn(f)));
                }}
              >
                <AnimatePresence initial={false}>
                  {mode === "signup" && (
                    <motion.div
                      key="name"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="shrink-0 overflow-hidden"
                    >
                      <input
                        className={input}
                        required
                        placeholder="Your name"
                        aria-label="Your name"
                        value={f.name}
                        onChange={set("name")}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
                <motion.input
                  variants={item}
                  className={input}
                  required
                  type="email"
                  placeholder="Email"
                  aria-label="Email"
                  value={f.email}
                  onChange={set("email")}
                />
                <input
                  className={input}
                  required
                  type="password"
                  minLength={6}
                  placeholder="Password (6+ characters)"
                  aria-label="Password"
                  autoComplete={
                    mode === "signup" ? "new-password" : "current-password"
                  }
                  value={f.password}
                  onChange={set("password")}
                />
                {mode === "login" && (
                  <button
                    type="button"
                    onClick={forgot}
                    className="self-end border-0 bg-transparent p-0 text-sm text-navy underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
                {msg && (
                  <p
                    role="alert"
                    className="m-0 rounded-xl bg-tint-o p-3 text-sm text-navy"
                  >
                    {msg}
                  </p>
                )}
                <motion.button
                  disabled={busy}
                  variants={item}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-2xl border-0 bg-orange py-3.5 text-base font-bold text-white cursor-pointer hover:bg-orange-d"
                >
                  {busy
                    ? "Please wait…"
                    : mode === "signup"
                      ? "Sign up"
                      : "Log in"}
                </motion.button>
              </form>

              <motion.button
                variants={item}
                type="button"
                disabled={busy}
                onClick={() => attempt(signInWithGoogle)}
                className="mt-3 w-full rounded-2xl border-2 border-solid border-slate-200 bg-white py-3 font-bold text-navy cursor-pointer hover:border-navy"
              >
                Continue with Google (demo)
              </motion.button>
              <p className="mb-0 mt-3 text-center text-xs text-slate-500">
                Demo account, saved only in this browser.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
