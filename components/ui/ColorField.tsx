// ============================================================================
// ColorField
// ============================================================================
//
// Purpose:
// Reusable color picker used throughout the ERP.
//
// Used In:
// - School Branding
// - Theme Settings
// - House/Team Colors (Future)
//
// ============================================================================

type ColorFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
};

export default function ColorField({
  label,
  name,
  value,
  onChange,
}: ColorFieldProps) {
  return (
    <div>

      {/* Label */}
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <div className="flex items-center gap-4">

        {/* Color Picker */}
        <input
          id={name}
          name={name}
          type="color"
          value={value}
          onChange={onChange}
          className="
            h-12
            w-16
            cursor-pointer
            rounded-lg
            border
            border-slate-300
            bg-white
          "
        />

        {/* Hex Value */}
        <div
          className="
            flex-1
            rounded-xl
            border
            border-slate-300
            bg-slate-50
            px-4
            py-3
            font-mono
            text-sm
            text-slate-700
          "
        >
          {value.toUpperCase()}
        </div>

      </div>

    </div>
  );
}