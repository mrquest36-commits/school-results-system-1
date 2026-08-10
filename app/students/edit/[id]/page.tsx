import AppLayout from "@/components/layout/AppLayout";
import PageHeader from "@/components/ui/PageHeader";
import StudentForm from "@/components/students/StudentForm";
import { getStudentById } from "@/services/api/studentApi";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditStudentPage({
  params,
}: Props) {
  const { id } = await params;

  const student = await getStudentById(Number(id));

  return (
    <AppLayout>
      <PageHeader
        title="Edit Student"
        description="Update student information."
      />

      <StudentForm
        initialData={student}
        isEditing
      />
    </AppLayout>
  );
}