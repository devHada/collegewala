// DEMO: packages, rates, recruiters and course fees are made-up sample values. Replace before launch.
const S = {
  Engineering: [10, ["Google", "Microsoft", "Amazon", "Adobe"]],
  MBA: [26, ["McKinsey", "BCG", "Deloitte", "HUL"]],
  Medical: [12, ["AIIMS", "Apollo", "Fortis", "Govt. hospitals"]],
  Law: [14, ["AZB & Partners", "Khaitan & Co", "Trilegal"]],
  Design: [10, ["Titan", "Tata Elxsi", "Myntra"]],
  Commerce: [7, ["Deloitte", "EY", "KPMG", "PwC"]],
  Arts: [6, ["Teach For India", "Media houses", "NGOs"]],
};
const T = {
  Engineering: { ex: "JEE Advanced / JEE Main", el: "10+2 with PCM" },
  MBA: { ex: "CAT / GMAT", el: "Bachelor's degree" },
  Medical: { ex: "NEET UG / NEET PG", el: "10+2 with PCB" },
  Law: { ex: "CLAT / AILET", el: "10+2" },
  Design: { ex: "NID DAT / NIFT / UCEED", el: "10+2 any stream" },
  Commerce: { ex: "CUET UG", el: "10+2" },
  Arts: { ex: "CUET UG", el: "10+2 any stream" },
};
// Add entries only after checking nirfindia.org, and show the year with them.
export const NIRF = {};
const PG =
  /^(M\.|M\.?Tech|MBA|PGP|PGDM|MD|MA|MSc|MS|MPhil|M\.Plan|LLM|PhD|DPhil)/;
export function details(c) {
  const t = T[c.stream] || T.Arts;
  const [base, rec] = S[c.stream] || S.Arts,
    r = c.rating || 4,
    avg = +(base * (0.6 + (r - 3.6) * 0.6)).toFixed(1);
  return {
    exam: t.ex,
    elig: t.el,
    avg,
    high: +(avg * 3.4).toFixed(1),
    rate: Math.min(98, Math.round(78 + (r - 4) * 22)),
    rec,
    nirf: NIRF[c.name],
    courses: (c.courses || []).map((n, i) => ({
      n,
      dur: PG.test(n) ? "2 Years" : "4 Years",
      fee: c.fees ? +(c.fees * (i ? 0.6 : 1)).toFixed(2) : null,
      el: PG.test(n) ? "Bachelor's degree or higher" : t.el,
    })),
    steps: [
      "Check eligibility on the official website",
      "Apply or register for the required entrance exam",
      "Complete the selection or counselling round",
      "Verify documents and pay the fee",
    ],
    faqs: [
      [
        `What is the fee at ${c.name}?`,
        c.fees
          ? `Our listed figure is about ₹${c.fees} lakh. Please confirm it on the official website.`
          : "Please check the official website.",
      ],
      [
        "Which exam is usually needed?",
        `Commonly ${t.ex}. It can differ by course, so check the admission notice.`,
      ],
      [
        "Are scholarships available?",
        c.scholarship
          ? `${c.scholarship}. Confirm the current rules with the institution.`
          : "Check with the institution.",
      ],
      [
        `Where is ${c.short || c.name} located?`,
        [c.city, c.state].filter(Boolean).join(", ") + ".",
      ],
    ],
  };
}
