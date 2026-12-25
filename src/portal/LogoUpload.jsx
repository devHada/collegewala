import React, { useState } from "react";
import { compressLogo } from "../lib/compressImage.js";

export default function LogoUpload({ logo, onSave }) {
  const [error, setError] = useState("");
  const save = (next) => {
    try {
      onSave(next);
      setError("");
    } catch (x) {
      setError(x.message);
    }
  };
  async function pick(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      save(await compressLogo(file));
    } catch (x) {
      setError(x.message);
    }
  }
  return (
    <section className="admin-section logo-upload">
      <div className="logo-preview">
        {logo ? <img src={logo} alt="University logo" /> : <span>No logo</span>}
      </div>
      <div>
        <h2>University logo</h2>
        <p className="dash-note">
          Square PNG with a clear background works best.
        </p>
        <label className="ghost sm logo-pick">
          {logo ? "Change logo" : "Upload logo"}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={pick}
          />
        </label>
        {logo && (
          <button
            type="button"
            className="logo-remove"
            onClick={() => save("")}
          >
            Remove
          </button>
        )}
        {error && <p className="form-error">{error}</p>}
      </div>
    </section>
  );
}
