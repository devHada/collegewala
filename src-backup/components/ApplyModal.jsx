import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";

// Counsellor's WhatsApp number with country code, digits only (e.g. 91XXXXXXXXXX)
const WHATSAPP = "";
export const openApply = () => window.dispatchEvent(new Event("open-apply"));

const FIELDS = [
  ["name", "Full name", { required: true }],
  [
    "phone",
    "Mobile number",
    {
      required: true,
      type: "tel",
      pattern: "[6-9][0-9]{9}",
      title: "10 digit mobile number",
    },
  ],
  ["email", "Email", { type: "email" }],
  ["city", "Your city and state", { required: true }],
  [
    "qualification",
    "Current qualification",
    {
      required: true,
      options: [
        "Class 12 appearing",
        "Class 12 passed",
        "Diploma",
        "Graduation",
        "Post graduation",
      ],
    },
  ],
  ["year", "Passing year", { type: "number", min: 2000, max: 2032 }],
  ["marks", "Percentage or CGPA", {}],
  [
    "stream",
    "Interested stream",
    {
      required: true,
      options: [
        "Engineering",
        "MBA",
        "Medical",
        "Law",
        "Design",
        "Commerce",
        "Arts",
        "Not sure",
      ],
    },
  ],
  ["course", "Course you want", {}],
  ["college", "Preferred college or city", {}],
  [
    "budget",
    "Total fee budget",
    {
      options: [
        "Under ₹2 lakh",
        "₹2–5 lakh",
        "₹5–10 lakh",
        "₹10–20 lakh",
        "Above ₹20 lakh",
      ],
    },
  ],
  ["exam", "Entrance exam and score", {}],
  [
    "time",
    "Best time to call",
    { options: ["Morning", "Afternoon", "Evening"] },
  ],
];
const css = `.am-bg{position:fixed;inset:0;z-index:1000;background:rgba(20,6,10,.6);display:grid;place-items:center;padding:16px}
.am{background:#fff;color:#0b172d;width:min(640px,100%);max-height:90vh;overflow:auto;overscroll-behavior:contain;border-radius:16px;padding:22px}
.am header{display:flex;justify-content:space-between;gap:12px}.am h2{margin:0}
.am form{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin-top:14px}
.am label{display:grid;gap:4px;font-size:14px}.am .full{grid-column:1/-1}
.am input,.am select,.am textarea{font:inherit;padding:10px;border:1px solid #c8ced8;border-radius:8px;background:#fff;color:inherit;width:100%;box-sizing:border-box}
.am .consent{display:flex;gap:8px;align-items:flex-start}.am .consent input{width:auto}`;

export default function ApplyModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  useEffect(() => {
    const show = () => {
        setStatus("");
        setOpen(true);
      },
      esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("open-apply", show);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("open-apply", show);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  const submit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    try {
      const key = "collegewalle:leads:v1",
        old = JSON.parse(localStorage.getItem(key) || "[]");
      localStorage.setItem(
        key,
        JSON.stringify([...old, { ...data, at: new Date().toISOString() }]),
      );
    } catch {}
    if (!WHATSAPP)
      return setStatus(
        "Demo: saved in this browser only. No counsellor has received it yet.",
      );
    const text = [...FIELDS, ["message", "Message"]]
      .filter(([k]) => data[k])
      .map(([k, l]) => `${l}: ${data[k]}`)
      .join("\n");
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Counselling request\n" + text)}`,
      "_blank",
      "noopener",
    );
    setStatus(
      "WhatsApp opened. Press send there so the counsellor gets your details.",
    );
  };
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div
            className="am-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <style>{css}</style>
            <motion.div
              className="am"
              role="dialog"
              aria-modal="true"
              aria-labelledby="am-title"
              data-lenis-prevent
              initial={{ y: 28, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <header>
                <div>
                  <h2 id="am-title">Apply for counselling</h2>
                  <p>Share your details so a counsellor can guide you.</p>
                </div>
                <button
                  className="ghost sm"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                >
                  ✕
                </button>
              </header>
              {status ? (
                <p role="status">
                  <b>{status}</b>
                </p>
              ) : (
                <form onSubmit={submit}>
                  {FIELDS.map(([k, label, { options, ...p }]) => (
                    <label key={k}>
                      {label}
                      {p.required && " *"}
                      {options ? (
                        <select name={k} required={p.required} defaultValue="">
                          <option value="">Select</option>
                          {options.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      ) : (
                        <input name={k} {...p} />
                      )}
                    </label>
                  ))}
                  <label className="full">
                    Anything else?
                    <textarea name="message" rows="3" />
                  </label>
                  <label className="full consent">
                    <input type="checkbox" required /> I agree to be contacted
                    about admissions.
                  </label>
                  <button className="btn full">Send request</button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
