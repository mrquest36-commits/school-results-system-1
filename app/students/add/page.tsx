import AppLayout from "@/components/layout/AppLayout";
import PageHeader from "@/components/ui/PageHeader";
import StudentForm from "@/components/students/StudentForm";

export default function AddStudentPage() {
  return (
    <AppLayout>
      <PageHeader
        title="Add Student"
        description="Register a new student into the school."
      />

      <StudentForm />
    </AppLayout>
  );
}