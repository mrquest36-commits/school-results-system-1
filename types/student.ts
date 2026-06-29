export type Student = {
  id: number;
  studentId: string;
  firstName: string;
  lastName: string;
  gender: "Male" | "Female";
  className: string;
  guardianName: string;
  guardianPhone: string;
  admissionYear: number;
  status: "Active" | "Inactive";
};