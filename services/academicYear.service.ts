// ============================================================================
// Academic Year Service
//
// Frontend business logic.
// ============================================================================

import {
  getAcademicYears as getAcademicYearsApi,
  createAcademicYear as createAcademicYearApi,
  updateAcademicYear as updateAcademicYearApi,
  archiveAcademicYear as archiveAcademicYearApi,
  restoreAcademicYear as restoreAcademicYearApi,
  setCurrentAcademicYear as setCurrentAcademicYearApi,
} from "@/lib/api/academicYear";

import { AcademicYear } from "@/types/AcademicYear";





// -----------------------------------------------------------------------------
// Load Academic Years
// -----------------------------------------------------------------------------

export async function loadAcademicYears(): Promise<AcademicYear[]> {
  return await getAcademicYearsApi();
}

// -----------------------------------------------------------------------------
// Create Academic Year
// -----------------------------------------------------------------------------

export async function createAcademicYear(data: {
  name: string;
  startDate: string;
  endDate: string;
}) {
  return await createAcademicYearApi(data);
}

// -----------------------------------------------------------------------------
// Update Academic Year
// -----------------------------------------------------------------------------

export async function updateAcademicYear(
  id: number,
  data: {
    name: string;
    startDate: string;
    endDate: string;
  }
) {
  return await updateAcademicYearApi(id, data);
}

// -----------------------------------------------------------------------------
// Archive Academic Year
// -----------------------------------------------------------------------------

export async function archiveAcademicYear(id: number) {
  return await archiveAcademicYearApi(id);
}


// -----------------------------------------------------------------------------
// Restore Academic Year
// -----------------------------------------------------------------------------

export async function restoreAcademicYear(
  id: number
) {
  return await restoreAcademicYearApi(id);
}
// -----------------------------------------------------------------------------
// Set Current Academic Year
// -----------------------------------------------------------------------------

export async function setCurrentAcademicYear(id: number) {
  return await setCurrentAcademicYearApi(id);
}