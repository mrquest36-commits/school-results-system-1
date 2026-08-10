"use client";

// ============================================================================
// Term Page
// ============================================================================

import { useEffect, useState } from "react";

import { Term } from "@/types/Term";
import TermToolbar from "./TermToolbar";
import TermTable from "./TermTable";
import TermModal from "./TermModal";

import {
  loadTerms,
  archiveTerm,
  restoreTerm,
  setCurrentTerm,
} from "@/services/term.service";


// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function TermPage() {

  const [terms, setTerms] =
    useState<Term[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [selectedTerm, setSelectedTerm] =
    useState<Term | null>(null);

  // ---------------------------------------------------------------------------
  // Load Terms
  // ---------------------------------------------------------------------------

  async function fetchTerms() {

    setLoading(true);

    try {

      const data =
        await loadTerms();

      setTerms(data);

    }

    finally {

      setLoading(false);

    }

  }

  useEffect(() => {

    fetchTerms();

  }, []);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (

    <div className="space-y-6">

      <TermToolbar
        onNew={() => {

          setSelectedTerm(null);

          setIsModalOpen(true);

        }}
      />

      {!loading && (

        <TermTable
        terms={terms}

        onEdit={(term) => {

          setSelectedTerm(term);

          setIsModalOpen(true);

        }}

        onArchive={async (term) => {

          const confirmed = window.confirm(
            `Archive "${term.name}"?`
          );

          if (!confirmed) {
            return;
          }

          try {

            await archiveTerm(
              term.id
            );

            await fetchTerms();

          } catch (error) {

            if (error instanceof Error) {
              alert(error.message);
            }

          }

        }}

        onRestore={async (term) => {

          const confirmed = window.confirm(
            `Restore "${term.name}"?`
          );

          if (!confirmed) {
            return;
          }

          try {

            await restoreTerm(
              term.id
            );

            await fetchTerms();

          } catch (error) {

            if (error instanceof Error) {
              alert(error.message);
            }

          }

        }}

        onSetCurrent={async (term) => {

          const confirmed = window.confirm(
            `Make "${term.name}" the current term?`
          );

          if (!confirmed) {
            return;
          }

          try {

            await setCurrentTerm(
              term.id
            );

            await fetchTerms();

          } catch (error) {

            if (error instanceof Error) {
              alert(error.message);
            }

          }

        }}
      />
      )}

      <TermModal
        open={isModalOpen}
        onClose={() =>
          setIsModalOpen(false)
        }
        onSaved={async () => {

          setIsModalOpen(false);

          await fetchTerms();

        }}
        term={selectedTerm}
      />

    </div>

  );

}