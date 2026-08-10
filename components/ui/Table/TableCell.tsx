// ============================================================================
// Table Cell
//
// Reusable table cell.
//
// Use header={true} for <th>
// ============================================================================

import { ReactNode } from "react";

type TableCellProps = {
  children: ReactNode;
  header?: boolean;
};

export default function TableCell({
  children,
  header = false,
}: TableCellProps) {
  if (header) {
    return (
      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
        {children}
      </th>
    );
  }

  return (
    <td className="px-6 py-4 text-sm text-slate-600">
      {children}
    </td>
  );
}