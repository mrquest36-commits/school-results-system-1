import { Dispatch, SetStateAction } from "react";

import FormSection from "@/components/ui/FormSection";
import TextField from "@/components/ui/TextField";

import { SchoolFormData } from "@/types/SchoolForm";

// ============================================================================
// Component Props
// ============================================================================

type SchoolInfoCardProps = {
  formData: SchoolFormData;
  setFormData: Dispatch<
    SetStateAction<SchoolFormData>
  >;
};

// ============================================================================
// School Information Card
//
// Collects the school's identity information.
// ============================================================================

export default function SchoolInfoCard({
  formData,
  setFormData,
}: SchoolInfoCardProps) {
  // --------------------------------------------------------------------------
  // Generic field updater
  // --------------------------------------------------------------------------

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
      title="School Information"
      description="Basic identity details of your institution."
    >
      <div className="grid gap-6 md:grid-cols-2">

        <TextField
          label="School Name"
          name="schoolName"
          value={formData.schoolName}
          placeholder="Quest Academy"
          required
          onChange={(e) =>
            updateField(
              "schoolName",
              e.target.value
            )
          }
        />

        <TextField
          label="School Code"
          name="schoolCode"
          value={formData.schoolCode}
          placeholder="QST001"
          required
          onChange={(e) =>
            updateField(
              "schoolCode",
              e.target.value
            )
          }
        />

      </div>

      <TextField
        label="School Motto"
        name="motto"
        value={formData.motto}
        placeholder="Knowledge for Excellence"
        onChange={(e) =>
          updateField(
            "motto",
            e.target.value
          )
        }
      />

    </FormSection>
  );
}