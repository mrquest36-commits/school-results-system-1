"use client";

import Button from "@/components/ui/Button";

type PaginationProps = {
  page: number;
  totalPages: number;
  totalRecords: number;
  pageSize: number;

  onPrevious: () => void;
  onNext: () => void;
};

export default function Pagination({
  page,
  totalPages,
  totalRecords,
  pageSize,
  onPrevious,
  onNext,
}: PaginationProps) {
  const start =
    totalRecords === 0
      ? 0
      : (page - 1) * pageSize + 1;

  const end = Math.min(
    page * pageSize,
    totalRecords
  );

  return (
    <div className="flex flex-col gap-4 border-t border-slate-200 bg-slate-50 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">

      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-700">
          Showing {start}–{end} of {totalRecords} students
        </p>

        <p className="text-sm text-slate-500">
          Page {page} of {totalPages}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="secondary"
          onClick={onPrevious}
          disabled={page <= 1}
        >
          Previous
        </Button>

        <Button
          onClick={onNext}
          disabled={page >= totalPages}
        >
          Next
        </Button>
      </div>
    </div>
  );
}