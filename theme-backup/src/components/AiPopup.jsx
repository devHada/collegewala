import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Link } from "react-router-dom";
import { INDIA } from "../data.js";
import { readJson } from "../lib/readJson.js";
import AiAnswer from "./AiAnswer.jsx";

const SUGGESTIONS = [
  "Engineering under 15 lakh",
  "How do I start preparing for NEET?",
  "Help me compare MBA options",
];
function findPicks(text) {
  const low = text.toLowerCase();
  const stream = low.match(
    /engineering|mba|medical|law|design|commerce|arts/,
  )?.[0];
  const budget = Number(
    low.match(/(?:under|below|budget|₹|rs\.?\s*)\s*(\d+)/)?.[1],
  );
  return INDIA.filter(
    (c) =>
      (!stream || c.stream.toLowerCase().includes(stream)) &&
      (!budget || c.fees <= budget),
  )
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);
}
const css = `.aip-btn{position:fixed;right:16px;bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:900;border:0;border-radius:999px;padding:14px 18px;background:#6B1325;color:#fff;font:600 15px inherit;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.aip{position:fixed;right:16px;bottom:calc(148px + env(safe-area-inset-bottom,0px));z-index:900;width:min(380px,calc(100vw - 32px));height:min(520px,calc(100vh - 180px));display:flex;flex-direction:column;background:#fff;color:#241418;border:1px solid #e3d5d8;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.25)}
.aip header,.aip form{display:flex;gap:8px;align-items:center;padding:12px}.aip header{justify-content:space-between;border-bottom:1px solid #eee}
.aip .log{flex:1;overflow:auto;padding:12px}.aip .q{background:#f6ecee;padding:8px 12px;border-radius:12px}
.aip{transform-origin:bottom right}.aip .log{overscroll-behavior:contain}.aip .dots{display:flex;gap:5px;padding:8px}.aip .dots i{width:7px;height:7px;border-radius:50%;background:#6B1325}.aip input{flex:1;min-width:0;font:inherit;padding:10px;border:1px solid #d8c8cc;border-radius:8px}.aip small{padding:0 12px 10px}`;

export default function AiPopup() {
  const [open, setOpen] = useState(false),
    [q, setQ] = useState(""),
    [history, setHistory] = useState([]),
    [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [history, busy, open]);
  async function ask(e) {
    e.preventDefault();
    const text = q.trim();
    if (!text || busy) return;
    setBusy(true);
    setQ("");
    const picks = findPicks(text);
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
      setHistory((h) => [...h, { q: text, answer: d.answer, picks }]);
    } catch (err) {
      setHistory((h) => [...h, { q: text, answer: err.message, picks: [] }]);
    } finally {
      setBusy(false);
    }
  }
  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <AnimatePresence>
        {open && (
          <motion.div
            className="aip"
            role="dialog"
            aria-label="CollegeWalle AI guide"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <header>
              <b>✳ Ask CollegeWalle AI</b>
              <button
                className="ghost sm"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </header>
            <div className="log" data-lenis-prevent>
              {!history.length &&
                SUGGESTIONS.map((x) => (
                  <button
                    type="button"
                    className="chip"
                    key={x}
                    onClick={() => setQ(x)}
                  >
                    {x}
                  </button>
                ))}
              {history.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="q">{h.q}</p>
                  <AiAnswer text={h.answer} />
                  {h.picks.map((c) => (
                    <p key={c.id}>
                      <Link
                        to={`/college/${c.id}`}
                        onClick={() => setOpen(false)}
                      >
                        {c.name} ↗
                      </Link>
                    </p>
                  ))}
                </motion.div>
              ))}
              {busy && (
                <div className="dots" role="status" aria-label="Thinking">
                  {[0, 1, 2].map((i) => (
                    <motion.i
                      key={i}
                      animate={{ opacity: [0.25, 1, 0.25] }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.18,
                      }}
                    />
                  ))}
                </div>
              )}
              <div ref={end} />
            </div>
            <form onSubmit={ask}>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Ask about a course or college"
                aria-label="Your question"
              />
              <button className="btn sm" disabled={busy}>
                Ask
              </button>
            </form>
            <small>Guidance only. Verify with official sources.</small>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="aip-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        ✳ Ask AI
      </motion.button>
    </MotionConfig>
  );
}
