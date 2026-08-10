// ============================================================================
// Table
//
// Base table container used throughout the ERP.
// ============================================================================

import { ReactNode } from "react";

type TableProps = {
  children: ReactNode;
};

export default function Table({
  children,
}: TableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      <div className="overflow-x-auto">

        <table className="min-w-full border-collapse">

          {children}

        </table>

      </div>

    </div>
  );
}