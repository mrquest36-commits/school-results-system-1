// ============================================================================
// Table Body
//
// Reusable table body.
// ============================================================================

import { ReactNode } from "react";

type TableBodyProps = {
  children: ReactNode;
};

export default function TableBody({
  children,
}: TableBodyProps) {
  return (
    <tbody className="divide-y divide-slate-200">
      {children}
    </tbody>
  );
}