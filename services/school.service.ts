// ============================================================================
// School Service
//
// Handles business logic between the UI and API.
// ============================================================================

import {
  getSchoolProfile,
  updateSchoolProfile,
} from "@/lib/api/school";

import { SchoolFormData } from "@/types/SchoolForm";

// -----------------------------------------------------------------------------
// Load School Profile
// -----------------------------------------------------------------------------

export async function loadSchoolProfile() {
  return await getSchoolProfile();
}

// -----------------------------------------------------------------------------
// Save School Profile
// -----------------------------------------------------------------------------

export async function saveSchoolProfile(
  data: SchoolFormData
) {
  return await updateSchoolProfile(data);
}