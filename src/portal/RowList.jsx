import React from "react";

// Add/remove wali rows: courses aur FAQs dono ke liye
export default function RowList({ rows, columns, addLabel, onChange }) {
  const set = (i, key, value) =>
    onChange(rows.map((r, n) => (n === i ? { ...r, [key]: value } : r)));
  return (
    <div className="rows">
      {rows.map((row, i) => (
        <div className="row-card" key={i}>
          {columns.map(([key, label, placeholder]) => (
            <label key={key} className={`col-${key}`}>
              {label}
              <input
                type={key === "fee" ? "number" : "text"}
                step="any"
                value={row[key] ?? ""}
                placeholder={placeholder}
                onChange={(e) => set(i, key, e.target.value)}
              />
            </label>
          ))}
          <button
            type="button"
            className="row-remove"
            onClick={() => onChange(rows.filter((_, n) => n !== i))}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className="ghost sm"
        onClick={() => onChange([...rows, {}])}
      >
        {addLabel}
      </button>
    </div>
  );
}
