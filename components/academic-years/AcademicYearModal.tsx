"use client";

// ============================================================================
// Academic Year Modal
//
// Wraps the Academic Year Form inside the reusable Modal.
// ============================================================================

import { Modal } from "@/components/ui";
import { AcademicYear } from "@/types/AcademicYear";
import AcademicYearForm from "./AcademicYearForm";

type Props = {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  academicYear?: AcademicYear | null;
};

export default function AcademicYearModal({
  open,
  onClose,
  onSaved,
  academicYear,
}: Props) {
  return (
    <Modal
      title={
        academicYear
          ? "Edit Academic Year"
          : "New Academic Year"
      }
      open={open}
      onClose={onClose}
    >
      <AcademicYearForm
        academicYear={academicYear}
        onCancel={onClose}
        onSaved={onSaved}
      />
    </Modal>
  );
}