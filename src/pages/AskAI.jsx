import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { INDIA } from "../data.js";
import { readJson } from "../lib/readJson.js";
import AiAnswer from "../components/AiAnswer.jsx";

const IDEAS = [
  ["⚙️", "Engineering under 15 lakh"],
  ["🩺", "How do I start preparing for NEET?"],
  ["📈", "Help me compare MBA options"],
  ["🧭", "I am confused after Class 12"],
];
function findPicks(text) {
  const low = text.toLowerCase();
  const stream = low.match(
    /engineering|mba|medical|law|design|commerce|arts/,
  )?.[0];
  const budget = Number(
    low.match(/(?:under|below|budget|₹|rs\.?\s*)\s*(\d+)/)?.[1],
  );
  if (!stream && !budget) return [];
  return INDIA.filter(
    (c) =>
      (!stream || c.stream.toLowerCase().includes(stream)) &&
      (!budget || c.fees <= budget),
  ).slice(0, 3);
}
const css = `.ask{min-height:calc(100svh - 76px);background:radial-gradient(circle at 15% 0,#2a4a86 0,transparent 45%),radial-gradient(circle at 90% 100%,#7a4318 0,transparent 40%),#0c1a36;padding:28px 16px;color:#fff;display:flex;justify-content:center}
.ask-box{width:min(820px,100%);display:flex;flex-direction:column;gap:16px;height:calc(100svh - 132px);min-height:480px}
.ask h1{color:#fff;font-size:clamp(28px,5vw,46px);margin:0}.ask h1 span{color:#f9a14a}
.ask-log{flex:1;overflow:auto;display:flex;flex-direction:column;gap:14px;padding-right:4px;overscroll-behavior:contain}
.ask-ideas{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:auto 0}
.ask-ideas button{text-align:left;padding:16px;border-radius:14px;border:1px solid #ffffff30;background:#ffffff12;color:#fff;font:inherit;cursor:pointer}.ask-ideas button:hover{border-color:#f07f1a;background:#ffffff20}
.ask-q{align-self:flex-end;max-width:80%;background:#f07f1a;padding:11px 15px;border-radius:16px 16px 4px 16px;margin:0}
.ask-a{background:#fff;color:#13284f;padding:14px 16px;border-radius:16px 16px 16px 4px;max-width:92%}.ask-a a{display:inline-block;margin:6px 8px 0 0;padding:6px 10px;border:1px solid #d9deea;border-radius:99px;font-size:13px}
.ask form{display:flex;gap:8px;background:#fff;padding:8px;border-radius:16px;box-shadow:0 12px 40px #0006}.ask form input{flex:1;min-width:0;border:0;outline:0;background:none}
.ask small{color:#ffffffa8;text-align:center}`;

export default function AskAI() {
  const [q, setQ] = useState(""),
    [history, setHistory] = useState([]),
    [pending, setPending] = useState("");
  const log = useRef(null);
  useEffect(() => {
    log.current?.scrollTo({
      top: log.current.scrollHeight,
      behavior: "smooth",
    });
  }, [history, pending]);
  async function ask(text) {
    text = text.trim();
    if (!text || pending) return;
    setPending(text);
    setQ("");
    const picks = findPicks(text);
    let answer,
      shown = [];
    try {
      const r = await fetch("/api/ai", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          question: text,
          context: picks.map(({ name, city, fees, stream, site }) => ({
            name,
            city,
            listedFeesLakh: fees,
            stream,
            officialSite: site,
          })),
        }),
      });
      const d = await readJson(r);
      if (!r.ok) throw Error(d.error || "Could not get a response.");
      answer = d.answer;
      shown = picks;
    } catch (err) {
      answer = err.message;
    }
    setHistory((h) => [...h, { q: text, answer, picks: shown }]);
    setPending("");
  }
  return (
    <main className="ask">
      <style>{css}</style>
      <div className="ask-box">
        <h1>
          Ask <span>CollegeWalle</span> AI
        </h1>
        <div className="ask-log" ref={log} aria-live="polite">
          {!history.length && !pending && (
            <div className="ask-ideas">
              {IDEAS.map(([e, t], i) => (
                <motion.button
                  key={t}
                  type="button"
                  onClick={() => ask(t)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                >
                  {e} {t}
                </motion.button>
              ))}
            </div>
          )}
          {history.map((h, i) => (
            <React.Fragment key={i}>
              <p className="ask-q">{h.q}</p>
              <motion.div
                className="ask-a"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <AiAnswer text={h.answer} />
                {h.picks.map((c) => (
                  <Link key={c.id} to={`/college/${c.id}`}>
                    {c.name} ↗
                  </Link>
                ))}
              </motion.div>
            </React.Fragment>
          ))}
          {pending && (
            <>
              <p className="ask-q">{pending}</p>
              <motion.div
                className="ask-a"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                Thinking…
              </motion.div>
            </>
          )}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(q);
          }}
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ask about a course, exam or college"
            aria-label="Your question"
          />
          <button className="btn" disabled={!!pending}>
            Ask
          </button>
        </form>
        <small>
          Guidance only. Verify fees, dates and eligibility with official
          sources.
        </small>
      </div>
    </main>
  );
}
