import React from "react";

const FIELDS = [
  "name",
  "short",
  "city",
  "state",
  "stream",
  "fees",
  "rating",
  "est",
  "courses",
  "scholarship",
  "site",
];
const NUMBERS = ["fees", "rating", "est"];

export default function CollegeForm({ college, onSave, onCancel }) {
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
    <form className="groq-key-form" onSubmit={submit}>
      {FIELDS.map((k) => (
        <label key={k}>
          {k}
          <input
            name={k}
            required={["name", "city", "state", "stream"].includes(k)}
            defaultValue={[college[k] ?? ""].flat().join(", ")}
          />
        </label>
      ))}
      <button className="btn sm">Save college</button>
      <button type="button" className="ghost sm" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}
