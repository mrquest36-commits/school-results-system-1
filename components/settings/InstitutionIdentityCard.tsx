import { Dispatch, SetStateAction } from "react";

import FormSection from "@/components/ui/FormSection";
import ColorField from "@/components/ui/ColorField";

import { SchoolFormData } from "@/types/SchoolForm";

// ============================================================================
// Component Props
// ============================================================================

type InstitutionIdentityCardProps = {
  formData: SchoolFormData;
  setFormData: Dispatch<
    SetStateAction<SchoolFormData>
  >;
};

// ============================================================================
// Institution Identity
//
// Configures the school's visual identity.
// ============================================================================

export default function InstitutionIdentityCard({
  formData,
  setFormData,
}: InstitutionIdentityCardProps) {

  function updateField(
    field: keyof SchoolFormData,
    value: string
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  return (
    <FormSection
      title="Institution Identity"
      description="Configure the school's logo and theme colours."
    >
      {/* -------------------------------------------------- */}
      {/* Logo Placeholder                                   */}
      {/* -------------------------------------------------- */}

      <div className="mb-8">

        <label className="mb-2 block text-sm font-medium text-slate-700">
          School Logo
        </label>

        <div className="flex h-44 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50">

          <div className="text-center">

            <div className="text-5xl">
              🏫
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Logo upload will be available in Version 1.1
            </p>

          </div>

        </div>

      </div>

      {/* -------------------------------------------------- */}
      {/* Theme Colours                                      */}
      {/* -------------------------------------------------- */}

      <div className="grid gap-6 md:grid-cols-2">

        <ColorField
          label="Primary Theme Colour"
          name="primaryColor"
          value={formData.primaryColor}
          onChange={(e) =>
            updateField(
              "primaryColor",
              e.target.value
            )
          }
        />

        <ColorField
          label="Secondary Theme Colour"
          name="secondaryColor"
          value={formData.secondaryColor}
          onChange={(e) =>
            updateField(
              "secondaryColor",
              e.target.value
            )
          }
        />

      </div>

    </FormSection>
  );
}