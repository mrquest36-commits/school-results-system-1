type TableProps = {
  title?: string;
  description?: string;
  total?: number;
  columns: string[];
  children: React.ReactNode;
};

export default function Table({
  title,
  description,
  total,
  columns,
  children,
}: TableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {(title || description) && (
        <div className="flex flex-col gap-2 border-b border-slate-200 px-6 py-5 md:flex-row md:items-center md:justify-between">

          <div>
            {title && (
              <h2 className="text-lg font-semibold text-slate-900">
                {title}
              </h2>
            )}

            {description && (
              <p className="mt-1 text-sm text-slate-500">
                {description}
              </p>
            )}
          </div>

          {typeof total === "number" && (
            <div className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              {total} Student{total !== 1 ? "s" : ""}
            </div>
          )}

        </div>
      )}

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="sticky top-0 bg-slate-50">

            <tr>

              {columns.map((column) => (
                <th
                  key={column}
                  className="border-b border-slate-200 px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
                >
                  {column}
                </th>
              ))}

            </tr>

          </thead>

          <tbody className="divide-y divide-slate-100">

            {children}

          </tbody>

        </table>

      </div>

    </div>
  );
}