type DashboardCardProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default function DashboardCard({
  title,
  subtitle,
  children,
}: DashboardCardProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg">

      <header className="border-b border-slate-100 bg-slate-50/60 px-6 py-5">

        <h2 className="text-lg font-semibold tracking-tight text-slate-900">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">
            {subtitle}
          </p>
        )}

      </header>

      <div className="p-6">
        {children}
      </div>

    </section>
  );
}