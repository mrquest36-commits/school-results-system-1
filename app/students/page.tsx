import AppLayout from "@/components/layout/AppLayout";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";

import StudentTable from "@/components/students/StudentTable";

export default function StudentsPage() {
  return (
    <AppLayout>
     <PageHeader
      title="Students"
      description="Manage all registered students."
      />

      <StudentTable />
    </AppLayout>
  );
}