"use client";

import { ChevronDown } from "lucide-react";

type Option = {
  label: string;
  value: string;
};

type FilterSelectProps = {
  value: string;
  options: Option[];
  onChange: (value: string) => void;
};

export default function FilterSelect({
  value,
  options,
  onChange,
}: FilterSelectProps) {
  return (
    <div className="relative min-w-[180px]">
      <select
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className="h-12 w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 pr-10 text-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={18}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
      />
    </div>
  );
}