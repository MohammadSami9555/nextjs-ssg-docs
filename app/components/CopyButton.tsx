"use client";

import { useState, useRef, useEffect } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  async function copy() {
    try {
      if (!navigator?.clipboard) return alert("Clipboard not supported 😢");

      await navigator.clipboard.writeText(text);

      setCopied(true);

      // reset status
      timerRef.current = setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Copy failed", err);
    }
  }

  // cleanup timeout
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <button
      onClick={copy}
      disabled={copied}
      className="text-xs px-2 py-1 border rounded bg-gray-50 hover:bg-gray-100 disabled:opacity-60"
    >
      {copied ? "✅ Copied" : "📋 Copy"}
    </button>
  );
}
