"use client";

// ============================================================================
// Text Input
//
// Reusable text input.
// ============================================================================

import { InputHTMLAttributes } from "react";

interface Props
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function TextInput({
  label,
  error,
  className = "",
  ...props
}: Props) {
  return (
    <div>

      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        className={`w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 ${className}`}
        {...props}
      />
        {error && (
  <p className="mt-2 text-sm text-red-600">
    {error}
  </p>
)}
    </div>
  );
}