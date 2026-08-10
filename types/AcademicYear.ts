// ============================================================================
// Academic Year
//
// Shared frontend type.
// ============================================================================

export interface AcademicYear {
  id: number;

  name: string;

  startDate: string;

  endDate: string;

  isCurrent: boolean;

  isActive: boolean;
}