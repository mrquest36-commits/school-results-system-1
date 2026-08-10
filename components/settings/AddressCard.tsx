import { Dispatch, SetStateAction } from "react";

import FormSection from "@/components/ui/FormSection";
import TextField from "@/components/ui/TextField";
import TextAreaField from "@/components/ui/TextAreaField";

import { SchoolFormData } from "@/types/SchoolForm";

// ============================================================================
// Component Props
// ============================================================================

type AddressCardProps = {
  formData: SchoolFormData;
  setFormData: Dispatch<
    SetStateAction<SchoolFormData>
  >;
};

// ============================================================================
// Address Card
//
// Collects the school's physical location.
// ============================================================================

export default function AddressCard({
  formData,
  setFormData,
}: AddressCardProps) {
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
      title="Address"
      description="Physical location of the school."
    >
      <div className="grid gap-6 md:grid-cols-2">

        <TextField
          label="Country"
          name="country"
          value={formData.country}
          placeholder="Ghana"
          onChange={(e) =>
            updateField("country", e.target.value)
          }
        />

        <TextField
          label="Region"
          name="region"
          value={formData.region}
          placeholder="Greater Accra"
          onChange={(e) =>
            updateField("region", e.target.value)
          }
        />

        <TextField
          label="City / Town"
          name="city"
          value={formData.city}
          placeholder="Accra"
          onChange={(e) =>
            updateField("city", e.target.value)
          }
        />

        <TextField
          label="Postal Code"
          name="postalCode"
          value={formData.postalCode}
          placeholder="GA-123-4567"
          onChange={(e) =>
            updateField("postalCode", e.target.value)
          }
        />

      </div>

      <TextAreaField
        label="Street Address"
        name="address"
        value={formData.address}
        placeholder="Enter the full school address..."
        rows={4}
        onChange={(e) =>
          updateField("address", e.target.value)
        }
      />

    </FormSection>
  );
}