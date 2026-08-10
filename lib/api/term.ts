// ============================================================================
// Term API
// ============================================================================

import { Term } from "@/types/Term";

const API_URL =
  "http://localhost:5000/api/terms";

// -----------------------------------------------------------------------------
// Get Terms
// -----------------------------------------------------------------------------

export async function getTerms():
Promise<Term[]> {

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(
      "Failed to load terms."
    );
  }

  return response.json();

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

  const response = await fetch(
    API_URL,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const result =
    await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ??
      "Failed to create term."
    );
  }

  return result;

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
  const response = await fetch(
    `${API_URL}/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ??
      "Failed to update term."
    );
  }

  return result;
}

// -----------------------------------------------------------------------------
// Archive Term
// -----------------------------------------------------------------------------

export async function archiveTerm(
  id: number
) {

  const response = await fetch(
    `${API_URL}/${id}/archive`,
    {
      method: "PATCH",
    }
  );

  const result =
    await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ??
      "Failed to archive term."
    );
  }

  return result;

}

// -----------------------------------------------------------------------------
// Restore Term
// -----------------------------------------------------------------------------

export async function restoreTerm(
  id: number
) {

  const response = await fetch(
    `${API_URL}/${id}/restore`,
    {
      method: "PATCH",
    }
  );

  const result =
    await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ??
      "Failed to restore term."
    );
  }

  return result;

}

// -----------------------------------------------------------------------------
// Set Current Term
// -----------------------------------------------------------------------------

export async function setCurrentTerm(
  id: number
) {

  const response = await fetch(
    `${API_URL}/${id}/current`,
    {
      method: "PATCH",
    }
  );

  const result =
    await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ??
      "Failed to set current term."
    );
  }

  return result;

}