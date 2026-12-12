import React, { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";
import { INDIA } from "../data.js";
import { details } from "../detail.js";
import ProfileCard from "../components/ProfileCard.jsx";
import Photo from "../components/Photo.jsx";

const btn =
  "inline-block rounded-xl border-0 px-5 py-3 font-bold no-underline cursor-pointer";

export default function Profile() {
  const { user, setUser, prefs, setOnboarding, compare, toggle } = useStore();
  const nav = useNavigate();
  const [hint, setHint] = useState("");
  if (user?.role !== "student") return <Navigate to="/login" replace />;

  const list = prefs
    ? INDIA.filter(
        (c) =>
          c.stream === prefs.stream &&
          (!prefs.budget || (c.fees != null && c.fees <= prefs.budget)),
      ).sort(
        (a, b) =>
          Number(b.state === prefs.state) - Number(a.state === prefs.state) ||
          Number(b.courses.includes(prefs.course)) -
            Number(a.courses.includes(prefs.course)),
      )
    : [];
  const exam = prefs && details({ stream: prefs.stream, courses: [] }).exam;

  const edit = () => setOnboarding("pending");
  const chips = prefs
    ? [
        ["Stream", prefs.stream],
        ["Course", prefs.course || "Any"],
        ["Budget", prefs.budget ? `Up to ₹${prefs.budget} lakh` : "Any"],
        ["State", prefs.state || "Any"],
      ]
    : [];

  const side =
    "block rounded-xl px-3 py-2.5 font-bold text-navy no-underline hover:bg-tint";

  return (
    <MotionConfig reducedMotion="user">
      <main className="mx-auto box-border grid w-full max-w-6xl items-start gap-8 px-4 py-8 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-3xl border border-solid border-slate-200 bg-white p-6 lg:sticky lg:top-24">
          <ProfileCard key={user.email} />

          {prefs && (
            <dl className="mb-0 mt-6">
              {chips.map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between gap-3 border-0 border-t border-solid border-slate-100 py-3 text-sm"
                >
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="m-0 text-right font-bold text-navy">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <button
            className={`${btn} mt-3 w-full bg-orange text-white`}
            onClick={edit}
          >
            {prefs ? "Edit preferences" : "Add preferences"}
          </button>

          <nav className="mt-4 flex flex-col">
            <Link
              className={side}
              to="/compare"
              onClick={(e) => {
                if (compare.length < 2) {
                  e.preventDefault();
                  setHint("Add at least 2 colleges with the Compare button.");
                }
              }}
            >
              Compare colleges ({compare.length})
            </Link>
            {hint && compare.length < 2 && (
              <p role="status" className="m-0 px-3 text-sm text-orange-d">
                {hint}
              </p>
            )}
            <Link className={side} to="/exams">
              Entrance exams
            </Link>
            <Link
              className={side}
              to={`/ask-ai${prefs ? `?q=${encodeURIComponent(`How do I choose a college for ${prefs.stream}?`)}` : ""}`}
            >
              Ask AI
            </Link>
            <button
              className="rounded-xl border-0 bg-transparent px-3 py-2.5 text-left font-bold text-slate-500 cursor-pointer hover:bg-tint"
              onClick={() => {
                setUser(null);
                nav("/");
              }}
            >
              Log out
            </button>
          </nav>
        </aside>

        {!prefs ? (
          <section className="rounded-3xl bg-tint px-6 py-16 text-center">
            <h2 className="m-0 text-2xl text-navy">
              Tell us what you want to study
            </h2>
            <p className="text-slate-600">
              Three short steps, then your matches appear here.
            </p>
            <button className={`${btn} bg-orange text-white`} onClick={edit}>
              Fill the form
            </button>
          </section>
        ) : (
          <section className="min-w-0">
            <h2 className="m-0 text-3xl text-navy">
              Your {prefs.stream} matches
            </h2>
            <p className="mt-2 text-slate-500">
              {list.length} {list.length === 1 ? "college" : "colleges"}. Common
              exam: {exam}
            </p>
            <div className="mt-6 flex flex-col gap-4">
              {list.map((c, i) => {
                const picked = compare.some((x) => x.id === c.id);
                return (
                  <motion.article
                    key={c.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i, 5) * 0.05 }}
                    className="flex flex-col gap-4 rounded-3xl border border-solid border-slate-200 bg-white p-3 transition-shadow hover:shadow-xl sm:flex-row sm:items-center"
                  >
                    <div className="h-44 shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-40 [&_img]:h-full [&_img]:w-full [&_img]:object-cover">
                      <Photo c={c} />
                    </div>
                    <div className="min-w-0 flex-1 px-2 sm:px-0">
                      <h3 className="m-0 text-lg text-navy">{c.name}</h3>
                      <p className="m-0 text-sm text-slate-500">
                        {c.city}, {c.state}
                      </p>
                      <p className="m-0 mt-2 text-sm text-slate-600">
                        <b className="text-navy">₹{c.fees} L</b> approx. fees
                      </p>
                    </div>
                    <div className="flex gap-2 sm:flex-col sm:pr-2">
                      <Link
                        to={`/college/${c.id}`}
                        className={`${btn} flex-1 bg-navy text-center text-white`}
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        aria-pressed={picked}
                        onClick={() => toggle(c)}
                        className={`${btn} flex-1 ${picked ? "bg-orange text-white" : "bg-tint text-navy"}`}
                      >
                        {picked ? "Added" : "Compare"}
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
            {!list.length && (
              <p>No college in this budget. Edit preferences and raise it.</p>
            )}
            <small className="mt-6 block text-slate-500">
              Fees are indicative sample data. Check the official website.
            </small>
          </section>
        )}
      </main>
    </MotionConfig>
  );
}
