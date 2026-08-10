"use client";

// ============================================================================
// Academic Years Page
//
// Coordinates the Academic Years module.
// ============================================================================

import { useEffect, useState } from "react";
import { AcademicYear } from "@/types/AcademicYear";
import {
  loadAcademicYears,
  archiveAcademicYear,
  restoreAcademicYear,
  setCurrentAcademicYear,
} from "@/services/academicYear.service";

import AcademicYearToolbar from "./AcademicYearToolbar";
import AcademicYearTable from "./AcademicYearTable";
import AcademicYearModal from "./AcademicYearModal";

import { EmptyTable } from "@/components/ui";

export default function AcademicYearPage() {

  // --------------------------------------------------------------------------
  // State
  // --------------------------------------------------------------------------

  const [academicYears, setAcademicYears] =
    useState<AcademicYear[]>([]);

  const [isLoading, setIsLoading] =
    useState(true);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [selectedAcademicYear, setSelectedAcademicYear] =
    useState<AcademicYear | null>(null);

  // --------------------------------------------------------------------------
  // Load Academic Years
  // --------------------------------------------------------------------------

  async function fetchAcademicYears() {

    try {

      const data =
        await loadAcademicYears();

      setAcademicYears(data);

    } catch (error) {

      console.error(error);

    } finally {

      setIsLoading(false);

    }

  }

  // --------------------------------------------------------------------------
  // Initial Load
  // --------------------------------------------------------------------------

  useEffect(() => {

    fetchAcademicYears();

  }, []);

  // --------------------------------------------------------------------------
  // Loading
  // --------------------------------------------------------------------------

  if (isLoading) {

    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500">
        Loading academic years...
      </div>
    );

  }

  // --------------------------------------------------------------------------
  // Render
  // --------------------------------------------------------------------------

  return (

    <div className="space-y-6">

      <AcademicYearToolbar
                    onAddAcademicYear={() => {

                      setSelectedAcademicYear(null);

                      setIsModalOpen(true);

                    }}
                  />

                  {academicYears.length === 0 ? (

                    <EmptyTable
                      message="No academic years have been created yet."
                    />

                  ) : (

                    <AcademicYearTable
              academicYears={academicYears}
              onEdit={(academicYear) => {

                setSelectedAcademicYear(
                  academicYear
                );

                setIsModalOpen(true);

              }}

              onArchive={async (academicYear) => {

                const confirmed = window.confirm(
                  `Archive "${academicYear.name}"?`
                );

                if (!confirmed) {
                  return;
                }

                try {

                  await archiveAcademicYear(
                    academicYear.id
                  );

                  await fetchAcademicYears();

                } catch (error) {

                  if (error instanceof Error) {
                    alert(error.message);
                  }

                }

              }}

              onRestore={async (academicYear) => {

                const confirmed = window.confirm(
                  `Restore "${academicYear.name}"?`
                );

                if (!confirmed) {
                  return;
                }

                try {

                  await restoreAcademicYear(
                    academicYear.id
                  );

                  await fetchAcademicYears();

                } catch (error) {

                  if (error instanceof Error) {
                    alert(error.message);
                  }

                }

              }}

              onSetCurrent={async (academicYear) => {

                const confirmed = window.confirm(
                  `Make "${academicYear.name}" the current academic year?`
                );

                if (!confirmed) {
                  return;
                }

                try {

                  await setCurrentAcademicYear(
                    academicYear.id
                  );

                  await fetchAcademicYears();

                } catch (error) {

                  if (error instanceof Error) {
                    alert(error.message);
                  }

                }

              }}
            />

        )}

      <AcademicYearModal
        open={isModalOpen}
        academicYear={selectedAcademicYear}
        onClose={() => {

          setIsModalOpen(false);

          setSelectedAcademicYear(null);

        }}
        onSaved={async () => {

          await fetchAcademicYears();

          setIsModalOpen(false);

          setSelectedAcademicYear(null);

        }}
      />

    </div>

  );

}