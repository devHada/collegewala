import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useStore } from "../store.jsx";
import { INDIA } from "../data.js";

const STREAMS = [
  "Engineering",
  "MBA",
  "Medical",
  "Law",
  "Design",
  "Commerce",
  "Arts",
];
const REASONS = [
  "Admission this year",
  "Admission next year",
  "Just exploring",
  "Helping someone",
];
const STATES = [...new Set(INDIA.map((c) => c.state))].sort();
const ICONS = {
  Engineering: "⚙️",
  MBA: "📈",
  Medical: "🩺",
  Law: "⚖️",
  Design: "🎨",
  Commerce: "💰",
  Arts: "📚",
};
const pick = (on) =>
  `rounded-xl border-2 border-solid px-3 py-4 font-bold cursor-pointer transition hover:-translate-y-0.5 ${on ? "border-orange bg-tint-o text-navy" : "border-slate-200 bg-white text-slate-600"}`;

function Form() {
  const { user, setUser, prefs, setPrefs, setOnboarding } = useStore();
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [f, setF] = useState(
    prefs || { stream: "", course: "", reason: "", budget: 0, state: "" },
  );
  const up = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const courses = [
    ...new Set(
      INDIA.filter((c) => c.stream === f.stream).flatMap((c) => c.courses),
    ),
  ];
  const matches = INDIA.filter(
    (c) =>
      c.stream === f.stream &&
      (!f.budget || (c.fees != null && c.fees <= f.budget)),
  ).length;
  const ready = step === 1 ? f.stream : step === 2 ? f.reason : true;

  useEffect(() => {
    const esc = (e) =>
      e.key === "Escape" && setOnboarding(prefs ? "done" : "skipped");
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [prefs, setOnboarding]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const finish = (status, save) => {
    if (save) {
      setPrefs(f);
      setUser({ ...user, stream: f.stream, prog: f.course, loc: f.state });
    }
    setOnboarding(status);
    nav("/profile");
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center bg-navy-d/60 backdrop-blur-sm sm:p-4">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        role="dialog"
        aria-modal="true"
        aria-label="Your study preferences"
        className="box-border w-full max-w-lg max-h-[92dvh] overflow-y-auto overflow-x-hidden rounded-t-3xl sm:rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-center gap-3">
          <div className="h-2 flex-1 rounded-full bg-tint">
            <div
              className="h-2 rounded-full bg-orange transition-all"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
          <button
            type="button"
            aria-label="Skip"
            onClick={() => finish(prefs ? "done" : "skipped")}
            className="h-9 w-9 rounded-full border-0 bg-tint text-navy cursor-pointer"
          >
            ✕
          </button>
        </div>

        <p className="mb-0 mt-4 text-sm text-slate-500">
          Step {step} of 3
          {f.stream && `: ${matches} ${f.stream} colleges match`}
        </p>

        {step === 1 && (
          <motion.div
            key="s1"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <h2 className="text-2xl text-navy">What do you want to study?</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {STREAMS.map((s) => (
                <button
                  type="button"
                  key={s}
                  className={pick(f.stream === s)}
                  onClick={() => setF((p) => ({ ...p, stream: s, course: "" }))}
                  aria-pressed={f.stream === s}
                >
                  <span aria-hidden className="mb-1 block text-2xl">
                    {ICONS[s]}
                  </span>
                  {s}
                </button>
              ))}
            </div>
            {f.stream && (
              <div className="mt-4 flex flex-wrap gap-2">
                {courses.map((c) => (
                  <button
                    type="button"
                    key={c}
                    className={`${pick(f.course === c)} !py-1.5 text-sm`}
                    onClick={() => up("course", f.course === c ? "" : c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="s2"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <h2 className="text-2xl text-navy">Why are you looking?</h2>
            <div className="grid gap-2">
              {REASONS.map((r) => (
                <button
                  type="button"
                  key={r}
                  className={pick(f.reason === r)}
                  onClick={() => up("reason", r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="s3"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <h2 className="text-2xl text-navy">Preferences (optional)</h2>
            <label className="block font-bold text-navy">
              Max total fees: {f.budget ? `₹${f.budget} lakh` : "Any"}
              <input
                type="range"
                min="0"
                max="45"
                value={f.budget}
                onChange={(e) => up("budget", Number(e.target.value))}
                className="mt-2 w-full accent-orange"
              />
            </label>
            <label className="mt-4 block font-bold text-navy">
              Preferred state
              <select
                value={f.state}
                onChange={(e) => up("state", e.target.value)}
                className="mt-2 w-full rounded-xl border border-solid border-slate-300 bg-white px-4 py-3"
              >
                <option value="">Any state</option>
                {STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </motion.div>
        )}

        <div className="mt-6 flex justify-between gap-3">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
            className="rounded-xl border-0 bg-tint px-5 py-3 font-bold text-navy cursor-pointer disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            disabled={!ready}
            onClick={() =>
              step < 3 ? setStep(step + 1) : finish("done", true)
            }
            className="rounded-xl border-0 bg-orange px-7 py-3 font-bold text-white cursor-pointer disabled:opacity-40"
          >
            {step < 3 ? "Next" : "Show my colleges"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function StreamForm() {
  const { user, onboarding } = useStore();
  return user?.role === "student" && onboarding === "pending" ? <Form /> : null;
}
