"use client";

// ============================================================================
// TextArea
//
// Reusable textarea component.
// ============================================================================

import { TextareaHTMLAttributes } from "react";

interface Props
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export default function TextArea({
  label,
  className = "",
  ...props
}: Props) {
  return (
    <div>

      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <textarea
        className={`min-h-32 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 ${className}`}
        {...props}
      />

    </div>
  );
}