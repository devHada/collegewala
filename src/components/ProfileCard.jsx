import React, { useState } from "react";
import { useStore } from "../store.jsx";
import { updateName } from "../lib/auth.js";
import { compressDemoImage } from "../lib/compressImage.js";

const small = "rounded-xl border-0 px-3 py-2 font-bold cursor-pointer";

export default function ProfileCard() {
  const { user, setUser } = useStore();
  const key = `cw_photo_${user.email}`;
  const [photo, setPhoto] = useState(() => localStorage.getItem(key) || "");
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [msg, setMsg] = useState("");

  async function upload(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setMsg("");
    if (!file.type.startsWith("image/")) return setMsg("Choose an image file.");
    try {
      const { src } = await compressDemoImage(file);
      localStorage.setItem(key, src);
      setPhoto(src);
    } catch {
      setMsg("Could not save this photo. Try a smaller one.");
    }
  }
  const remove = () => {
    localStorage.removeItem(key);
    setPhoto("");
  };
  function save(e) {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return setMsg("Name cannot be empty.");
    updateName(user.email, clean);
    setUser({ ...user, name: clean });
    setEditing(false);
    setMsg("");
  }

  return (
    <div className="text-center">
      <div className="mx-auto grid h-28 w-28 place-items-center overflow-hidden rounded-full bg-navy text-4xl font-bold text-white">
        {photo ? (
          <img
            src={photo}
            alt="Your profile"
            className="h-full w-full object-cover"
          />
        ) : (
          (user.name || "S")[0].toUpperCase()
        )}
      </div>
      <div className="mt-3 flex justify-center gap-2">
        <label
          className={`${small} bg-tint text-navy focus-within:outline-2 focus-within:outline-solid focus-within:outline-orange`}
        >
          {photo ? "Change photo" : "Add photo"}
          <input
            type="file"
            accept="image/*"
            onChange={upload}
            className="sr-only"
          />
        </label>
        {photo && (
          <button
            type="button"
            onClick={remove}
            className={`${small} bg-transparent text-slate-500`}
          >
            Remove
          </button>
        )}
      </div>

      {editing ? (
        <form onSubmit={save} className="mt-4 flex gap-2">
          <input
            autoFocus
            aria-label="Your name"
            value={name}
            maxLength={40}
            onChange={(e) => setName(e.target.value)}
            className="min-w-0 flex-1 rounded-xl border border-solid border-slate-300 px-3 py-2"
          />
          <button className={`${small} bg-navy text-white`}>Save</button>
        </form>
      ) : (
        <>
          <h1 className="mb-0 mt-4 break-words text-xl text-navy">
            {user.name}
          </h1>
          <button
            type="button"
            onClick={() => {
              setName(user.name);
              setEditing(true);
            }}
            className="border-0 bg-transparent p-0 text-sm text-orange-d underline cursor-pointer"
          >
            Edit name
          </button>
        </>
      )}
      <p className="m-0 mt-1 break-all text-sm text-slate-500">{user.email}</p>
      {msg && (
        <p role="alert" className="text-sm text-orange-d">
          {msg}
        </p>
      )}
    </div>
  );
}
