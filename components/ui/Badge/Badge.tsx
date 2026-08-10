"use client";

// ============================================================================
// Badge
//
// Reusable status badge.
// ============================================================================

import { ReactNode } from "react";

type Variant =
  | "success"
  | "danger"
  | "warning"
  | "neutral"
  | "primary";

interface Props {
  children: ReactNode;
  variant?: Variant;
}

export default function Badge({
  children,
  variant = "neutral",
}: Props) {
  const styles = {
    success: "bg-green-100 text-green-700",
    danger: "bg-red-100 text-red-700",
    warning: "bg-yellow-100 text-yellow-700",
    neutral: "bg-slate-100 text-slate-700",
    primary: "bg-blue-100 text-blue-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[variant]}`}
    >
      {children}
    </span>
  );
}