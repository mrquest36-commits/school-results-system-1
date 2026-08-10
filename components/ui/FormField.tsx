type FormFieldProps = {
  children: React.ReactNode;
};

export default function FormField({
  children,
}: FormFieldProps) {
  return (
    <div className="mb-5">
      {children}
    </div>
  );
}