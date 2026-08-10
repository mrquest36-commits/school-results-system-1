"use client";

// ============================================================================
// Academic Year Toolbar
//
// Toolbar for the Academic Years module.
// ============================================================================

import { Button } from "@/components/ui";
import { Plus } from "lucide-react";

type Props = {
  onAddAcademicYear: () => void;
};

export default function AcademicYearToolbar({
  onAddAcademicYear,
}: Props) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

      {/* ---------------------------------------------------------- */}
      {/* Page Title */}
      {/* ---------------------------------------------------------- */}

      <div>

        <h1 className="text-2xl font-bold text-slate-900">
          Academic Years
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage academic years for your institution.
        </p>

      </div>

      {/* ---------------------------------------------------------- */}
      {/* Actions */}
      {/* ---------------------------------------------------------- */}

      <Button
        onClick={onAddAcademicYear}
        className="flex items-center gap-2"
      >
        <Plus size={18} />
        New Academic Year
      </Button>

    </div>
  );
}