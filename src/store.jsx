import React, { createContext, useContext, useState, useEffect } from "react";

const Ctx = createContext();
export const useStore = () => useContext(Ctx);
const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
const save = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => load("user", null));
  const [prefs, setPrefs] = useState(() => load("prefs", null));
  const [onboarding, setOnboarding] = useState(() =>
    load("onboarding", "none"),
  );
  const [gate, setGate] = useState(false);
  const [compare, setCompare] = useState([]);

  useEffect(() => save("user", user), [user]);
  useEffect(() => save("prefs", prefs), [prefs]);
  useEffect(() => save("onboarding", onboarding), [onboarding]);

  // logout ya admin login par student ki pasand hata do
  useEffect(() => {
    if (user?.role === "student") return;
    setPrefs(null);
    setOnboarding("none");
  }, [user]);

  const toggle = (c) =>
    setCompare((p) =>
      p.find((x) => x.id === c.id)
        ? p.filter((x) => x.id !== c.id)
        : p.length >= 4
          ? (alert("Max 4 colleges"), p)
          : [...p, c],
    );

  return (
    <Ctx.Provider
      value={{
        user,
        setUser,
        prefs,
        setPrefs,
        onboarding,
        setOnboarding,
        gate,
        setGate,
        compare,
        toggle,
        clear: () => setCompare([]),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
