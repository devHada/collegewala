// src/universityRequests.js
// Demo-only university workflow stored in this browser's localStorage.
const STORAGE_KEY = "collegewalle:university-requests:v1";
const SESSION_KEY = "collegewalle:university-session";

const sameId = (a, b) => String(a) === String(b);

function newId() {
  return (
    globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}

// 8-char code without confusing letters (0/O, 1/I/L)
function newPortalCode() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = globalThis.crypto?.getRandomValues
    ? globalThis.crypto.getRandomValues(new Uint8Array(8))
    : Array.from({ length: 8 }, () => Math.floor(Math.random() * 256));
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

export function getUniversityRequests() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function save(rows) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  } catch (e) {
    if (e?.name === "QuotaExceededError") {
      throw new Error(
        "Browser storage is full. Remove a photo or clear old demo data and try again.",
      );
    }
    throw e;
  }
  return rows;
}

export function submitUniversityRequest(entry) {
  const rows = getUniversityRequests();
  const email = String(entry.email || "")
    .trim()
    .toLowerCase();
  if (rows.some((r) => String(r.email || "").toLowerCase() === email)) {
    throw new Error(
      "A request with this contact email already exists in this browser.",
    );
  }
  const record = {
    ...entry,
    email,
    id: newId(),
    submitted: new Date().toISOString(),
    status: "Pending review",
  };
  save([record, ...rows]);
  return record;
}

// Returns the full list (Admin uses it to refresh)
export function approveUniversityRequest(id) {
  const rows = getUniversityRequests();
  if (!rows.some((row) => sameId(row.id, id)))
    throw new Error("Request not found in this browser storage.");
  return save(
    rows.map((row) =>
      sameId(row.id, id)
        ? {
            ...row,
            status: "Approved",
            portalCode: row.portalCode || newPortalCode(),
          }
        : row,
    ),
  );
}

// Returns the full list (Admin uses it to refresh)
export function generateUniversityPortalCode(id) {
  const rows = getUniversityRequests();
  const row = rows.find((x) => sameId(x.id, id));
  if (!row || row.status !== "Approved")
    throw new Error("Approve this university before generating a portal code.");
  if (row.portalCode) return rows;
  return save(
    rows.map((x) =>
      sameId(x.id, id) ? { ...x, portalCode: newPortalCode() } : x,
    ),
  );
}

export function getApprovedUniversityRequests() {
  return getUniversityRequests().filter((row) => row.status === "Approved");
}

// Returns the UPDATED ROW (not the list) — the portal stores it as the current university
export function updateUniversityRequest(id, changes) {
  const rows = getUniversityRequests();
  const current = rows.find((row) => sameId(row.id, id));
  if (!current) throw new Error("University profile not found.");
  const updated = {
    ...current,
    ...changes,
    id: current.id,
    email: current.email,
    status: current.status,
    portalCode: current.portalCode,
  };
  save(rows.map((row) => (sameId(row.id, id) ? updated : row)));
  return updated;
}

export function signInUniversity(email, code) {
  const row = getApprovedUniversityRequests().find(
    (x) =>
      String(x.email || "").toLowerCase() === email.trim().toLowerCase() &&
      x.portalCode === code.trim().toUpperCase(),
  );
  if (!row) throw new Error("Email or university access code did not match.");
  localStorage.setItem(SESSION_KEY, row.id);
  return row;
}

export function getUniversitySession() {
  const id = localStorage.getItem(SESSION_KEY);
  if (!id) return null;
  return (
    getApprovedUniversityRequests().find((row) => sameId(row.id, id)) || null
  );
}

export function signOutUniversity() {
  localStorage.removeItem(SESSION_KEY);
}
