// ============================================================================
// useFormField
// ============================================================================
//
// Purpose:
// Provides a reusable field updater for object-based forms.
//
// Used In:
// - School Profile
// - Student Registration
// - Teacher Registration
// - Subjects
// - Academic Years
//
// ============================================================================

import { Dispatch, SetStateAction } from "react";

export function useFormField<T>(
  setFormData: Dispatch<SetStateAction<T>>
) {
  function updateField<K extends keyof T>(
    field: K,
    value: T[K]
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  return {
    updateField,
  };
}