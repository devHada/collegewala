import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const css = `.aib{position:fixed;right:16px;bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:900;border-radius:999px;padding:2px;overflow:hidden;box-shadow:0 10px 30px #f07f1a66}
.aib::before{content:"";position:absolute;inset:-150%;background:conic-gradient(#f07f1a,#ffd29d,#3b6fd8,#13284f,#f07f1a);animation:aib 3s linear infinite}
.aib a{position:relative;display:flex;gap:10px;align-items:center;padding:8px 18px 8px 8px;border-radius:999px;background:#13284f;color:#fff;font-weight:700;text-decoration:none;font-size:15px}
.aib-ic{position:relative;width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#f47b20,#ffb066);display:grid;place-items:center;flex:none}
.aib-ic svg{width:22px;height:22px;animation:aibtw 2.4s ease-in-out infinite}
.aib-dot{position:absolute;top:0;right:0;width:10px;height:10px;border-radius:50%;background:#35d07f;border:2px solid #13284f}
.aib-tx{display:flex;flex-direction:column;line-height:1.15}
.aib-tx small{font-weight:500;font-size:11px;opacity:.75}
@keyframes aib{to{transform:rotate(360deg)}}
@keyframes aibtw{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.15) rotate(10deg)}}
@media(max-width:640px){.aib a{padding:6px}.aib-tx{display:none}}`;

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
      <path d="M10 2l1.8 5.2L17 9l-5.2 1.8L10 16l-1.8-5.2L3 9l5.2-1.8L10 2z" />
      <path d="M18 13l.9 2.6L21.5 16.5l-2.6.9L18 20l-.9-2.6-2.6-.9 2.6-.9L18 13z" />
    </svg>
  );
}

export default function AiPopup() {
  if (useLocation().pathname === "/ask-ai") return null;
  return (
    <motion.div
      className="aib"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
    >
      <style>{css}</style>
      <Link to="/ask-ai" aria-label="Ask AI">
        <span className="aib-ic">
          <SparkIcon />
          <i className="aib-dot" />
        </span>
        <span className="aib-tx">
          Ask AI
          <small>College guide</small>
        </span>
      </Link>
    </motion.div>
  );
}
