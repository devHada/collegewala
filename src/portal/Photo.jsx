import React from "react";
import { useState } from "react";
import { useWiki } from "../wiki.js";
import Cover from "./Cover.jsx";
export default function Photo({ c, tall }) {
  const w = useWiki(c.name),
    [fit, setFit] = useState("cover"),
    [bad, setBad] = useState(false);
  if (c.photos?.[0])
    return (
      <div className={"photo" + (tall ? " tall" : "")}>
        <img
          src={c.photos[0].src || c.photos[0]}
          alt={`${c.name} campus`}
          loading="lazy"
          style={{ objectFit: "cover" }}
        />
      </div>
    );
  if (!w?.img || bad) return <Cover c={c} tall={tall} />;
  return (
    <div className={"photo" + (tall ? " tall" : "")}>
      <img
        src={w.img}
        alt={c.name}
        loading="lazy"
        style={{ objectFit: fit }}
        onError={() => setBad(true)}
        onLoad={(e) =>
          setFit(
            e.target.naturalWidth / e.target.naturalHeight < 1.2
              ? "contain"
              : "cover",
          )
        }
      />
    </div>
  );
}
export function Logo({ c }) {
  let h = "";
  try {
    h = new URL(c.site).hostname;
  } catch {}
  const [x, setX] = useState(!h);
  if (c.logo)
    return (
      <span className="logo2">
        <img alt={`${c.name} logo`} src={c.logo} />
      </span>
    );
  return (
    <span className="logo2">
      {x ? (
        <span className="crest">{c.short.slice(0, 2)}</span>
      ) : (
        <img
          alt={`${c.name} logo`}
          src={`https://www.google.com/s2/favicons?domain=${h}&sz=128`}
          onError={() => setX(true)}
        />
      )}
    </span>
  );
}
