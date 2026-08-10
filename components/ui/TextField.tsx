// ------------------------------------------------------------
// Component Props
// ------------------------------------------------------------

type TextFieldProps = {
  label: string;
  name: string;
  value?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
};

// ------------------------------------------------------------
// Reusable Text Field
//
// Standard text input used throughout the ERP.
// Every module should use this component instead
// of creating individual input fields.
// ------------------------------------------------------------

export default function TextField({
  label,
  name,
  value,
  placeholder,
  type = "text",
  required = false,
  disabled = false,
  onChange,
}: TextFieldProps) {
  return (
    <div>

      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}

      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        onChange={onChange}
        className="
          w-full
          rounded-xl
          border
          border-slate-300
          bg-white
          px-4
          py-3
          text-sm
          text-slate-900
          shadow-sm
          transition

          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-100
          focus:outline-none

          disabled:bg-slate-100
          disabled:text-slate-400
        "
      />

    </div>
  );
}