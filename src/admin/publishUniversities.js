// Approved universities ka apna data college pages pe lagata hai (demo: isi browser me)
import { INDIA } from "../data.js";
import { getApprovedUniversityRequests } from "../universityRequests.js";

const clean = (o) =>
  Object.fromEntries(
    Object.entries(o).filter(([, v]) => (Array.isArray(v) ? v.length : v)),
  );

for (const u of getApprovedUniversityRequests()) {
  const { about, scholarship, fees, est, ...custom } = u.page || {};
  let college = INDIA.find(
    (c) => c.name.toLowerCase() === u.name.trim().toLowerCase(),
  );
  if (!college) {
    college = {
      id: encodeURIComponent(u.name.trim()),
      name: u.name.trim(),
      short: u.name.trim(),
      city: u.city,
      state: "",
      stream: u.stream || "Engineering",
      fees: 0,
      courses: [],
    };
    INDIA.push(college);
  }
  Object.assign(
    college,
    clean({
      site: u.site,
      about,
      scholarship,
      fees: Number(fees),
      est: Number(est),
      photos: u.photos,
      logo: u.logo,
    }),
  );
  college.custom = clean(custom);
  if (custom.courses?.length) college.courses = custom.courses.map((c) => c.n);
}
