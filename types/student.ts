export type Student = {
  id: number;
  studentId: string;
  firstName: string;
  lastName: string;
  gender: "Male" | "Female";
  className: string;
  guardianName: string;
  guardianPhone: string;
  admissionDate: string;
  status: "Active" | "Inactive";
};

export type CreateStudentData = Omit<
  Student,
  "id" |
  "studentId" |
  "admissionDate"
>;

export type StudentListResponse = {
  data: Student[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};