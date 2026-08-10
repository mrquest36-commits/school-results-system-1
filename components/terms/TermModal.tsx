"use client";

// ============================================================================
// Term Modal
//
// Modal for creating and editing Terms.
// ============================================================================

import { Modal } from "@/components/ui";
import { Term } from "@/types/Term";
import TermForm from "./TermForm";

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

type Props = {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  term?: Term | null;
};

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function TermModal({
  open,
  onClose,
  onSaved,
  term,
}: Props) {

  return (

    <Modal
      open={open}
      onClose={onClose}
      title={
        term
          ? "Edit Term"
          : "New Term"
      }
    >

      <TermForm
        term={term}
        onCancel={onClose}
        onSaved={onSaved}
      />

    </Modal>

  );

}