import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useStore } from "../store.jsx";
import Photo, { Logo } from "./Photo.jsx";
import { details } from "../detail.js";

const MOBILE = "(max-width: 640px)";

function useMobile() {
  const [m, setM] = useState(
    () => typeof window !== "undefined" && window.matchMedia(MOBILE).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const h = (e) => setM(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);
  return m;
}

export default function CollegeCard({ c, match, i = 0, v }) {
  const { compare, toggle } = useStore();
  const mobile = useMobile();
  const d = details(c);
  const exam = d.exam.split(" / ")[0];
  const picked = !!compare.find((x) => x.id === c.id);

  // Small square card: only on mobile, only where Home asks for it (v)
  if (v && mobile) {
    return (
      <motion.div
        className="cs"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: (i % 4) * 0.05 }}
      >
        <div className="cs-ph">
          <Link
            to={`/college/${c.id}`}
            className="cs-photo"
            aria-label={`Open ${c.name}`}
          >
            <Photo c={c} />
            <span className="cs-logo">
              <Logo c={c} />
            </span>
          </Link>
          <span className="cs-chip">{c.stream}</span>
          <button
            type="button"
            className={"cs-plus" + (picked ? " on" : "")}
            aria-pressed={picked}
            aria-label={picked ? "Remove from compare" : "Add to compare"}
            onClick={() => toggle(c)}
          >
            {picked ? "✓" : "+"}
          </button>
        </div>
        <div className="cs-info">
          <h3>
            <Link to={`/college/${c.id}`}>{c.name}</Link>
          </h3>
          <small className="cs-city">📍 {c.city}</small>
          <div className="cs-tags">
            <span>{c.fees ? `₹${c.fees} L` : "Fees n/a"}</span>
            <span>{exam}</span>
          </div>
        </div>
        <Link to={`/college/${c.id}`} className="cs-view">
          View
        </Link>
      </motion.div>
    );
  }

  // Original full card (desktop, /colleges, everywhere else)
  return (
    <motion.div
      className={"cc" + (v ? " v" : "")}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (i % 4) * 0.05 }}
      whileHover={{ y: -3 }}
    >
      <Link to={`/college/${c.id}`} className="ph">
        <Photo c={c} />
        <Logo c={c} />
        {match && <span className="badge mt">Your match</span>}
      </Link>
      <div className="info">
        <h3>
          <Link to={`/college/${c.id}`}>{c.name}</Link>
        </h3>
        <div className="m">
          📍 {c.city}, {c.state} · {c.stream}
        </div>
        <div className="kv">
          <div>
            <b>{c.fees ? `₹${c.fees} L` : "Not listed"}</b>
            <small>Approx. fees</small>
          </div>
          <div>
            <b>{exam}</b>
            <small>Common exam</small>
          </div>
        </div>
        {c.scholarship && <div className="m">🎓 {c.scholarship}</div>}
        <div className="acts">
          <Link className="btn sm" to="/counselling">
            Get guidance
          </Link>
          {c.site && (
            <a
              className="ghost sm"
              href={c.site}
              target="_blank"
              rel="noreferrer"
            >
              Official site
            </a>
          )}
          <label className="m">
            <input
              type="checkbox"
              checked={picked}
              onChange={() => toggle(c)}
            />{" "}
            Compare
          </label>
        </div>
      </div>
    </motion.div>
  );
}
