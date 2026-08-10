"use client";

// ============================================================================
// Term Toolbar
//
// Toolbar for the Terms page.
// ============================================================================

import { Button } from "@/components/ui";

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

type Props = {
  onNew: () => void;
};

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function TermToolbar({
  onNew,
}: Props) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 md:flex-row md:items-center">

      {/* -------------------------------------------------------------- */}
      {/* Page Heading */}
      {/* -------------------------------------------------------------- */}

      <div>

        <h1 className="text-2xl font-bold text-slate-900">
          Terms
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage academic terms for each academic year.
        </p>

      </div>

      {/* -------------------------------------------------------------- */}
      {/* Actions */}
      {/* -------------------------------------------------------------- */}

      <Button
        onClick={onNew}
      >
        + New Term
      </Button>

    </div>
  );
}