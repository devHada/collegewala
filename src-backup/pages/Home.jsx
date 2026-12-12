import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { INDIA, ABROAD } from "../data.js";
import CollegeCard from "../components/CollegeCard.jsx";
import Photo from "../components/Photo.jsx";
import AutoSwiper from "../components/AutoSwiper.jsx";
import { Count } from "../components/Fx.jsx";
import { details } from "../detail.js";
import { ONLINE_UNIS } from "../onlineUniversities.js";
import { DISTANCE } from "../distanceColleges.js";

const STREAMS = [
  ["Engineering", "⚙️", ["BE/B.Tech", "M.Tech", "Diploma"]],
  ["MBA", "📈", ["MBA/PGDM", "BBA/BMS", "Executive MBA"]],
  ["Medical", "🩺", ["MBBS", "B.Sc Nursing", "MD"]],
  ["Law", "⚖️", ["BA LLB", "LLB", "LLM"]],
  ["Design", "🎨", ["B.Des", "B.Arch", "M.Des"]],
  ["Commerce", "🛒", ["B.Com", "M.Com", "BBA"]],
  ["Arts", "🎭", ["BA", "MA", "PhD"]],
];
const TOOLS = [
  ["🔎", "Search colleges", "Filter by stream, city or course", "/colleges"],
  [
    "⚖️",
    "Compare side by side",
    "Fees, courses and scholarships together",
    "/compare",
  ],
  ["📝", "Entrance exams", "See which exam your course may need", "/exams"],
  ["🧭", "Counselling", "Tell us your goal and get help", "/counselling"],
];
const EXAMS = [
  "JEE Main",
  "JEE Advanced",
  "NEET",
  "CAT",
  "CLAT",
  "CUET",
  "GATE",
  "BITSAT",
  "NIFT",
  "VITEEE",
];
const HERO = ["IITD", "IIMA", "AIIMS", "SRCC"];
const FEATURED = [0, 9, 14, 17, 19, 22, 6, 24];
const rise = (i) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: i * 0.05 },
});

export default function Home() {
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [stream, setStream] = useState("Engineering");
  const list = INDIA.filter((c) => c.stream === stream)
    .sort((a, b) => a.name.localeCompare(b.name))
    .slice(0, 10);
  const online = ONLINE_UNIS || [];

  return (
    <>
      {/* HERO */}
      <section className="hx">
        <div className="hero-backdrop-type" aria-hidden="true">
          COLLEGEWALLE
        </div>
        <div className="hxl">
          <span className="pill2">Your college search, made simple</span>
          <h1>
            {["Find", "the", "college", "that", "fits", "you."].map((w, i) => (
              <span className="mask" key={i}>
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 1.9 + i * 0.07,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>
          <p className="sub">
            Put fees, courses and scholarships of {INDIA.length + ABROAD.length}{" "}
            colleges next to each other, then confirm on the official site.
          </p>
          <form
            className="sbox"
            onSubmit={(e) => {
              e.preventDefault();
              nav("/colleges?q=" + encodeURIComponent(q));
            }}
          >
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="College, course or city"
              aria-label="Search colleges"
            />
            <button className="btn">Search</button>
          </form>
          <div className="chips">
            {STREAMS.slice(0, 5).map(([s]) => (
              <Link key={s} to={`/colleges?stream=${s}`} className="chip">
                {s}
              </Link>
            ))}
          </div>
        </div>
        <div className="hxr">
          <div className="hero-card-label">
            <span>Start with a place</span>
            <span className="hero-card-line" />
          </div>
          <div className="hero-campus-cards">
            {HERO.map((n, i) => {
              const c = INDIA.find((x) => x.short === n) || INDIA[i];
              return (
                <motion.div
                  key={n}
                  className={"fl f" + i}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.09 }}
                >
                  <Link to={`/college/${c.id}`}>
                    <Photo c={c} />
                    <span className="hero-tile-name">
                      <b>{c.short}</b>
                      <small>{c.city}</small>
                    </span>
                    <span className="hero-tile-arrow">↗</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="sec stats">
        {[
          [INDIA.length + ABROAD.length, "", "Colleges listed"],
          [STREAMS.length, "", "Streams"],
          [4, "", "Compare at once"],
        ].map(([n, s, l]) => (
          <div key={l}>
            <b>
              <Count to={n} suffix={s} />
            </b>
            <span>{l}</span>
          </div>
        ))}
      </section>

      {/* TOOLS */}
      {/* TOOLS */}
      <section className="sec tools-sec">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Your toolkit</p>
            <h2 className="big2">Narrow down your choices</h2>
          </div>
        </div>
        <div className="bento">
          {TOOLS.map(([e, t, d, l], i) => (
            <motion.div key={t} className={`bento-item b${i}`} {...rise(i)}>
              <Link to={l} className="bento-card">
                <span className="bento-head">
                  <span className="bento-ico">{e}</span>
                  <span className="bento-no">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="bento-body">
                  <h3>{t}</h3>
                  <small>{d}</small>
                </span>
                <span className="bento-go" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      {/* FEATURED */}
      <section className="sec">
        <h2 className="big2">Colleges to look at</h2>
        <AutoSwiper speed={12000}>
          {FEATURED.filter((k) => INDIA[k]).map((k, i) => (
            <CollegeCard key={k} c={INDIA[k]} i={i} v />
          ))}
        </AutoSwiper>
      </section>

      {/* ONLINE */}
      <section className="sec">
        <h2 className="big2">Online universities</h2>
        <p className="m">
          UGC-DEB entitled universities offering online degrees. Verify details
          on the official site.
        </p>
        <AutoSwiper speed={10000}>
          {online.map((u) => (
            <Link key={u.name} to="/online-universities" className="ucard">
              <span className="emo">🎓</span>
              <h3>{u.name}</h3>
              <small>
                {[u.type, u.naac && `NAAC ${u.naac}`]
                  .filter(Boolean)
                  .join(" · ")}
              </small>
              <em>View →</em>
            </Link>
          ))}
        </AutoSwiper>
        <p style={{ marginTop: 10 }}>
          <Link to="/online-universities" className="btn">
            View all online universities
          </Link>
        </p>
      </section>

      {/* TOP 10 */}
      <section className="sec top10">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Top 10 picks</p>
            <h2 className="big2">Browse by stream</h2>
            <p className="m">Listed A to Z. This is not a ranking.</p>
          </div>
          <Link to={`/colleges?stream=${stream}`} className="text-link">
            See all {stream} →
          </Link>
        </div>

        <div className="stream-tabs" role="tablist">
          {STREAMS.map(([s, e]) => (
            <button
              key={s}
              role="tab"
              aria-selected={stream === s}
              className={stream === s ? "on" : ""}
              onClick={() => setStream(s)}
            >
              <span>{e}</span> {s}
            </button>
          ))}
        </div>

        <ol className="top-list" key={stream}>
          {list.map((c, i) => (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Link to={`/college/${c.id}`} className="top-row">
                <span className="top-no">{String(i + 1).padStart(2, "0")}</span>
                <span className="top-name">
                  <b>{c.name}</b>
                  <small>
                    {c.city}, {c.state}
                  </small>
                </span>
                <span className="top-exam">
                  <small>Exam</small>
                  {details(c).exam.split(" / ")[0]}
                </span>
                <span className="top-fee">
                  <small>Approx. fees</small>
                  {c.fees ? `₹${c.fees}L` : "—"}
                </span>
                <span className="top-go" aria-hidden="true">
                  →
                </span>
              </Link>
            </motion.li>
          ))}
          {!list.length && (
            <p className="m">No colleges listed in this stream yet.</p>
          )}
        </ol>
      </section>

      {/* EXPLORE PROGRAMMES */}
      <section className="sec explore">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Explore programmes</p>
            <h2 className="big2">What do you want to study?</h2>
          </div>
        </div>
        <div className="prog-grid">
          {STREAMS.map(([n, e, p], i) => {
            const count = INDIA.filter((c) => c.stream === n).length;
            return (
              <motion.div key={n} {...rise(i)}>
                <Link to={`/colleges?stream=${n}`} className="prog-card">
                  <span className="prog-top">
                    <span className="prog-emo">{e}</span>
                    <span className="prog-count">
                      {count} {count === 1 ? "college" : "colleges"}
                    </span>
                  </span>
                  <h3>{n}</h3>
                  <span className="prog-tags">
                    {p.map((x) => (
                      <i key={x}>{x}</i>
                    ))}
                  </span>
                  <em>Explore →</em>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* DISTANCE */}
      <section className="sec">
        <h2 className="big2">Distance learning colleges</h2>
        <p className="m">
          Study from home with open and distance learning (ODL) programs. Check
          UGC-DEB approval on the official site before applying.
        </p>
        <AutoSwiper speed={11000}>
          {DISTANCE.map((u) => (
            <a
              key={u.short}
              href={u.site}
              target="_blank"
              rel="noopener noreferrer"
              className="ucard dcard"
            >
              <span className="dcard-top">
                <span className="dcard-logo">{u.short.slice(0, 2)}</span>
                <small>{u.type}</small>
              </span>
              <h3>{u.name}</h3>
              <small>📍 {u.city}</small>
              <span className="dcard-tags">
                {u.courses.slice(0, 3).map((c) => (
                  <i key={c}>{c}</i>
                ))}
              </span>
              <em>Official site ↗</em>
            </a>
          ))}
        </AutoSwiper>
      </section>

      {/* EXAMS */}
      <section className="sec">
        <h2 className="big2">Entrance exams</h2>
        <div className="chips">
          {EXAMS.map((x) => (
            <Link key={x} to="/exams" className="chip">
              {x}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
