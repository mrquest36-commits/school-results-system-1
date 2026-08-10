"use client";

// ============================================================================
// Term Table
//
// Displays all Terms.
// ============================================================================

import { Term } from "@/types/Term";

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
  terms: Term[];
  onEdit: (term: Term) => void;
  onArchive: (term: Term) => void;
  onRestore: (term: Term) => void;
  onSetCurrent: (term: Term) => void;
};

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function TermTable({
  terms,
  onEdit,
  onArchive,
  onRestore,
  onSetCurrent,
}: Props) {

  return (

    <Table>

      {/* --------------------------------------------------------------------- */}
      {/* Header */}
      {/* --------------------------------------------------------------------- */}

      <TableHeader>

        <TableRow>

          <TableCell header>
            Academic Year
          </TableCell>

          <TableCell header>
            Term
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

      {/* --------------------------------------------------------------------- */}
      {/* Body */}
      {/* --------------------------------------------------------------------- */}

      <TableBody>

        {terms.map((term) => (

          <TableRow key={term.id}>

            <TableCell>
              {term.academicYearName}
            </TableCell>

            <TableCell>
              {term.name}
            </TableCell>

            <TableCell>
              {term.startDate.slice(0, 10)}
            </TableCell>

            <TableCell>
              {term.endDate.slice(0, 10)}
            </TableCell>

            <TableCell>

              {term.isCurrent ? (

                <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Current
                </span>

              ) : term.isActive ? (

                <button
                  type="button"
                  onClick={() => onSetCurrent(term)}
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
                  term.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {term.isActive
                  ? "Active"
                  : "Inactive"}
              </span>

            </TableCell>

            <TableCell>

            <div className="flex gap-3">

              <button
                type="button"
                onClick={() => onEdit(term)}
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                Edit
              </button>

              {term.isActive ? (

                <button
                  type="button"
                  onClick={() => onArchive(term)}
                  className="text-sm font-medium text-red-600 hover:underline"
                >
                  Archive
                </button>

              ) : (

                <button
                  type="button"
                  onClick={() => onRestore(term)}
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