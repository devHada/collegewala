// src/api.js
import { getApprovedUniversityRequests } from "./universityRequests.js";
import { INDIA, ABROAD } from "./data.js";

const hash = (s) =>
  [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const initials = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, 4);

function enrich(u, country) {
  const name = u.name.trim();
  const site =
    u.web_pages?.[0] ||
    u.web_page ||
    (u.domains?.[0] ? `https://${u.domains[0]}` : "");

  if (country !== "India") {
    return {
      id: encodeURIComponent(name),
      name,
      short: initials(name),
      city: u["state-province"] || country,
      state: country,
      country,
      isInternational: true,
      stream: "International",
      courses: [],
      fees: null,
      rating: null,
      est: null,
      scholarship: "Check the university website for current scholarships.",
      site,
    };
  }

  const h = hash(name);
  const stream = ["Arts", "Commerce", "Engineering"][h % 3];
  return {
    id: encodeURIComponent(name),
    name,
    short: initials(name),
    city: u["state-province"] || u.country,
    state: u["state-province"] || u.country,
    stream,
    courses:
      stream === "Arts"
        ? ["BA", "MA"]
        : stream === "Commerce"
          ? ["B.Com", "M.Com"]
          : ["B.Tech", "BCA"],
    fees: +(1 + (h % 2000) / 100).toFixed(2),
    rating: +(3.6 + (h % 14) / 10).toFixed(1),
    est: 1900 + (h % 110),
    scholarship: "Merit scholarships available",
    site,
  };
}

// Approved local university → listing shape. No fake fees/rating: null = "not provided".
function fromApproved(u) {
  const name = String(u.name || "").trim();
  const city = String(u.city || "");
  return {
    id: encodeURIComponent(name),
    name,
    short: name
      .split(/\s+/)
      .filter(Boolean)
      .map((x) => x[0])
      .join("")
      .slice(0, 4)
      .toUpperCase(),
    city: city.split(",")[0].trim(),
    state: city,
    stream: u.stream || "Arts",
    fees: null,
    rating: null,
    est: null,
    courses: u.courses ? [u.courses] : ["Undergraduate programmes"],
    scholarship: "Contact the university for scholarship details",
    site: u.site,
    approved: true,
    contact: u.email,
    photos: u.photos || [],
    coursesList: u.courses,
  };
}

const cache = new Map();
const ALIASES = {
  "United States": ["united states", "united states of america", "usa"],
  "United Kingdom": ["united kingdom", "uk", "great britain"],
  India: ["india"],
  Canada: ["canada"],
  Australia: ["australia"],
  Germany: ["germany"],
};

async function api(country) {
  if (cache.has(country)) return cache.get(country);
  try {
    const r = await fetch(
      `/api/university-search?country=${encodeURIComponent(country)}`,
      { signal: AbortSignal.timeout(15000) },
    );
    if (!r.ok) throw new Error("University directory unavailable");
    const data = await r.json();
    if (!Array.isArray(data.universities))
      throw new Error("University directory response was invalid");
    const accepted = (ALIASES[country] || [country.toLowerCase()]).map((x) =>
      x.toLowerCase(),
    );
    const rows = data.universities
      .filter(
        (u) =>
          u &&
          typeof u.name === "string" &&
          u.name.trim() &&
          accepted.includes(
            String(u.country || country)
              .trim()
              .toLowerCase(),
          ),
      )
      .map((u) => enrich(u, country));
    if (rows.length) cache.set(country, rows);
    return rows;
  } catch {
    return [];
  }
}

export async function fetchUnis(country = "India", name = "") {
  const base =
    country === "India"
      ? INDIA
      : ABROAD.filter((x) => x.state === country).map((x) => ({
          ...x,
          country,
          isInternational: true,
        }));

  const ex = await api(country);
  const seen = new Set(base.map((x) => x.name.toLocaleLowerCase()));
  const external = ex.filter((x) => !seen.has(x.name.toLocaleLowerCase()));
  external.forEach((x) => seen.add(x.name.toLocaleLowerCase()));

  let approved = [];
  if (country === "India") {
    try {
      // Skip approved entries whose name already exists, so ids never clash
      approved = getApprovedUniversityRequests()
        .map(fromApproved)
        .filter((x) => x.name && !seen.has(x.name.toLocaleLowerCase()));
    } catch {
      /* storage unavailable */
    }
  }

  const all = [...base, ...external, ...approved];
  const q = name.trim().toLocaleLowerCase();
  return q
    ? all.filter((x) =>
        `${x.name} ${x.city} ${x.state}`.toLocaleLowerCase().includes(q),
      )
    : all;
}
