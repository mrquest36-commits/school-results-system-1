import React from "react";
import Select from "./Select";

type SelectOption = {
  label: string;
  value: string;
};

type SelectFieldProps = {
  label: string;
  name: string;
  value: string;
  options: SelectOption[];
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLSelectElement>) => void;
  required?: boolean;
  error?: string;
};

export default function SelectField({
  label,
  name,
  value,
  options,
  onChange,
  onBlur,
  required = false,
  error,
}: SelectFieldProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-slate-700"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">*</span>
        )}
      </label>

      <Select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        className={error ? "border-red-500 focus:ring-red-200" : ""}
      >
        <option value="" disabled>
          Select {label}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}