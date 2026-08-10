"use client";

// ============================================================================
// Term Form
//
// Form for creating or editing a Term.
// ============================================================================

import { useEffect, useState } from "react";

import {
  Button,
  DateInput,
  Select,
  TextInput,
} from "@/components/ui";

import { AcademicYear } from "@/types/AcademicYear";
import { Term } from "@/types/Term";

import {
  loadAcademicYears,
} from "@/services/academicYear.service";

import {
  createTerm,
  updateTerm,
} from "@/services/term.service";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

type FormData = {
  academicYearId: string;
  name: string;
  startDate: string;
  endDate: string;
};

type Props = {
  onCancel?: () => void;
  onSaved?: () => void;
  term?: Term | null;
};

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export default function TermForm({
  onCancel,
  onSaved,
  term,
}: Props) {

  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const [academicYears, setAcademicYears] =
    useState<AcademicYear[]>([]);

  const [formData, setFormData] =
    useState<FormData>({
      academicYearId: "",
      name: "",
      startDate: "",
      endDate: "",
    });

  const [errors, setErrors] =
    useState({
      academicYearId: "",
      name: "",
      startDate: "",
      endDate: "",
    });

  // ---------------------------------------------------------------------------
  // Load Academic Years
  // ---------------------------------------------------------------------------

  useEffect(() => {

    async function fetchAcademicYears() {

      const data =
          await loadAcademicYears();

        setAcademicYears(
          data.filter(
            year => year.isActive
          )
        );

    }

    fetchAcademicYears();

  }, []);

  // ---------------------------------------------------------------------------
  // Editing
  // ---------------------------------------------------------------------------

  useEffect(() => {

    if (!term) return;

    setFormData({

      academicYearId:
        String(term.academicYearId),

      name: term.name,

      startDate:
        term.startDate.slice(0, 10),

      endDate:
        term.endDate.slice(0, 10),

    });

  }, [term]);

  // ---------------------------------------------------------------------------
  // Change
  // ---------------------------------------------------------------------------

  function handleChange(
    field: keyof FormData,
    value: string
  ) {

    setFormData(previous => ({
      ...previous,
      [field]: value,
    }));

  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  function validateForm() {

    const newErrors = {

      academicYearId: "",
      name: "",
      startDate: "",
      endDate: "",

    };

    let valid = true;

    if (!formData.academicYearId) {

      newErrors.academicYearId =
        "Academic Year is required.";

      valid = false;

    }

    if (!formData.name.trim()) {

      newErrors.name =
        "Term Name is required.";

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
      formData.startDate >=
      formData.endDate
    ) {

      newErrors.endDate =
        "End Date must be after Start Date.";

      valid = false;

    }

    setErrors(newErrors);

    return valid;

  }

  // ---------------------------------------------------------------------------
  // Submit
  // ---------------------------------------------------------------------------

  async function handleSubmit(
  event: React.FormEvent
) {

  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  try {

    if (term) {

      await updateTerm(
        term.id,
        {
          academicYearId:
            Number(formData.academicYearId),
          name: formData.name,
          startDate: formData.startDate,
          endDate: formData.endDate,
        }
      );

    } else {

      await createTerm({
        academicYearId:
          Number(formData.academicYearId),
        name: formData.name,
        startDate: formData.startDate,
        endDate: formData.endDate,
      });

    }

    onSaved?.();

  } catch (error) {

    if (!(error instanceof Error)) {
      return;
    }

    const message = error.message;

    if (message.includes("Academic Year")) {

      setErrors(previous => ({
        ...previous,
        academicYearId: message,
      }));

      return;
    }

    if (message.includes("End Date")) {

      setErrors(previous => ({
        ...previous,
        endDate: message,
      }));

      return;
    }

    setErrors(previous => ({
      ...previous,
      name: message,
    }));

  }

}

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >

      <Select
        label="Academic Year"
        value={formData.academicYearId}
        error={errors.academicYearId}
        onChange={(event) =>
          handleChange(
            "academicYearId",
            event.target.value
          )
        }
        options={academicYears.map(year => ({
          value: String(year.id),
          label: year.name,
        }))}
      />

      <TextInput
        label="Term Name"
        placeholder="First Term"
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
          {term
            ? "Update Term"
            : "Save Term"}
        </Button>

      </div>

    </form>

  );

}