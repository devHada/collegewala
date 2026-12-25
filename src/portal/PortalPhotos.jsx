import React, { useState } from "react";
import { compressDemoImage } from "../lib/compressImage.js";

const MAX = 4;

export default function PortalPhotos({ photos, onSave }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const save = (next) => {
    try {
      onSave(next);
      setError("");
    } catch (x) {
      setError(x.message);
    }
  };
  async function add(e) {
    const files = [...e.target.files];
    e.target.value = "";
    if (photos.length + files.length > MAX)
      return setError(`You can keep up to ${MAX} photos.`);
    setBusy(true);
    try {
      save([...photos, ...(await Promise.all(files.map(compressDemoImage)))]);
    } catch (x) {
      setError(x.message);
    }
    setBusy(false);
  }
  return (
    <section className="admin-section">
      <p className="dash-note">
        {photos.length} of {MAX} photos. The first one is your cover.
      </p>
      {error && <p className="form-error">{error}</p>}
      <div className="photo-grid">
        {photos.map((p, i) => (
          <figure key={`${p.name}-${i}`}>
            <img src={p.src} alt={p.name || "Campus"} />
            <figcaption>
              {i === 0 ? (
                <b>Cover</b>
              ) : (
                <button
                  type="button"
                  onClick={() => save([p, ...photos.filter((_, n) => n !== i)])}
                >
                  Make cover
                </button>
              )}
              <button
                type="button"
                onClick={() => save(photos.filter((_, n) => n !== i))}
              >
                Remove
              </button>
            </figcaption>
          </figure>
        ))}
        {photos.length < MAX && (
          <label className="photo-add">
            {busy ? "Adding…" : "Add photos"}
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={add}
              disabled={busy}
            />
          </label>
        )}
      </div>
    </section>
  );
}
