// ============================================================================
// School Profile Form Data
//
// Shared interface used by every component involved in editing
// the school's profile.
// ============================================================================

export interface SchoolFormData {
  schoolName: string;
  schoolCode: string;
  motto: string;

  email: string;
  phone: string;
  website: string;

  country: string;
  region: string;
  city: string;
  postalCode: string;
  address: string;

  logoUrl: string;

  primaryColor: string;
  secondaryColor: string;
}