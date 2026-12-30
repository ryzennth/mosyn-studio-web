"use client";

import { useEffect, useRef, useState } from "react";

interface CopyButtonProps {
  targetId: string;
  label?: string;
}

export function CopyButton({ targetId, label = "Copy" }: CopyButtonProps) {
  const [status, setStatus] = useState("");
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function announce(msg: string) {
    setStatus(msg);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus(""), 2800);
  }

  async function handleCopy() {
    const el = document.getElementById(targetId);
    if (!el) return;
    const text = (el.textContent || "").trim();
    try {
      if (!navigator.clipboard) throw new Error("no-clipboard");
      await navigator.clipboard.writeText(text);
      announce("Copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      announce("Copy blocked. Text selected, press Ctrl+C.");
    }
  }

  return (
    <div className="copy-controls">
      <span className="copy-status" role="status" aria-live="polite">
        {status}
      </span>
      <button className="copy liquid-glass" type="button" onClick={handleCopy}>
        {label}
      </button>
    </div>
  );
}
