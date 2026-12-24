// Demo: admin ke changes isi browser ke localStorage me
import { INDIA } from "../data.js";

const KEY = "collegewalle:colleges:v1";

export function loadColleges() {
  try {
    const rows = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(rows)) return rows;
  } catch {}
  return INDIA.map((c) => ({ ...c }));
}
export const saveColleges = (rows) =>
  localStorage.setItem(KEY, JSON.stringify(rows));

// App load hone se pehle chalta hai, taaki saare pages naya data dekhein
const visible = loadColleges().filter((c) => !c.hidden);
if (visible.length) INDIA.splice(0, INDIA.length, ...visible);
