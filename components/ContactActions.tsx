"use client";

import { useState } from "react";
import { LuCheck, LuCopy, LuDownload, LuMail } from "react-icons/lu";

export default function ContactActions({
  email,
  cv,
}: {
  email: string;
  cv: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="ticket-actions">
      <a className="btn btn-ink" href={`mailto:${email}`}>
        <LuMail size={16} aria-hidden="true" /> Email me
      </a>
      <button type="button" className="btn btn-ink" onClick={handleCopy}>
        {copied ? (
          <>
            <LuCheck size={16} aria-hidden="true" /> Copied
          </>
        ) : (
          <>
            <LuCopy size={16} aria-hidden="true" /> Copy email
          </>
        )}
      </button>
      <a className="btn btn-paper" href={cv} download="Ayushman-Praharaj-CV.pdf">
        <LuDownload size={16} aria-hidden="true" /> Download CV
      </a>
    </div>
  );
}
