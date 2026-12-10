// Run once from the project root:  node theme.mjs
// Recolours green/maroon to the logo's navy and gold to its orange. Backups go to theme-backup/.
import fs from "node:fs";
import path from "node:path";
const walk = (d) =>
  fs
    .readdirSync(d, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)],
    );
function hsl([r, g, b]) {
  const M = Math.max(r, g, b),
    m = Math.min(r, g, b),
    l = (M + m) / 2,
    d = M - m;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1)),
    h =
      M === r
        ? ((g - b) / d + 6) % 6
        : M === g
          ? (b - r) / d + 2
          : (r - g) / d + 4;
  return [h * 60, s, l];
}
function hex(h, s, l) {
  const a = s * Math.min(l, 1 - l),
    f = (n) => {
      const k = (n + h / 30) % 12;
      return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))))
        .toString(16)
        .padStart(2, "0");
    };
  return "#" + f(0) + f(8) + f(4);
}
function convert(all, raw) {
  const short = raw.length < 6,
    full = short ? [...raw].map((c) => c + c).join("") : raw,
    alpha = full.slice(6);
  const [h, s, l] = hsl(
    [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255),
  );
  if (s < 0.06) return all;
  if ((h >= 60 && h <= 200) || h >= 325)
    return hex(218, l < 0.45 && s > 0.2 ? 0.62 : Math.min(s, 0.55), l) + alpha; // navy
  if (h >= 20 && h <= 55 && s > 0.4 && l > 0.3 && l < 0.72)
    return hex(28, 0.88, Math.min(Math.max(l, 0.45), 0.55)) + alpha; // orange
  return all;
}
const MARK = "/* cw-theme */";
const EXTRA = `
${MARK}
:root{--p:#13284f;--pd:#0c1a36;--accent:#f07f1a;--bg:#fbfaf7}
.btn,.auth-submit,.nav-account .nav-login,.aip-btn,.nav-mobile-search form button{background:#f07f1a;color:#fff}
.btn:hover,.auth-submit:hover,.nav-account .nav-login:hover,.aip-btn:hover{background:#d96c0b;color:#fff}
.eyebrow,.main-nav a.active,.main-nav a:hover{color:#d96c0b}
.prog,.pre .pre-track i{background:#f07f1a}.cur{border-color:#f07f1a}
:focus-visible{outline-color:#f07f1a!important}
`;
if (!fs.existsSync("src/styles.css")) {
  console.error("Run this from the project root.");
  process.exit(1);
}
if (fs.readFileSync("src/styles.css", "utf8").includes(MARK)) {
  console.log("Theme already applied.");
  process.exit(0);
}
let changed = 0;
for (const file of walk("src").filter((f) => /\.(css|jsx)$/.test(f))) {
  const old = fs.readFileSync(file, "utf8");
  let next = old.replace(
    /#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-zA-Z_-])/g,
    convert,
  );
  if (file === path.join("src", "styles.css")) next += EXTRA;
  if (next === old) continue;
  const copy = path.join("theme-backup", file);
  fs.mkdirSync(path.dirname(copy), { recursive: true });
  fs.writeFileSync(copy, old);
  fs.writeFileSync(file, next);
  changed++;
  console.log("updated", file);
}
console.log(changed, "files updated");
