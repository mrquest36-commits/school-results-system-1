// ============================================================================
// Table Row
//
// Reusable table row.
// ============================================================================

import { ReactNode } from "react";

type TableRowProps = {
  children: ReactNode;
};

export default function TableRow({
  children,
}: TableRowProps) {
  return (
    <tr className="transition hover:bg-slate-50">
      {children}
    </tr>
  );
}