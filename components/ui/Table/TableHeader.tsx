// ============================================================================
// Table Header
//
// Reusable table header.
// ============================================================================

import { ReactNode } from "react";

type TableHeaderProps = {
  children: ReactNode;
};

export default function TableHeader({
  children,
}: TableHeaderProps) {
  return (
    <thead className="bg-slate-50">
      {children}
    </thead>
  );
}