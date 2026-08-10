"use client";

// ============================================================================
// Academic Year Form
//
// Form for creating or editing an Academic Year.
// ============================================================================

import { useEffect, useState } from "react";

import {
  Button,
  DateInput,
  TextInput,
} from "@/components/ui";

import { AcademicYear } from "@/types/AcademicYear";

import {
  createAcademicYear,
  updateAcademicYear,
} from "@/services/academicYear.service";

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

type Props = {
  onCancel?: () => void;
  onSaved?: () => void;
  academicYear?: AcademicYear | null;
};

// -----------------------------------------------------------------------------
// Form Data
// -----------------------------------------------------------------------------

type AcademicYearFormData = {
  name: string;
  startDate: string;
  endDate: string;
};

export default function AcademicYearForm({
  onCancel,
  onSaved,
  academicYear,
}: Props) {

  // --------------------------------------------------------------------------
  // Form State
  // --------------------------------------------------------------------------

  const [formData, setFormData] =
    useState<AcademicYearFormData>({
      name: "",
      startDate: "",
      endDate: "",
    });

  // --------------------------------------------------------------------------
  // Validation Errors
  // --------------------------------------------------------------------------

  const [errors, setErrors] = useState({
    name: "",
    startDate: "",
    endDate: "",
  });

  // --------------------------------------------------------------------------
  // Populate form when editing
  // --------------------------------------------------------------------------

  useEffect(() => {

    if (!academicYear) return;

    setFormData({
      name: academicYear.name,
      startDate:
        academicYear.startDate.slice(0, 10),
      endDate:
        academicYear.endDate.slice(0, 10),
    });

  }, [academicYear]);

  // --------------------------------------------------------------------------
  // Handle Input Change
  // --------------------------------------------------------------------------

  function handleChange(
    field: keyof AcademicYearFormData,
    value: string
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  }

  // --------------------------------------------------------------------------
  // Validate Form
  // --------------------------------------------------------------------------

  function validateForm() {

    const newErrors = {
      name: "",
      startDate: "",
      endDate: "",
    };

    let valid = true;

    if (!formData.name.trim()) {
      newErrors.name =
        "Academic Year is required.";
      valid = false;
    }

    if (!formData.startDate) {
      newErrors.startDate =
        "Start Date is required.";
      valid = false;
    }

    if (!formData.endDate) {
      newErrors.endDate =
        "End Date is required.";
      valid = false;
    }

    if (
      formData.startDate &&
      formData.endDate &&
      formData.startDate >= formData.endDate
    ) {
      newErrors.endDate =
        "End Date must be after Start Date.";
      valid = false;
    }

    setErrors(newErrors);

    return valid;
  }

  // --------------------------------------------------------------------------
  // Submit
  // --------------------------------------------------------------------------

  async function handleSubmit(
    event: React.FormEvent
  ) {

    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {

  if (academicYear) {

  await updateAcademicYear(
    academicYear.id,
    formData
  );

} else {

  await createAcademicYear(
    formData
  );

}

  onSaved?.();

} catch (error) {

  if (error instanceof Error) {

    setErrors((previous) => ({
      ...previous,
      name: error.message,
    }));

  }

}
  }

  // --------------------------------------------------------------------------
  // Render
  // --------------------------------------------------------------------------

  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >

      <TextInput
        label="Academic Year"
        placeholder="2026/2027"
        value={formData.name}
        error={errors.name}
        onChange={(event) =>
          handleChange(
            "name",
            event.target.value
          )
        }
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        <DateInput
          label="Start Date"
          value={formData.startDate}
          error={errors.startDate}
          onChange={(event) =>
            handleChange(
              "startDate",
              event.target.value
            )
          }
        />

        <DateInput
          label="End Date"
          value={formData.endDate}
          error={errors.endDate}
          onChange={(event) =>
            handleChange(
              "endDate",
              event.target.value
            )
          }
        />

      </div>

      <div className="flex justify-end gap-4 border-t border-slate-200 pt-6">

        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit">
          {academicYear
            ? "Update Academic Year"
            : "Save Academic Year"}
        </Button>

      </div>

    </form>

  );

}