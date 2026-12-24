import React, { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { fetchUnis } from "../api.js";
import { useStore } from "../store.jsx";
import { useWiki, useGallery } from "../wiki.js";
import { details } from "../detail.js";
import Photo, { Logo } from "../components/Photo.jsx";

const TABS = [
  "Overview",
  "Courses",
  "Admission",
  "Placements",
  "Scholarships",
  "Gallery",
  "FAQs",
];
const place = (c) =>
  [c.city, c.state !== c.city && c.state].filter(Boolean).join(", ");

export default function Detail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const country = searchParams.get("country") || "India";
  const [c, setC] = useState();
  const [notFound, setNotFound] = useState(false);
  const [tab, setTab] = useState(TABS[0]);
  useEffect(() => {
    let live = true;
    setC();
    setNotFound(false);
    setTab(TABS[0]);
    window.scrollTo(0, 0);
    const decoded = decodeURIComponent(id),
      canonical = encodeURIComponent(decoded);
    fetchUnis(country, decoded)
      .then((d) => {
        if (!live) return;
        const found =
          d.find((x) => x.id === canonical) ||
          d.find((x) => x.id === id) ||
          (!searchParams.get("country") ? d[0] : undefined);
        setC(found);
        setNotFound(!found);
      })
      .catch(() => live && setNotFound(true));
    return () => {
      live = false;
    };
  }, [id, country]);
  if (notFound)
    return (
      <main className="sec">
        <div className="card">
          <h1>University not found</h1>
          <p className="m">
            This listing may have changed or is no longer in the directory.
          </p>
          <Link
            className="btn sm"
            to={country === "India" ? "/colleges" : "/study-abroad"}
          >
            Back to {country === "India" ? "colleges" : "Study Abroad"}
          </Link>
        </div>
      </main>
    );
  if (!c) return <div className="sec">Loading university…</div>;
  if (c.isInternational) return <InternationalDetail college={c} />;
  return <Body c={c} tab={tab} setTab={setTab} />;
}

function InternationalDetail({ college: c }) {
  return (
    <main className="sec international-detail">
      <Link className="international-back" to="/study-abroad">
        ← Back to Study Abroad
      </Link>
      <article className="international-card">
        <div className="international-photo">
          <Photo c={c} tall />
        </div>
        <div className="international-copy">
          <span className="eyebrow">{c.country}</span>
          <h1>{c.name}</h1>
          <p className="m">{place(c)}</p>
          <p>
            Courses, entry requirements, fees and deadlines differ by programme.
            Check them with the university.
          </p>
          {c.site && (
            <a className="btn" href={c.site} target="_blank" rel="noreferrer">
              Official university website ↗
            </a>
          )}
          <small>
            Name and website come from a public directory. CollegeWalle has not
            verified admission details.
          </small>
        </div>
      </article>
    </main>
  );
}

function Body({ c, tab, setTab }) {
  const { compare, toggle } = useStore();
  const d = { ...details(c), ...c.custom },
    w = useWiki(c.name),
    g = useGallery(c.name);
  const added = compare.some((x) => x.id === c.id);
  const own = (c.photos || []).map((p) => p.src || p),
    photos = own.length ? own : g;
  // Wikimedia file page shows the photo's author and licence
  const filePage = (u) => {
    if (!u.includes("upload.wikimedia.org")) return;
    const a = u.split("/"),
      i = a.indexOf("thumb"),
      name = i > -1 ? a[i + 4] : a[a.length - 1];
    return `https://${u.includes("/wikipedia/en/") ? "en.wikipedia" : "commons.wikimedia"}.org/wiki/File:${name}`;
  };
  const fee = c.fees ? `₹${c.fees} lakh` : "Not listed";
  const rows = [
    ["Established", c.est],
    ["Location", place(c)],
    ["Stream", c.stream],
    ["Rating (sample)", c.rating && `★ ${c.rating}/5`],
    ["Approx. fees", fee],
    ["Common entrance exam", d.exam],
  ].filter(([, v]) => v);
  return (
    <>
      <div className="banner">
        <Photo c={c} tall />
        <div className="shade" />
      </div>
      <div className="dh">
        <Logo c={c} />
        <div>
          <h1>{c.name}</h1>
          <div className="m">
            📍 {place(c)}
            {c.est && ` · Est. ${c.est}`} · {c.stream}
          </div>
          {c.rating && (
            <div className="chips">
              <span className="badge">★ {c.rating}/5 (sample)</span>
            </div>
          )}
        </div>
        <div className="acts">
          <Link className="btn" to="/counselling">
            Get guidance
          </Link>
          {c.site && (
            <a className="ghost" href={c.site} target="_blank" rel="noreferrer">
              Official website ↗
            </a>
          )}
          <button className="ghost" onClick={() => toggle(c)}>
            {added ? "Remove from compare" : "+ Compare"}
          </button>
        </div>
      </div>
      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t}
            className={t === tab ? "on" : ""}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="dg">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="stack"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {tab === "Overview" && (
              <>
                <div className="card">
                  <h3>About {c.short || c.name}</h3>
                  <p>
                    {c.about ||
                      w?.extract ||
                      `${c.name} is listed under ${c.stream} in ${place(c)}.`}
                  </p>
                  {!c.about && w?.extract && w.url && (
                    <small className="m">
                      Source:{" "}
                      <a href={w.url} target="_blank" rel="noreferrer">
                        Wikipedia
                      </a>{" "}
                      (CC BY-SA)
                    </small>
                  )}
                </div>
                <div className="card">
                  <h3>At a glance</h3>
                  <table>
                    <tbody>
                      {rows.map(([k, v]) => (
                        <tr key={k}>
                          <td className="m">{k}</td>
                          <td>
                            <b>{v}</b>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
            {tab === "Courses" && (
              <div className="card sc">
                <h3>Courses</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Course</th>
                      <th>Duration</th>
                      <th>Eligibility</th>
                      <th>Fees (sample)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.courses.map((x) => (
                      <tr key={x.n}>
                        <td>
                          <b>{x.n}</b>
                        </td>
                        <td>{x.dur}</td>
                        <td>{x.el}</td>
                        <td>{x.fee ? `₹${x.fee} lakh` : "Not listed"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <small className="m">
                  Sample figures for demo. Check the official website.
                </small>
              </div>
            )}
            {tab === "Admission" && (
              <div className="card">
                <h3>Admission steps</h3>
                <ol className="steps">
                  {d.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <p className="m">
                  Common exam: {d.exam}. Rules differ by course.
                </p>
              </div>
            )}
            {tab === "Placements" && (
              <div className="card">
                <h3>Placements (sample data)</h3>
                <div className="kv big">
                  <div>
                    <b>{d.avg} LPA</b>
                    <small>Average package</small>
                  </div>
                  <div>
                    <b>{d.high} LPA</b>
                    <small>Highest package</small>
                  </div>
                  <div>
                    <b>{d.rate}%</b>
                    <small>Placement rate</small>
                  </div>
                </div>
                <h4>Example recruiters</h4>
                <div className="chips">
                  {d.rec.map((r) => (
                    <span className="chip" key={r}>
                      {r}
                    </span>
                  ))}
                </div>
                <small className="m">
                  Demo values only, not official figures.
                </small>
              </div>
            )}
            {tab === "Scholarships" && (
              <div className="card">
                <h3>Scholarships</h3>
                <p>🎓 {c.scholarship || "Check with the institution."}</p>
                <Link className="btn sm" to="/counselling">
                  Ask about it
                </Link>
              </div>
            )}
            {tab === "Gallery" && (
              <div className="gal">
                {photos.length ? (
                  photos.map((s) => (
                    <figure key={s}>
                      <img
                        src={s}
                        alt={`${c.name} campus`}
                        loading="lazy"
                        onError={(e) => e.target.parentNode.remove()}
                      />
                      {filePage(s) && (
                        <figcaption className="m">
                          <a
                            href={filePage(s)}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Photo credit & licence
                          </a>
                        </figcaption>
                      )}
                    </figure>
                  ))
                ) : (
                  <p className="m">No photos added yet.</p>
                )}
              </div>
            )}
            {tab === "FAQs" &&
              d.faqs.map(([q, a]) => (
                <details key={q} className="card">
                  <summary>
                    <b>{q}</b>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
          </motion.div>
        </AnimatePresence>
        <aside className="card side2">
          <h3>Need help deciding?</h3>
          <p className="m">Ask about admission, fees or scholarships.</p>
          <Link className="btn" to="/counselling">
            Go to counselling
          </Link>
        </aside>
      </div>
    </>
  );
}
