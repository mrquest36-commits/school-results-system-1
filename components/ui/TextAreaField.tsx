// ============================================================================
// TextAreaField
// ============================================================================
//
// Purpose:
// Reusable multi-line text input used throughout the ERP.
//
// Used In:
// - School Profile
// - Student Notes
// - Teacher Notes
// - Subject Description
// - Finance Notes
//
// ============================================================================

type TextAreaFieldProps = {
  label: string;
  name: string;
  value?: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  disabled?: boolean;
  helperText?: string;
  error?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => void;
};

export default function TextAreaField({
  label,
  name,
  value,
  placeholder,
  rows = 4,
  required = false,
  disabled = false,
  helperText,
  error,
  onChange,
}: TextAreaFieldProps) {
  return (
    <div>

      {/* Label */}
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-500">*</span>
        )}
      </label>

      {/* Text Area */}
      <textarea
        id={name}
        name={name}
        value={value}
        rows={rows}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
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

      {/* Helper Text */}
      {helperText && !error && (
        <p className="mt-2 text-sm text-slate-500">
          {helperText}
        </p>
      )}

      {/* Error Message */}
      {error && (
        <p className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}