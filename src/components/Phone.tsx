"use client";

import { useEffect, useState } from "react";
import { church } from "@/lib/site";

/**
 * A phone number, put together in the browser after the page loads so it
 * never sits in the HTML for spam scrapers to harvest. Defaults to the
 * church's number; pass `b64` for someone else's (the rental contacts).
 */
export default function Phone({
  className = "",
  fallback = "Call the church",
  b64 = church.phoneB64,
  label,
}: {
  className?: string;
  fallback?: string;
  b64?: string;
  /** Show this instead of the formatted number. */
  label?: string;
}) {
  const [digits, setDigits] = useState<string | null>(null);

  useEffect(() => {
    setDigits(atob(b64));
  }, [b64]);

  if (!digits) return <span className={className}>{label ?? fallback}</span>;

  const pretty = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  return (
    <a href={`tel:+1${digits}`} className={className}>
      {label ?? pretty}
    </a>
  );
}
