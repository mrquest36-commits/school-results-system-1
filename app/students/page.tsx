import AppLayout from "@/components/layout/AppLayout";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import Table from "@/components/ui/Table";

import StudentRow from "@/components/students/StudentRow";

import { students } from "@/data/students";

export default function StudentsPage() {
  return (
    <AppLayout>
      <PageHeader
        title="Students"
        description="Manage all registered students."
        action={<Button>Add Student</Button>}
      />

      <Table
        columns={[
          "Student ID",
          "Full Name",
          "Gender",
          "Class",
          "Status",
          "Actions",
        ]}
      >
        {students.map((student) => (
          <StudentRow
            key={student.id}
            student={student}
          />
        ))}
      </Table>
    </AppLayout>
  );
}