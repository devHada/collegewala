import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useStore } from "../store.jsx";
import Photo, { Logo } from "./Photo.jsx";
import { details } from "../detail.js";

export default function CollegeCard({ c, match, i = 0, v }) {
  const { compare, toggle } = useStore();
  const d = details(c);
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
            <b>{d.exam.split(" / ")[0]}</b>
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
              checked={!!compare.find((x) => x.id === c.id)}
              onChange={() => toggle(c)}
            />{" "}
            Compare
          </label>
        </div>
      </div>
    </motion.div>
  );
}
