import React, { useEffect, useRef } from "react";

const FIELDS = [
  ["name", "College name"],
  ["short", "Short name"],
  ["city", "City"],
  ["state", "State"],
  ["stream", "Stream"],
  ["fees", "Fees (₹ lakh)"],
  ["rating", "Rating"],
  ["est", "Established year"],
  ["courses", "Courses (comma separated)"],
  ["scholarship", "Scholarship"],
  ["site", "Website"],
];
const NUMBERS = ["fees", "rating", "est"];
const REQUIRED = ["name", "city", "state", "stream"];

export default function CollegeForm({ college, onSave, onCancel }) {
  const ref = useRef(null);
  useEffect(() => ref.current?.scrollIntoView({ block: "nearest" }), []);

  function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    NUMBERS.forEach((k) => (data[k] = Number(data[k]) || 0));
    data.courses = data.courses
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    onSave({ ...college, ...data });
  }
  return (
    <form ref={ref} className="college-form" onSubmit={submit}>
      <h2>{college.id ? `Edit ${college.name}` : "New college"}</h2>
      {FIELDS.map(([key, label]) => (
        <label key={key}>
          {label}
          <input
            name={key}
            required={REQUIRED.includes(key)}
            defaultValue={[college[key] ?? ""].flat().join(", ")}
          />
        </label>
      ))}
      <div className="form-actions">
        <button className="btn sm">Save college</button>
        <button type="button" className="ghost sm" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
