// Gmail SMTP se email bhejna. App password sirf server par rehta hai.
import nodemailer from "nodemailer";

// HTML se sada text banata hai: spam filters ko dono version achhe lagte hain
const toText = (html) =>
  html
    .replace(/<a href="([^"]+)">([^<]*)<\/a>/g, "$2: $1")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n))
    .replace(/^[ \t]+/gm, "")
    .replace(/\n{2,}/g, "\n\n")
    .trim();

export async function sendMail({ to, name, subject, html }) {
  const user = (process.env.GMAIL_USER || "").trim();
  const pass = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s/g, "");
  if (!user || !pass)
    throw new Error("Set GMAIL_USER and GMAIL_APP_PASSWORD in .env.local.");

  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 10000,
  });

  try {
    await transport.sendMail({
      from: { name: "Collegewala", address: user },
      to: { name, address: to },
      subject,
      html,
      text: toText(html),
    });
  } catch (e) {
    throw new Error(
      e.code === "EAUTH"
        ? "Gmail rejected the login. Check the app password."
        : `Email could not be sent: ${e.message}`,
    );
  }
}
