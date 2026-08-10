// ============================================================================
// School API
//
// Handles HTTP requests for the School Profile module.
// ============================================================================

import { SchoolFormData } from "@/types/SchoolForm";

const API_URL = "http://localhost:5000/api/school";

// -----------------------------------------------------------------------------
// Get School Profile
// -----------------------------------------------------------------------------

export async function getSchoolProfile() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to load school profile.");
  }

  return response.json();
}

// -----------------------------------------------------------------------------
// Update School Profile
// -----------------------------------------------------------------------------

export async function updateSchoolProfile(
  data: SchoolFormData
) {
  const response = await fetch(API_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update school profile.");
  }

  return response.json();
}