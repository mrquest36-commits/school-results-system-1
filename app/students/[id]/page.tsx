import AppLayout from "@/components/layout/AppLayout";
import PageHeader from "@/components/ui/PageHeader";
import Card from "@/components/ui/Card";
import { getStudentById } from "@/services/api/studentApi";
import { formatDate } from "@/utils/dateFormatter";


type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function StudentDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  const student = await getStudentById(Number(id));

  return (
    <AppLayout>
      <PageHeader
        title={`${student.firstName} ${student.lastName}`}
        description={student.studentId}
      />

      <Card title="Student Information">
        <div className="grid grid-cols-2 gap-6">

          <div>
            <strong>Student ID</strong>
            <p>{student.studentId}</p>
          </div>

          <div>
            <strong>Admission Date</strong>
            <p>{formatDate(student.admissionDate)}</p>
          </div>

          <div>
            <strong>Gender</strong>
            <p>{student.gender}</p>
          </div>

          <div>
            <strong>Class</strong>
            <p>{student.className}</p>
          </div>

          <div>
            <strong>Status</strong>
            <p>{student.status}</p>
          </div>

          <div>
            <strong>Guardian</strong>
            <p>{student.guardianName}</p>
          </div>

          <div>
            <strong>Guardian Phone</strong>
            <p>{student.guardianPhone}</p>
          </div>

        </div>
      </Card>
    </AppLayout>
  );
}