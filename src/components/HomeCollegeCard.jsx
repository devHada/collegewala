import React from "react";
import { Link } from "react-router-dom";
import Photo, { Logo } from "./Photo.jsx";

export default function HomeCollegeCard({ c }) {
  return (
    <Link to={`/college/${c.id}`} className="hcc" aria-label={`Open ${c.name}`}>
      <div className="hcc-photo">
        <Photo c={c} />
        <Logo c={c} />
      </div>
      <div className="hcc-info">
        <h3>{c.name}</h3>
        <small>{c.city}</small>
      </div>
      <span className="hcc-go">↗</span>
    </Link>
  );
}
