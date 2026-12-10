import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
  useInView,
  animate,
} from "framer-motion";
const EASE = [0.22, 1, 0.36, 1];

export function Cursor() {
  const x = useMotionValue(-50),
    y = useMotionValue(-50),
    sx = useSpring(x, { damping: 38, stiffness: 600, mass: 0.5 }),
    sy = useSpring(y, { damping: 38, stiffness: 600, mass: 0.5 });
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!matchMedia("(pointer:fine)").matches) return;
    const move = (e) => {
      x.set(e.clientX - 14);
      y.set(e.clientY - 14);
    };
    const over = (e) =>
      setHover(!!e.target.closest?.("a,button,select,summary"));
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerover", over, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
    };
  }, []);
  return (
    <motion.div
      className="cur"
      style={{ x: sx, y: sy }}
      animate={{ scale: hover ? 1.6 : 1 }}
      transition={{ duration: 0.2 }}
    />
  );
}

export function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });
  return <motion.div className="prog" style={{ scaleX }} />;
}

const WORDS = ["Discover.", "Compare.", "Decide."];
export function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true),
    [step, setStep] = useState(0);
  const p = useMotionValue(0),
    text = useTransform(p, (v) => `${Math.round(v * 100)}%`);
  useEffect(() => {
    const run = animate(p, 1, {
      duration: reduce ? 0.2 : 1.8,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setStep(Math.min(2, Math.floor(v * 3))),
      onComplete: () => setShow(false),
    });
    return () => run.stop();
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="pre"
          initial={{ borderRadius: "0 0 0% 0%" }}
          exit={
            reduce
              ? { opacity: 0 }
              : { y: "-100%", borderRadius: "0 0 50% 50%" }
          }
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.img
            className="pre-brand"
            src="/collegewalle-logo-white.svg"
            alt="CollegeWalle"
            initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: EASE }}
          />
          <div style={{ height: 34, overflow: "hidden" }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.b
                key={step}
                style={{ display: "block", fontSize: 24, lineHeight: "34px" }}
                initial={{ y: 34, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -34, opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                {WORDS[step]}
              </motion.b>
            </AnimatePresence>
          </div>
          <div className="pre-track">
            <motion.i style={{ scaleX: p }} />
          </div>
          <motion.span>{text}</motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Count({ to, suffix = "" }) {
  const r = useRef(null),
    v = useInView(r, { once: true }),
    [n, setN] = useState(0);
  useEffect(() => {
    if (!v) return;
    const run = animate(0, to, {
      duration: 1.2,
      ease: EASE,
      onUpdate: (x) => setN(Math.round(x)),
    });
    return () => run.stop();
  }, [v, to]);
  return (
    <span ref={r}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}
