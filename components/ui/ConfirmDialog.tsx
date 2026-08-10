"use client";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  studentName: string;
  studentId: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmDialog({
  open,
  title,
  studentName,
  studentId,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md px-4">
        <Card title={title}>
          <div className="space-y-4">

            <div>
              <p className="text-sm text-slate-500">
                Student
              </p>

              <p className="font-semibold text-lg">
                {studentName}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Student ID
              </p>

              <p className="font-medium">
                {studentId}
              </p>
            </div>

            <div className="rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-red-700 font-medium">
                ⚠ This action cannot be undone.
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="secondary"
                onClick={onCancel}
              >
                Cancel
              </Button>

              <Button
                variant="danger"
                onClick={onConfirm}
              >
                Delete Student
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}