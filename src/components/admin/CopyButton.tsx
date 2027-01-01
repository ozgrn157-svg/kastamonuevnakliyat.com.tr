"use client";

import { useState } from "react";

export default function CopyButton({ text, label = "Kopyala" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" className="admin-btn ghost small" onClick={copy} aria-live="polite">
      {copied ? "Kopyalandı ✓" : label}
    </button>
  );
}
