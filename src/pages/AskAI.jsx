import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { INDIA } from "../data.js";
import { readJson } from "../lib/readJson.js";
import AiAnswer from "../components/AiAnswer.jsx";

const IDEAS = [
  ["⚙️", "Engineering under 15 lakh", "Colleges that fit your budget"],
  ["🩺", "How do I start preparing for NEET?", "A simple study plan"],
  ["📈", "Help me compare MBA options", "CAT, fees and colleges"],
  ["🧭", "I am confused after Class 12", "Help choosing a stream"],
  ["⚖️", "Which exams are needed for law?", "CLAT and other exams"],
  ["🎨", "Design courses after 12th", "NIFT, NID, B.Des"],
];

const FOLLOWS = {
  engineering: [
    "Which exams do I need?",
    "Compare the top 3 of these",
    "Any scholarships?",
  ],
  mba: [
    "Which exam should I take?",
    "What are the fees like?",
    "Eligibility criteria?",
  ],
  medical: [
    "How do I prepare for NEET?",
    "Colleges within my budget?",
    "Eligibility criteria?",
  ],
  law: [
    "Tell me about CLAT",
    "Best law colleges to look at",
    "Career options after law",
  ],
  design: [
    "Which entrance exams?",
    "How do I build a portfolio?",
    "Colleges to look at",
  ],
  commerce: ["Courses after B.Com", "What is CUET?", "Career options"],
  arts: ["Courses after BA", "Career options", "How do I prepare for CUET?"],
};
const DEFAULT_FOLLOWS = [
  "Shortlist some colleges for me",
  "Which entrance exams matter most?",
  "What scholarship options are there?",
];

function followUps(q) {
  const k = q
    .toLowerCase()
    .match(/engineering|mba|medical|neet|law|clat|design|commerce|arts/)?.[0];
  const map = { neet: "medical", clat: "law" };
  return FOLLOWS[map[k] || k] || DEFAULT_FOLLOWS;
}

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
      (!budget || (c.fees && c.fees <= budget)),
  ).slice(0, 3);
}

// pichhle 3 sawal-jawab naye sawal ke saath, taaki follow-up samajh aaye
function withMemory(text, base) {
  const prev = base.filter((h) => !h.err).slice(-3);
  const rule = "Reply in English only.";
  if (!prev.length) return `${rule}\n\n${text}`;
  const lines = prev.map(
    (h) => `User: ${h.q}\nAssistant: ${h.answer.slice(0, 400)}`,
  );
  return `${rule}\n\nEarlier in this chat:\n${lines.join("\n\n")}\n\nNew question: ${text}`;
}

const Spark = ({ size = 20, color = "#fff" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    aria-hidden="true"
  >
    <path d="M10 2l1.8 5.2L17 9l-5.2 1.8L10 16l-1.8-5.2L3 9l5.2-1.8L10 2z" />
    <path d="M18 13l.9 2.6 2.6.9-2.6.9L18 20l-.9-2.6-2.6-.9 2.6-.9L18 13z" />
  </svg>
);
const ico = (d, s = 16) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {d}
  </svg>
);
const IconSend = () =>
  ico(
    <>
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </>,
    20,
  );
const IconStop = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <rect x="5" y="5" width="14" height="14" rx="3" />
  </svg>
);
const IconCopy = () =>
  ico(
    <>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </>,
  );
const IconCheck = () => ico(<path d="M5 12l5 5 9-10" />);
const IconUp = () =>
  ico(
    <>
      <path d="M7 11v9H4v-9z" />
      <path d="M7 11l4-8a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2l-1.5 7a2 2 0 0 1-2 1.5H7" />
    </>,
  );
const IconDown = () =>
  ico(
    <>
      <path d="M17 13V4h3v9z" />
      <path d="M17 13l-4 8a2 2 0 0 1-2-2v-4H5a2 2 0 0 1-2-2l1.5-7A2 2 0 0 1 6.5 4H17" />
    </>,
  );
const IconRetry = () =>
  ico(
    <>
      <path d="M3 12a9 9 0 0 1 15.5-6.3L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15.5 6.3L3 16" />
      <path d="M3 21v-5h5" />
    </>,
  );
const IconDown2 = () => ico(<path d="M12 5v14M6 13l6 6 6-6" />, 18);
const IconX = () => ico(<path d="M6 6l12 12M18 6L6 18" />, 18);

// akshar-akshar reveal
function Typer({ text, run, onDone, onTick }) {
  const [n, setN] = useState(run ? 0 : text.length);
  useEffect(() => {
    if (!run) {
      setN(text.length);
      return;
    }
    let i = 0;
    const step = Math.max(2, Math.ceil(text.length / 220));
    const t = setInterval(() => {
      i += step;
      if (i >= text.length) {
        clearInterval(t);
        setN(text.length);
        onDone();
      } else {
        setN(i);
      }
      onTick();
    }, 16);
    return () => clearInterval(t);
  }, [run, text]);
  return (
    <>
      <AiAnswer text={run ? text.slice(0, n) : text} />
      {run && <span className="caret" />}
    </>
  );
}

const css = `.ask{height:calc(100dvh - var(--hd-h));background:radial-gradient(circle at 12% 0,#2a4a86 0,transparent 45%),radial-gradient(circle at 92% 100%,#7a4318 0,transparent 40%),#0c1a36;color:#fff;display:flex;justify-content:center;padding:0 14px}
.ask-box{width:min(820px,100%);display:flex;flex-direction:column;height:100%;position:relative}
.ask-top{display:flex;align-items:center;gap:12px;padding:14px 0 12px;border-bottom:1px solid #ffffff14}
.ask-top>div{flex:1;min-width:0}
.ask-logo{width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#f47b20,#ffb066);display:grid;place-items:center;flex:none;box-shadow:0 8px 22px #f47b2055}
.ask-top h1{margin:0;font-size:clamp(17px,3.5vw,22px);color:#fff;line-height:1.1}.ask-top h1 span{color:#f9a14a}
.ask-top small{display:flex;align-items:center;gap:6px;color:#ffffffb0;margin-top:3px;font-size:12px}
.ask-top small i{width:7px;height:7px;border-radius:50%;background:#35d07f}
.ask-new{flex:none;border:1px solid #ffffff30;background:#ffffff12;color:#fff;border-radius:99px;padding:8px 14px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}.ask-new:hover{border-color:#f47b20}
.ask-close{width:38px;height:38px;flex:none;border-radius:50%;border:1px solid #ffffff30;background:#ffffff12;color:#fff;display:grid;place-items:center;cursor:pointer;transition:background .2s,border-color .2s,transform .2s}
.ask-close:hover{border-color:#f47b20;background:#ffffff1f;transform:rotate(90deg)}
.ask-log{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:22px;padding:20px 2px;overscroll-behavior:contain;scroll-behavior:auto}
.ask-hero{margin:auto 0;text-align:center}
.ask-hero .big{width:60px;height:60px;border-radius:20px;margin:0 auto 14px;background:linear-gradient(135deg,#f47b20,#ffb066);display:grid;place-items:center;box-shadow:0 12px 30px #f47b2055}
.ask-hero h2{margin:0 0 6px;color:#fff;font-size:clamp(22px,4.5vw,30px)}.ask-hero p{margin:0 0 20px;color:#ffffffb8}
.ask-ideas{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;text-align:left}
.ask-ideas button{display:flex;gap:12px;align-items:center;padding:13px;border-radius:16px;border:1px solid #ffffff26;background:#ffffff10;color:#fff;font:inherit;cursor:pointer;transition:background .2s,border-color .2s}
.ask-ideas button:hover{border-color:#f47b20;background:#ffffff1f}
.ask-ideas .ei{font-size:20px;width:40px;height:40px;border-radius:12px;background:#ffffff14;display:grid;place-items:center;flex:none}
.ask-ideas b{display:block;font-size:14px;line-height:1.25}.ask-ideas small{color:#ffffff99;font-size:12px}
.u{align-self:flex-end;max-width:82%;background:#f47b20;padding:11px 16px;border-radius:20px 20px 4px 20px;line-height:1.5;word-break:break-word;white-space:pre-wrap}
.a{display:flex;gap:12px;align-items:flex-start}
.av{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#f47b20,#ffb066);display:grid;place-items:center;flex:none;margin-top:2px}
.a-body{min-width:0;flex:1;color:#ffffffe6}
.a-body.err{border-left:3px solid #ff6b6b;padding-left:12px}
.ask .ai-answer{color:#ffffffe6;font-size:15.5px}
.ask .ai-answer h3,.ask .ai-answer h4{color:#fff}
.ask .ai-answer strong{color:#fff}
.ask .ai-answer a{color:#f9a14a}
.caret{display:inline-block;width:8px;height:16px;background:#f47b20;border-radius:2px;margin-left:2px;vertical-align:-2px;animation:ask-c .8s steps(2) infinite}
@keyframes ask-c{50%{opacity:0}}
.picks{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.picks a{padding:7px 13px;border:1px solid #ffffff30;border-radius:99px;font-size:13px;color:#fff;text-decoration:none;background:#ffffff0d}.picks a:hover{border-color:#f47b20;color:#f9a14a}
.tools{display:flex;gap:4px;margin-top:10px}
.tools button{display:flex;align-items:center;gap:6px;border:0;background:none;color:#ffffff99;padding:7px 9px;border-radius:9px;font:inherit;font-size:12.5px;cursor:pointer}
.tools button:hover{background:#ffffff14;color:#fff}.tools button.on{color:#f9a14a}
.fu{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.fu button{padding:8px 14px;border-radius:99px;border:1px solid #ffffff2a;background:transparent;color:#ffffffd0;font:inherit;font-size:13px;cursor:pointer}.fu button:hover{border-color:#f47b20;color:#fff;background:#ffffff10}
.dots{display:flex;gap:5px;padding:10px 2px}.dots i{width:8px;height:8px;border-radius:50%;background:#f47b20;animation:ask-b 1s infinite}
.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}
@keyframes ask-b{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-6px);opacity:1}}
.jump{position:absolute;left:50%;bottom:112px;transform:translateX(-50%);width:38px;height:38px;border-radius:50%;border:1px solid #ffffff40;background:#13284f;color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 20px #0006}
.ask-bar{padding:8px 0 4px}
.ask-form{display:flex;align-items:flex-end;gap:8px;background:#fff;padding:8px 8px 8px 18px;border-radius:26px;box-shadow:0 12px 40px #0006}
.ask-form textarea{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;font-size:15px;color:#13284f;resize:none;max-height:160px;line-height:1.5;padding:9px 0}
.ask-send{width:42px;height:42px;border-radius:50%;border:0;background:#f47b20;color:#fff;display:grid;place-items:center;cursor:pointer;flex:none;transition:background .2s,transform .2s}
.ask-send:hover:not(:disabled){background:#13284f;transform:scale(1.06)}.ask-send:disabled{opacity:.45;cursor:not-allowed}
.ask-send.stop{background:#13284f}
.ask-note{display:block;color:#ffffff88;text-align:center;font-size:11.5px;padding:8px 0 6px}
@media(max-width:640px){.ask{padding:0 10px}.u{max-width:90%}.tools button span{display:none}.ask-new{padding:7px 11px;font-size:12px}.ask-close{width:34px;height:34px}}`;

export default function AskAI() {
  const [q, setQ] = useState(
    () => new URLSearchParams(window.location.search).get("q") || "",
  );
  const [history, setHistory] = useState([]);
  const [pending, setPending] = useState("");
  const [phase, setPhase] = useState("idle"); // idle | loading | typing
  const [copied, setCopied] = useState(-1);
  const [atBottom, setAtBottom] = useState(true);
  const log = useRef(null);
  const area = useRef(null);
  const stick = useRef(true);
  const abortRef = useRef(null);
  const navigate = useNavigate();

  // back jao, aur agar seedha link se aaye ho to Home
  const goBack = () => {
    abortRef.current?.abort();
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate("/");
  };

  const toBottom = useCallback((smooth = false) => {
    const el = log.current;
    if (el)
      el.scrollTo({
        top: el.scrollHeight,
        behavior: smooth ? "smooth" : "auto",
      });
  }, []);
  const tick = useCallback(() => {
    if (stick.current) toBottom();
  }, [toBottom]);

  useEffect(() => {
    if (stick.current) toBottom(true);
  }, [history, pending, phase, toBottom]);

  const onScroll = () => {
    const el = log.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
    stick.current = near;
    setAtBottom(near);
  };

  const grow = () => {
    const t = area.current;
    if (!t) return;
    t.style.height = "auto";
    t.style.height = Math.min(t.scrollHeight, 160) + "px";
  };
  useEffect(grow, [q]);

  async function ask(text, base = history) {
    text = text.trim();
    if (!text || phase !== "idle") return;
    stick.current = true;
    setPending(text);
    setPhase("loading");
    setQ("");
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const picks = findPicks(text);
    let answer = "";
    let shown = [];
    let err = false;
    try {
      const r = await fetch("/api/ai", {
        method: "POST",
        signal: ctrl.signal,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          question: withMemory(text, base),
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
    } catch (e) {
      if (e.name === "AbortError") {
        setPending("");
        setPhase("idle");
        setQ(text);
        return;
      }
      answer = e.message || "Something went wrong.";
      err = true;
    }
    setHistory((h) => [
      ...h,
      { q: text, answer, picks: shown, err, typing: !err, fb: 0 },
    ]);
    setPending("");
    setPhase(err ? "idle" : "typing");
  }

  const stop = () => {
    if (phase === "loading") abortRef.current?.abort();
    else if (phase === "typing") {
      setHistory((h) =>
        h.map((x, i) => (i === h.length - 1 ? { ...x, typing: false } : x)),
      );
      setPhase("idle");
    }
  };

  const finish = (i) => {
    setHistory((h) => h.map((x, j) => (j === i ? { ...x, typing: false } : x)));
    setPhase("idle");
  };

  const regenerate = () => {
    if (phase !== "idle" || !history.length) return;
    const last = history[history.length - 1];
    const base = history.slice(0, -1);
    setHistory(base);
    ask(last.q, base);
  };

  const rate = (i, v) =>
    setHistory((h) =>
      h.map((x, j) => (j === i ? { ...x, fb: x.fb === v ? 0 : v } : x)),
    );

  const copy = async (text, i) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(i);
      setTimeout(() => setCopied(-1), 1500);
    } catch {}
  };

  const newChat = () => {
    abortRef.current?.abort();
    setHistory([]);
    setPending("");
    setPhase("idle");
    setQ("");
  };

  const onKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      ask(q);
    }
  };

  const busy = phase !== "idle";
  const empty = !history.length && !pending;
  const lastIdx = history.length - 1;

  return (
    <main className="ask">
      <style>{css}</style>
      <div className="ask-box">
        <div className="ask-top">
          <span className="ask-logo">
            <Spark size={22} />
          </span>
          <div>
            <h1>
              Ask <span>CollegeWalle</span> AI
            </h1>
            <small>
              <i /> College guide
            </small>
          </div>
          {!empty && (
            <button type="button" className="ask-new" onClick={newChat}>
              + New chat
            </button>
          )}
          <button
            type="button"
            className="ask-close"
            onClick={goBack}
            aria-label="Close and go back"
            title="Close"
          >
            <IconX />
          </button>
        </div>

        <div
          className="ask-log"
          ref={log}
          onScroll={onScroll}
          aria-live="polite"
        >
          {empty && (
            <div className="ask-hero">
              <div className="big">
                <Spark size={30} />
              </div>
              <h2>What would you like to know today?</h2>
              <p>Ask about any course, exam or college.</p>
              <div className="ask-ideas">
                {IDEAS.map(([e, t, d], i) => (
                  <motion.button
                    key={t}
                    type="button"
                    onClick={() => ask(t)}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ y: -3 }}
                  >
                    <span className="ei">{e}</span>
                    <span>
                      <b>{t}</b>
                      <small>{d}</small>
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {history.map((h, i) => {
            const isLast = i === lastIdx;
            return (
              <React.Fragment key={i}>
                <div className="u">{h.q}</div>
                <motion.div
                  className="a"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <span className="av">
                    <Spark size={16} />
                  </span>
                  <div className={"a-body" + (h.err ? " err" : "")}>
                    <Typer
                      text={h.answer}
                      run={h.typing}
                      onDone={() => finish(i)}
                      onTick={tick}
                    />
                    {!h.typing && (
                      <>
                        {!!h.picks.length && (
                          <div className="picks">
                            {h.picks.map((c) => (
                              <Link key={c.id} to={`/college/${c.id}`}>
                                {c.name} ↗
                              </Link>
                            ))}
                          </div>
                        )}
                        <div className="tools">
                          {!h.err && (
                            <button
                              type="button"
                              onClick={() => copy(h.answer, i)}
                              aria-label="Copy"
                            >
                              {copied === i ? <IconCheck /> : <IconCopy />}
                              <span>{copied === i ? "Copied" : "Copy"}</span>
                            </button>
                          )}
                          {!h.err && (
                            <>
                              <button
                                type="button"
                                className={h.fb === 1 ? "on" : ""}
                                onClick={() => rate(i, 1)}
                                aria-label="Good answer"
                              >
                                <IconUp />
                              </button>
                              <button
                                type="button"
                                className={h.fb === -1 ? "on" : ""}
                                onClick={() => rate(i, -1)}
                                aria-label="Bad answer"
                              >
                                <IconDown />
                              </button>
                            </>
                          )}
                          {isLast && (
                            <button
                              type="button"
                              onClick={regenerate}
                              aria-label="Regenerate"
                            >
                              <IconRetry />
                              <span>{h.err ? "Try again" : "Regenerate"}</span>
                            </button>
                          )}
                        </div>
                        {isLast && !h.err && !busy && (
                          <div className="fu">
                            {followUps(h.q).map((t) => (
                              <button
                                key={t}
                                type="button"
                                onClick={() => ask(t)}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </motion.div>
              </React.Fragment>
            );
          })}

          {pending && (
            <>
              <div className="u">{pending}</div>
              <div className="a">
                <span className="av">
                  <Spark size={16} />
                </span>
                <div className="a-body">
                  <div className="dots" aria-label="Thinking">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {!atBottom && (
          <button
            type="button"
            className="jump"
            aria-label="Scroll to latest"
            onClick={() => {
              stick.current = true;
              toBottom(true);
            }}
          >
            <IconDown2 />
          </button>
        )}

        <div className="ask-bar">
          <form
            className="ask-form"
            onSubmit={(e) => {
              e.preventDefault();
              busy ? stop() : ask(q);
            }}
          >
            <textarea
              ref={area}
              rows={1}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onKey}
              placeholder="Ask about a course, exam or college"
              aria-label="Your question"
            />
            <button
              className={"ask-send" + (busy ? " stop" : "")}
              disabled={!busy && !q.trim()}
              aria-label={busy ? "Stop" : "Send"}
            >
              {busy ? <IconStop /> : <IconSend />}
            </button>
          </form>
          <small className="ask-note">
            Enter = send · Shift+Enter = new line. Guidance only, verify fees,
            dates and eligibility with official sources.
          </small>
        </div>
      </div>
    </main>
  );
}
