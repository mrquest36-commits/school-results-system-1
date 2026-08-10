import Link from "next/link";
import React from "react";

type ButtonProps = {
  children: React.ReactNode;

  href?: string;

  onClick?: React.MouseEventHandler<HTMLButtonElement>;

  type?: "button" | "submit" | "reset";

  variant?:
    | "primary"
    | "secondary"
    | "danger"
    | "success"
    | "ghost"
    | "outline";

  size?: "sm" | "md" | "lg";

  disabled?: boolean;

  loading?: boolean;

  fullWidth?: boolean;

  leftIcon?: React.ReactNode;

  rightIcon?: React.ReactNode;
};

export default function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 active:scale-[0.98]";

  const widthClass = fullWidth ? "w-full" : "";

  const variantClasses = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700",

    secondary:
      "bg-slate-100 text-slate-700 hover:bg-slate-200",

    danger:
      "bg-red-600 text-white hover:bg-red-700",

    success:
      "bg-green-600 text-white hover:bg-green-700",

    ghost:
      "bg-transparent text-slate-700 hover:bg-slate-100",

    outline:
      "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
  };

  const sizeClasses = {
    sm: "h-9 px-3 text-sm",

    md: "h-11 px-5",

    lg: "h-12 px-6 text-base",
  };

  const className = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${widthClass}
    ${
      disabled || loading
        ? "cursor-not-allowed opacity-60"
        : ""
    }
  `;

  const content = (
    <>
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
      ) : (
        leftIcon
      )}

      <span>{children}</span>

      {!loading && rightIcon}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={className}
    >
      {content}
    </button>
  );
}