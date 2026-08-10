type ToolbarProps = {
  children: React.ReactNode;
};

export default function Toolbar({
  children,
}: ToolbarProps) {
  return (
    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {children}
      </div>
    </div>
  );
}