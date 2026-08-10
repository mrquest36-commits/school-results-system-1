// ============================================================================
// Term Service
//
// Frontend business logic.
// ============================================================================

import {
  getTerms as getTermsApi,
  createTerm as createTermApi,
  updateTerm as updateTermApi,
  archiveTerm as archiveTermApi,
  restoreTerm as restoreTermApi,
  setCurrentTerm as setCurrentTermApi,
} from "@/lib/api/term";
import { Term } from "@/types/Term";

// -----------------------------------------------------------------------------
// Load Terms
// -----------------------------------------------------------------------------

export async function loadTerms():
Promise<Term[]> {

  return await getTermsApi();

}

// -----------------------------------------------------------------------------
// Create Term
// -----------------------------------------------------------------------------

export async function createTerm(
  data: {
    academicYearId: number;
    name: string;
    startDate: string;
    endDate: string;
  }
) {

  return await createTermApi(
    data
  );

}

// -----------------------------------------------------------------------------
// Update Term
// -----------------------------------------------------------------------------

export async function updateTerm(
  id: number,
  data: {
    academicYearId: number;
    name: string;
    startDate: string;
    endDate: string;
  }
) {
  return await updateTermApi(id, data);
}

// -----------------------------------------------------------------------------
// Archive Term
// -----------------------------------------------------------------------------

export async function archiveTerm(
  id: number
) {
  return await archiveTermApi(id);
}

// -----------------------------------------------------------------------------
// Restore Term
// -----------------------------------------------------------------------------

export async function restoreTerm(
  id: number
) {
  return await restoreTermApi(id);
}

// -----------------------------------------------------------------------------
// Set Current Term
// -----------------------------------------------------------------------------

export async function setCurrentTerm(
  id: number
) {
  return await setCurrentTermApi(id);
}