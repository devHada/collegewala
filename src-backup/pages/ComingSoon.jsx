import React from "react";
import { Link } from "react-router-dom";

export default function ComingSoon({ title = "This page" }) {
  return (
    <section className="soon-page">
      <span className="soon-badge">Coming soon</span>
      <h1>{title} is on its way ✈️</h1>
      <p>
        We're verifying data on universities, visas and scholarships. Going live
        soon.
      </p>
      <div className="acts">
        <Link to="/colleges" className="btn">
          Explore Indian colleges
        </Link>
        <Link to="/" className="ghost">
          Back to home
        </Link>
      </div>
    </section>
  );
}
