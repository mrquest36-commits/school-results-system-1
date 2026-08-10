// ------------------------------------------------------------
// Component Props
// ------------------------------------------------------------

type FormSectionProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
};

// ------------------------------------------------------------
// Reusable Form Section
//
// Standard wrapper used throughout the Settings module.
// Every configuration page (School, Academic Years,
// Terms, Levels, Streams, Users, etc.) will use this
// component to maintain a consistent layout.
// ------------------------------------------------------------

export default function FormSection({
  title,
  description,
  children,
}: FormSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Section Header */}
      <div className="border-b border-slate-200 px-6 py-5">

        <h2 className="text-lg font-semibold text-slate-900">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        )}

      </div>

      {/* Section Content */}
      <div className="space-y-6 p-6">
        {children}
      </div>

    </section>
  );
}