"use client";

// ============================================================================
// Select
//
// Reusable select component.
// ============================================================================

import { SelectHTMLAttributes } from "react";

type Option = {
  label: string;
  value: string;
};

interface Props
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: Option[];
  error?: string;
  placeholder?: string;
}

export default function Select({
  label,
  options,
  error,
  placeholder = "Select an option",
  className = "",
  ...props
}: Props) {
  return (
    <div>

      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <select
        className={`w-full rounded-xl border bg-white px-4 py-3 outline-none transition ${
          error
            ? "border-red-500 focus:border-red-500"
            : "border-slate-300 focus:border-blue-500"
        } ${className}`}
        {...props}
      >

        <option value="">
          {placeholder}
        </option>

        {options.map((option) => (

          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>

        ))}

      </select>

      {error && (
        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}

    </div>
  );
}