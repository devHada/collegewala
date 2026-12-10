import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const css = `.aib{position:fixed;right:16px;bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:900;border-radius:999px;padding:2px;overflow:hidden;box-shadow:0 8px 28px #f07f1a66}
.aib::before{content:"";position:absolute;inset:-150%;background:conic-gradient(#f07f1a,#ffd29d,#3b6fd8,#13284f,#f07f1a);animation:aib 3s linear infinite}
.aib a{position:relative;display:flex;gap:8px;align-items:center;padding:12px 18px;border-radius:999px;background:#13284f;color:#fff;font-weight:700}
@keyframes aib{to{transform:rotate(360deg)}}`;

export default function AiPopup() {
  if (useLocation().pathname === "/ask-ai") return null;
  return (
    <motion.div
      className="aib"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
    >
      <style>{css}</style>
      <Link to="/ask-ai">✨ Ask AI</Link>
    </motion.div>
  );
}
