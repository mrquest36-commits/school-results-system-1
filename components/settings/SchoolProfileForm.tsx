"use client";

// ============================================================================
// School Profile Form
//
// Coordinates the entire School Profile module.
// Owns the form state and passes it down to each section.
// ============================================================================

import SchoolInfoCard from "./SchoolInfoCard";
import ContactInfoCard from "./ContactInfoCard";
import AddressCard from "./AddressCard";
import InstitutionIdentityCard from "./InstitutionIdentityCard";
import { SchoolFormData } from "@/types/SchoolForm";
import { useEffect, useState } from "react";
import { loadSchoolProfile, saveSchoolProfile, } from "@/services/school.service";
import useUnsavedChanges from "@/hooks/useUnsavedChanges";



export default function SchoolProfileForm() {
  // --------------------------------------------------------------------------
  // Form State
  // --------------------------------------------------------------------------

  const [formData, setFormData] =
    useState<SchoolFormData>({
      schoolName: "",
      schoolCode: "",
      motto: "",

      email: "",
      phone: "",
      website: "",

      country: "",
      region: "",
      city: "",
      postalCode: "",
      address: "",

      logoUrl: "",

      primaryColor: "#2563eb",
      secondaryColor: "#0f172a",
    });

    // --------------------------------------------------------------------------
// Original Data
//
// Used to detect unsaved changes.
// --------------------------------------------------------------------------

const [originalData, setOriginalData] =
  useState<SchoolFormData | null>(null);

  // --------------------------------------------------------------------------
  // Save State
  // --------------------------------------------------------------------------

  const [isSaving, setIsSaving] = useState(false);

  // --------------------------------------------------------------------------
// Loading State
// --------------------------------------------------------------------------

const [isLoading, setIsLoading] =
  useState(true);


  // --------------------------------------------------------------------------
// Unsaved Changes
// --------------------------------------------------------------------------

const hasUnsavedChanges =
  JSON.stringify(formData) !==
  JSON.stringify(originalData);  

useUnsavedChanges(
  hasUnsavedChanges
);

  // --------------------------------------------------------------------------
  // Save School Profile
  // --------------------------------------------------------------------------

  async function handleSave() {
    try {
      setIsSaving(true);

      await saveSchoolProfile(formData);
      setOriginalData(formData);

      alert("School profile saved successfully.");

    } catch (error) {
      console.error(error);

      alert("Failed to save school profile.");
    } finally {
      setIsSaving(false);
    }
  }
  
  // --------------------------------------------------------------------------
// Load School Profile
// --------------------------------------------------------------------------

useEffect(() => {
  async function fetchSchoolProfile() {
    try {
      const school =
        await loadSchoolProfile();

      if (school) {
        setFormData({
          schoolName:
            school.schoolName ?? "",

          schoolCode:
            school.schoolCode ?? "",

          motto:
            school.motto ?? "",

          email:
            school.email ?? "",

          phone:
            school.phone ?? "",

          website:
            school.website ?? "",

          country:
            school.country ?? "",

          region:
            school.region ?? "",

          city:
            school.city ?? "",

          postalCode:
            school.postalCode ?? "",

          address:
            school.address ?? "",

          logoUrl:
            school.logoUrl ?? "",

          primaryColor:
            school.primaryColor ??
            "#2563eb",

          secondaryColor:
            school.secondaryColor ??
            "#0f172a",
        });


  setOriginalData({
  schoolName: school.schoolName ?? "",
  schoolCode: school.schoolCode ?? "",
  motto: school.motto ?? "",

  email: school.email ?? "",
  phone: school.phone ?? "",
  website: school.website ?? "",

  country: school.country ?? "",
  region: school.region ?? "",
  city: school.city ?? "",
  postalCode: school.postalCode ?? "",
  address: school.address ?? "",

  logoUrl: school.logoUrl ?? "",

  primaryColor:
    school.primaryColor ?? "#2563eb",

  secondaryColor:
    school.secondaryColor ?? "#0f172a",
});
    
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  fetchSchoolProfile();
}, []);

  // --------------------------------------------------------------------------
  // Render
  // --------------------------------------------------------------------------

if (isLoading) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
      Loading school profile...
    </div>
  );
}

  return (
    <div className="space-y-8">

      <SchoolInfoCard
        formData={formData}
        setFormData={setFormData}
      />

      <ContactInfoCard
        formData={formData}
        setFormData={setFormData}
      />

      <AddressCard
        formData={formData}
        setFormData={setFormData}
      />

      <InstitutionIdentityCard
        formData={formData}
        setFormData={setFormData}
      />

      {/* ---------------------------------------------------------------------- */}
      {/* Actions */}
      {/* ---------------------------------------------------------------------- */}

      <div className="flex justify-end gap-4 border-t border-slate-200 pt-6">

        <button
          type="button"
          className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleSave}
          disabled={!hasUnsavedChanges || isSaving}
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>

      </div>

    </div>
  );
}