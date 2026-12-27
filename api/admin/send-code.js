import { isAdminRequest } from "../../lib/admin-session.js";
import { sendMail } from "../../lib/send-mail.js";

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!isAdminRequest(req))
    return res.status(401).json({ error: "Administrator sign in required." });

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
  } catch {
    return res.status(400).json({ error: "Request body must be valid JSON." });
  }

  const email = String(body.email || "").trim();
  const code = String(body.code || "").trim();
  const name = String(body.name || "University")
    .trim()
    .slice(0, 120);
  if (
    !/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(email) ||
    !/^[A-Z0-9]{8}$/.test(code)
  )
    return res
      .status(400)
      .json({ error: "Valid email and code are required." });

  const site = (process.env.SITE_URL || "").replace(/\/$/, "");
  const html = `
    <div style="font-family:Arial,sans-serif;color:#222;max-width:480px">
      <h2 style="color:#6B1325">Your Collegewala listing is approved</h2>
      <p>Hello ${escapeHtml(name)},</p>
      <p>Use this email address and the access code below to sign in to the university portal.</p>
      <p style="font-size:26px;letter-spacing:4px;font-weight:bold">${code}</p>
      ${site ? `<p><a href="${escapeHtml(site)}/university">Open the university portal</a></p>` : ""}
      <p style="font-size:12px;color:#777">Do not share this code. If you did not request a listing, ignore this email.</p>
    </div>`;

  try {
    await sendMail({
      to: email,
      name,
      subject: "Your Collegewala university access code",
      html,
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ error: e.message });
  }
}
