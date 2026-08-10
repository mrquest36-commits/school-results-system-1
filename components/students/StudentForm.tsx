"use client";

import { useEffect, useState } from "react";

import Card from "@/components/ui/Card";
import InputField from "@/components/ui/InputField";
import SelectField from "@/components/ui/SelectField";
import FormGrid from "@/components/ui/FormGrid";
import { studentSchema } from "@/schemas/studentSchema";
import { createStudent, updateStudent } from "@/services/api/studentApi";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

const genderOptions = [
  { label: "Male", value: "Male" },
  { label: "Female", value: "Female" },
];

const classOptions = [
  { label: "JHS 1", value: "JHS 1" },
  { label: "JHS 2", value: "JHS 2" },
  { label: "JHS 3", value: "JHS 3" },
];

const statusOptions = [
  { label: "Active", value: "Active" },
  { label: "Inactive", value: "Inactive" },
];


// Describes the form's raw, in-progress state — every field is a plain
// string, including ones that are empty before the user has chosen anything.
// This is intentionally separate from StudentFormValues (the Zod-inferred
// type), which describes only VALID, submittable data (e.g. gender must be
// "Male" | "Female", never ""). Using StudentFormValues for form state would
// make an empty/unselected dropdown impossible to represent.
type StudentFormState = {
  firstName: string;
  lastName: string;
  gender: string;
  className: string;
  status: string;
  guardianName: string;
  guardianPhone: string;
};

type FormErrors = Partial<Record<keyof StudentFormState, string>>;
type StudentFormProps = {
  initialData?: StudentFormState;
  isEditing?: boolean;
};

export default function StudentForm({
  initialData,
  isEditing = false,
}: StudentFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<StudentFormState>(
  initialData ?? {
    firstName: "",
    lastName: "",
    gender: "",
    className: "",
    status: "Active",
    guardianName: "",
    guardianPhone: "",
  }
  );

  useEffect(() => {
  if (initialData) {
    setFormData({
      firstName: initialData.firstName,
      lastName: initialData.lastName,
      gender: initialData.gender,
      className: initialData.className,
      status: initialData.status,
      guardianName: initialData.guardianName,
      guardianPhone: initialData.guardianPhone,
    });
  }
}, [initialData]);

  const [errors, setErrors] = useState<FormErrors>({});

  function handleChange(field: keyof StudentFormState, value: string) {
    setFormData((previousData) => ({
      ...previousData,
      [field]: value,
    }));

    // Clear this field's error immediately on change
    if (errors[field]) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [field]: undefined,
      }));
    }
  }

  function handleBlur(field: keyof StudentFormState) {
    const fieldSchema = studentSchema.shape[field];
    const result = fieldSchema.safeParse(formData[field]);

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: result.success ? undefined : result.error.issues[0].message,
    }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const result = studentSchema.safeParse(formData);

    if (!result.success) {
      const newErrors: FormErrors = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof StudentFormState;
        newErrors[field] = issue.message;
      }

      setErrors(newErrors);
      return;
    }

    // Validation passed.
    // Save Student logic (ID generation, persisting to data) is the NEXT
    // roadmap step — intentionally not implemented here yet.
   try {
  console.log("Validation passed");
  console.log(result.data);

  if (isEditing && initialData) {
  await updateStudent(
    (initialData as any).id,
    result.data
  );
} else {
  await createStudent(result.data);
}

  console.log("Student created");

  router.push("/students");
} catch (error) {
  console.error(error);

  alert("Failed to save student.");
}
}

  return (
    <Card
      title={
      isEditing
      ? "Edit Student"
      : "Add Student"
      }
>
      <form onSubmit={handleSubmit}>
        <FormGrid>
          <InputField
            label="First Name"
            name="firstName"
            value={formData.firstName}
            placeholder="Enter first name"
            required
            error={errors.firstName}
            onChange={(event) => handleChange("firstName", event.target.value)}
            onBlur={() => handleBlur("firstName")}
          />

          <InputField
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            placeholder="Enter last name"
            required
            error={errors.lastName}
            onChange={(event) => handleChange("lastName", event.target.value)}
            onBlur={() => handleBlur("lastName")}
          />

          <SelectField
            label="Gender"
            name="gender"
            value={formData.gender}
            options={genderOptions}
            required
            error={errors.gender}
            onChange={(event) => handleChange("gender", event.target.value)}
            onBlur={() => handleBlur("gender")}
          />

          <SelectField
            label="Class"
            name="className"
            value={formData.className}
            options={classOptions}
            required
            error={errors.className}
            onChange={(event) => handleChange("className", event.target.value)}
            onBlur={() => handleBlur("className")}
          />

          <SelectField
            label="Status"
            name="status"
            value={formData.status}
            options={statusOptions}
            required
            error={errors.status}
            onChange={(event) => handleChange("status", event.target.value)}
            onBlur={() => handleBlur("status")}
          />

          <InputField
            label="Guardian Name"
            name="guardianName"
            value={formData.guardianName}
            placeholder="Enter guardian's name"
            required
            error={errors.guardianName}
            onChange={(event) => handleChange("guardianName", event.target.value)}
            onBlur={() => handleBlur("guardianName")}
          />

          <InputField
            label="Guardian Phone"
            name="guardianPhone"
            type="tel"
            value={formData.guardianPhone}
            placeholder="Enter guardian's phone number"
            required
            error={errors.guardianPhone}
            onChange={(event) => handleChange("guardianPhone", event.target.value)}
            onBlur={() => handleBlur("guardianPhone")}
          />
        </FormGrid>

        <div className="mt-6">
          <Button type="submit" size="lg">
            {isEditing
            ? "Update Student"
            : "Save Student"}
          </Button>
        </div>
      </form>
    </Card>
  );
}