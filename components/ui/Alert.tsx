"use client";

// ============================================================================
// Alert Component
//
// Displays success, error, warning and information messages.
// ============================================================================

type AlertProps = {
  type?: "success" | "error";
  message: string;
};

export default function Alert({
  type = "success",
  message,
}: AlertProps) {
  const styles = {
    success:
      "border-green-200 bg-green-50 text-green-800",

    error:
      "border-red-200 bg-red-50 text-red-800",
  };

  return (
    <div
      className={`rounded-xl border px-4 py-3 text-sm font-medium ${styles[type]}`}
    >
      {message}
    </div>
  );
}