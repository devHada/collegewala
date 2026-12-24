const lines = (v) =>
  v
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
const cells = (v) => lines(v).map((l) => l.split("|").map((s) => s.trim()));

// [key, label, hint, rows]
export const GROUPS = {
  Overview: [
    ["about", "About your university", "", 5],
    ["est", "Established year", "", 1],
    ["fees", "Total fees (₹ lakh)", "", 1],
  ],
  Courses: [
    [
      "courses",
      "Courses",
      "One per line: Course | Duration | Eligibility | Fee in lakh",
      8,
    ],
  ],
  Admission: [
    ["exam", "Entrance exam", "", 1],
    ["elig", "Eligibility", "", 1],
    ["steps", "Admission steps", "One step per line", 5],
  ],
  Placements: [
    ["avg", "Average package (LPA)", "", 1],
    ["high", "Highest package (LPA)", "", 1],
    ["rate", "Placement rate (%)", "", 1],
    ["rec", "Top recruiters", "One per line", 5],
  ],
  Scholarships: [["scholarship", "Scholarships", "", 4]],
  FAQs: [["faqs", "Questions", "One per line: Question | Answer", 8]],
};

export function parse(key, v) {
  if (key === "courses")
    return cells(v).map(([n, dur = "", el = "", fee = ""]) => ({
      n,
      dur,
      el,
      fee: Number(fee) || null,
    }));
  if (key === "faqs") return cells(v).map(([q, ...a]) => [q, a.join(" | ")]);
  if (key === "steps" || key === "rec") return lines(v);
  return v.trim();
}
export function format(key, v) {
  if (!v) return "";
  if (key === "courses")
    return v.map((c) => [c.n, c.dur, c.el, c.fee ?? ""].join(" | ")).join("\n");
  if (key === "faqs") return v.map((f) => f.join(" | ")).join("\n");
  return Array.isArray(v) ? v.join("\n") : String(v);
}
