import React from "react";

export default function PortalCodeNote({ row, status = {}, onSend }) {
  return (
    <div className="portal-code-note">
      <span>University portal access code</span>
      <code>{row.portalCode}</code>
      <small>
        {row.codeSentAt
          ? `Emailed to ${row.email} on ${new Date(row.codeSentAt).toLocaleString()}.`
          : "Not emailed yet."}{" "}
        Demo access is limited to this browser.
      </small>
      {status.error && <small role="alert">{status.error}</small>}
      <button
        type="button"
        className="ghost sm"
        disabled={status.sending}
        onClick={() => onSend(row)}
      >
        {status.sending
          ? "Sending…"
          : row.codeSentAt
            ? "Resend email"
            : "Email code"}
      </button>
    </div>
  );
}
