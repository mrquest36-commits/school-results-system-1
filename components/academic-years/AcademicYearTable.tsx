"use client";

// ============================================================================
// Academic Year Table
//
// Displays all Academic Years.
// ============================================================================

import { AcademicYear } from "@/types/AcademicYear";

import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
} from "@/components/ui";

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

type Props = {
  academicYears: AcademicYear[];
  onEdit: (academicYear: AcademicYear) => void;
  onArchive: (academicYear: AcademicYear) => void;
  onRestore: (academicYear: AcademicYear) => void;
  onSetCurrent: (academicYear: AcademicYear) => void;
};

export default function AcademicYearTable({
  academicYears,
  onEdit,
  onArchive,
  onRestore,
  onSetCurrent,
}: Props) {

  return (

    <Table>

      {/* -------------------------------------------------------------- */}
      {/* Header */}
      {/* -------------------------------------------------------------- */}

      <TableHeader>

        <TableRow>

          <TableCell header>
            Academic Year
          </TableCell>

          <TableCell header>
            Start Date
          </TableCell>

          <TableCell header>
            End Date
          </TableCell>

          <TableCell header>
            Current
          </TableCell>

          <TableCell header>
            Status
          </TableCell>

          <TableCell header>
            Actions
          </TableCell>

        </TableRow>

      </TableHeader>

      {/* -------------------------------------------------------------- */}
      {/* Body */}
      {/* -------------------------------------------------------------- */}

      <TableBody>

        {academicYears.map((year) => (

          <TableRow key={year.id}>

            <TableCell>
              {year.name}
            </TableCell>

            <TableCell>
              {year.startDate}
            </TableCell>

            <TableCell>
              {year.endDate}
            </TableCell>

           <TableCell>

              {year.isCurrent ? (

                <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Current
                </span>

              ) : year.isActive ? (

                <button
                  type="button"
                  onClick={() => onSetCurrent(year)}
                  className="text-sm font-medium text-blue-600 hover:underline"
                >
                  Set Current
                </button>

              ) : (

                <span className="text-slate-400">
                  —
                </span>

              )}

            </TableCell>

            <TableCell>

              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  year.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {year.isActive
                  ? "Active"
                  : "Inactive"}
              </span>

            </TableCell>

            <TableCell>

              <div className="flex gap-3">

                <button
                  type="button"
                  onClick={() => onEdit(year)}
                  className="text-sm font-medium text-blue-600 hover:underline"
                >
                  Edit
                </button>

                {year.isActive ? (

                  !year.isCurrent && (

                    <button
                      type="button"
                      onClick={() => onArchive(year)}
                      className="text-sm font-medium text-red-600 hover:underline"
                    >
                      Archive
                    </button>

                  )

                ) : (

                  <button
                    type="button"
                    onClick={() => onRestore(year)}
                    className="text-sm font-medium text-green-600 hover:underline"
                  >
                    Restore
                  </button>

                )}

              </div>

            </TableCell>

          </TableRow>

        ))}

      </TableBody>

    </Table>

  );

}