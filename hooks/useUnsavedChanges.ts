"use client";

// ============================================================================
// useUnsavedChanges
//
// Warns the user before leaving the page when there are unsaved changes.
// ============================================================================

import { useEffect } from "react";

export default function useUnsavedChanges(
  hasUnsavedChanges: boolean
) {
  useEffect(() => {
    function handleBeforeUnload(
      event: BeforeUnloadEvent
    ) {
      if (!hasUnsavedChanges) return;

      event.preventDefault();

      event.returnValue = "";
    }

    window.addEventListener(
      "beforeunload",
      handleBeforeUnload
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload
      );
    };
  }, [hasUnsavedChanges]);
}