import { Dispatch, SetStateAction } from "react";

import FormSection from "@/components/ui/FormSection";
import TextField from "@/components/ui/TextField";

import { SchoolFormData } from "@/types/SchoolForm";

// ============================================================================
// Component Props
// ============================================================================

type ContactInfoCardProps = {
  formData: SchoolFormData;
  setFormData: Dispatch<
    SetStateAction<SchoolFormData>
  >;
};

// ============================================================================
// Contact Information Card
//
// Collects the school's communication details.
// ============================================================================

export default function ContactInfoCard({
  formData,
  setFormData,
}: ContactInfoCardProps) {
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
      title="Contact Information"
      description="How parents and visitors can reach your school."
    >
      <div className="grid gap-6 md:grid-cols-2">

        <TextField
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          placeholder="info@school.edu"
          onChange={(e) =>
            updateField("email", e.target.value)
          }
        />

        <TextField
          label="Phone Number"
          name="phone"
          value={formData.phone}
          placeholder="+233 XX XXX XXXX"
          onChange={(e) =>
            updateField("phone", e.target.value)
          }
        />

      </div>

      <TextField
        label="Website"
        name="website"
        value={formData.website}
        placeholder="https://www.school.edu"
        onChange={(e) =>
          updateField("website", e.target.value)
        }
      />

    </FormSection>
  );
}