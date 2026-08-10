type LabelProps = {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
};

export default function Label({
  htmlFor,
  children,
  required = false,
}: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-medium text-slate-700"
    >
      {children}

      {required && (
        <span className="ml-1 text-red-500">
          *
        </span>
      )}
    </label>
  );
}