// College page ke sections. Field: [key, label, type, placeholder]
export const SECTIONS = [
  [
    "About",
    [
      [
        "about",
        "About your university",
        "area",
        "Campus, history, what you are known for",
      ],
      ["est", "Established year", "number", "1998"],
      ["fees", "Total fees (₹ lakh)", "number", "4.5"],
    ],
  ],
  ["Courses", [["courses", "Courses", "courses"]]],
  [
    "Admission",
    [
      ["exam", "Entrance exam", "text", "JEE Main"],
      ["elig", "Eligibility", "text", "12th pass with 60%"],
      ["steps", "Admission steps (one per line)", "lines", "Apply online"],
    ],
  ],
  [
    "Placements",
    [
      ["avg", "Average package (LPA)", "number", "6.5"],
      ["high", "Highest package (LPA)", "number", "24"],
      ["rate", "Placement rate (%)", "number", "85"],
      ["rec", "Top recruiters (one per line)", "lines", "Company name"],
    ],
  ],
  [
    "Scholarships",
    [["scholarship", "Scholarships", "area", "Who gets it and how much"]],
  ],
  ["FAQs", [["faqs", "Common questions", "faqs"]]],
];

const FIELDS = SECTIONS.flatMap(([, fields]) => fields);

export const toDraft = (page = {}) =>
  Object.fromEntries(
    FIELDS.map(([k, , type]) => {
      const v = page[k];
      if (type === "courses")
        return [k, (v || []).map((c) => ({ ...c, fee: c.fee ?? "" }))];
      if (type === "faqs") return [k, (v || []).map(([q, a]) => ({ q, a }))];
      if (type === "lines") return [k, (v || []).join("\n")];
      return [k, v ?? ""];
    }),
  );

export const toPage = (draft) =>
  Object.fromEntries(
    FIELDS.map(([k, , type]) => {
      const v = draft[k];
      if (type === "courses")
        return [
          k,
          v
            .filter((c) => c.n?.trim())
            .map((c) => ({ ...c, fee: Number(c.fee) || null })),
        ];
      if (type === "faqs")
        return [
          k,
          v
            .filter((f) => f.q?.trim())
            .map((f) => [f.q.trim(), (f.a || "").trim()]),
        ];
      if (type === "lines")
        return [
          k,
          v
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
        ];
      return [k, String(v).trim()];
    }),
  );

export const isDone = (fields, draft) =>
  fields.some(([k]) =>
    Array.isArray(draft[k]) ? draft[k].length : String(draft[k]).trim(),
  );
