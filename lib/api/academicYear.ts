// ============================================================================
// Academic Year API
// ============================================================================

import { AcademicYear } from "@/types/AcademicYear";

const API_URL =
  "http://localhost:5000/api/academic-years";

// -----------------------------------------------------------------------------
// Get Academic Years
// -----------------------------------------------------------------------------

export async function getAcademicYears():
Promise<AcademicYear[]> {

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(
      "Failed to load academic years."
    );
  }

  return response.json();
}

export async function createAcademicYear(
  data: {
    name: string;
    startDate: string;
    endDate: string;
  }
) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ??
      "Failed to create academic year."
    );
  }

  return result;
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
      "Failed to update academic year."
    );
  }

  return result;
}

// -----------------------------------------------------------------------------
// Archive Academic Year
// -----------------------------------------------------------------------------

export async function archiveAcademicYear(
  id: number
) {

  const response = await fetch(
    `${API_URL}/${id}/archive`,
    {
      method: "PATCH",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ??
      "Failed to archive academic year."
    );
  }

  return result;

}

// -----------------------------------------------------------------------------
// Restore Academic Year
// -----------------------------------------------------------------------------

export async function restoreAcademicYear(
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
      "Failed to restore academic year."
    );
  }

  return result;

}

// -----------------------------------------------------------------------------
// Set Current Academic Year
// -----------------------------------------------------------------------------

export async function setCurrentAcademicYear(
  id: number
) {

  const response = await fetch(
    `${API_URL}/${id}/current`,
    {
      method: "PATCH",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ??
      "Failed to set current academic year."
    );
  }

  return result;

}