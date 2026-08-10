// ============================================================================
// Empty Table
//
// Displayed when a table contains no records.
// ============================================================================

type EmptyTableProps = {
  message: string;
};

export default function EmptyTable({
  message,
}: EmptyTableProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">

      <h3 className="text-lg font-semibold text-slate-700">
        No Records Found
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {message}
      </p>

    </div>
  );
}