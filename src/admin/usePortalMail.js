import { useState } from "react";
import { updateUniversityRequest } from "../universityRequests.js";
import { readJson } from "../lib/readJson.js";

// Access code ko university ke email par bhejta hai aur status yaad rakhta hai
export function usePortalMail(onSent) {
  const [mail, setMail] = useState({});
  const set = (id, value) => setMail((m) => ({ ...m, [id]: value }));

  async function sendCode(row) {
    set(row.id, { sending: true });
    try {
      const res = await fetch("/api/admin/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: row.email,
          name: row.name,
          code: row.portalCode,
        }),
      });
      const data = await readJson(res);
      if (!res.ok) throw new Error(data.error || "Email could not be sent.");
      updateUniversityRequest(row.id, { codeSentAt: new Date().toISOString() });
      onSent();
      set(row.id, {});
    } catch (e) {
      set(row.id, { error: e.message });
    }
  }

  return { mail, sendCode };
}
