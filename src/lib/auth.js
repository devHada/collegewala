// Demo auth: accounts sirf is browser mein. Password ka hash save hota hai, password nahi.
const KEY = "cw_demo_accounts";
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
};
const hash = async (text) =>
  [
    ...new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)),
    ),
  ]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
const toUser = (email, name, provider) => ({
  role: "student",
  email,
  name,
  provider,
});

export async function signUp({ name, email, password }) {
  const id = email.trim().toLowerCase();
  const all = read();
  if (all[id])
    throw Error("This email already has an account. Log in instead.");
  all[id] = {
    name: name.trim() || id.split("@")[0],
    pass: await hash(id + password),
  };
  localStorage.setItem(KEY, JSON.stringify(all));
  return toUser(id, all[id].name, "email");
}
export async function logIn({ email, password }) {
  const id = email.trim().toLowerCase();
  const found = read()[id];
  if (!found) throw Error("No account with this email. Sign up first.");
  if (found.pass !== (await hash(id + password)))
    throw Error("Wrong password.");
  return toUser(id, found.name, "email");
}
export async function signInWithGoogle() {
  return toUser("demo@collegewalle.in", "Demo Student", "google");
}
export async function resetPassword() {
  throw Error(
    "Password reset is not available in this demo. Sign up with another email.",
  );
}
export const logOut = () => {};
export function updateName(email, name) {
  const all = read();
  if (!all[email]) return;
  all[email].name = name;
  localStorage.setItem(KEY, JSON.stringify(all));
}
