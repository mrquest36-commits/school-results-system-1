"use client";

import { useEffect, useState } from "react";
import Table from "@/components/ui/Table";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import StudentToolbar from "./StudentToolbar";
import StudentRow from "./StudentRow";
import { getStudents, deleteStudent, } from "@/services/api/studentApi";
import type { Student } from "@/types/student";
import StudentStats from "./StudentStats";
import { toast } from "sonner";


const PAGE_SIZE = 10;

export default function StudentTable() {
  const [students, setStudents] = useState<Student[]>([]);

  const [search, setSearch] = useState("");

  const [classFilter, setClassFilter] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("");

  const [page, setPage] = useState(1);

  const [totalRecords, setTotalRecords] =
    useState(0);

  const [totalPages, setTotalPages] =
    useState(1);

  const [selectedStudent, setSelectedStudent] =
    useState<Student | null>(null);

  const activeStudents = students.filter(
  (student) => student.status === "Active"
).length;

const inactiveStudents = students.filter(
  (student) => student.status === "Inactive"
).length;

  async function loadStudents() {
    try {
      const result = await getStudents(
        search,
        page,
        PAGE_SIZE,
        classFilter,
        statusFilter
      );

      setStudents(result.data);

      setTotalRecords(result.total);

      setTotalPages(result.totalPages);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      loadStudents();
    }, 300);

    return () => clearTimeout(timer);
  }, [
    search,
    classFilter,
    statusFilter,
    page,
  ]);

  async function handleDelete() {
    if (!selectedStudent) return;

    try {
      await deleteStudent(selectedStudent.id);

      toast.success("Student deleted successfully.");

      setSelectedStudent(null);

      loadStudents();
    } catch (error) {
      console.error(error);

      toast.error("Unable to load students.");

      toast.error("Failed to delete student.");
    }
  }

  function previousPage() {
    if (page > 1) {
      setPage((current) => current - 1);
    }
  }

  function nextPage() {
    if (page < totalPages) {
      setPage((current) => current + 1);
    }
  }

  function handleSearch(value: string) {
    setSearch(value);

    setPage(1);
  }

  function handleClassFilter(value: string) {
    setClassFilter(value);

    setPage(1);
  }

  function handleStatusFilter(value: string) {
    setStatusFilter(value);

    setPage(1);
  }
    return (
    <>

    <StudentStats
      total={totalRecords}
      active={activeStudents}
      inactive={inactiveStudents}
    />
      <StudentToolbar
        search={search}
        onSearch={handleSearch}
        classFilter={classFilter}
        onClassFilter={handleClassFilter}
        statusFilter={statusFilter}
        onStatusFilter={handleStatusFilter}
      />

      {students.length === 0 ? (
        <EmptyState
          title="No students found"
          description="Try adjusting your search or filters."
        />
      ) : (
        <>
          <Table
            title="Students"
            description="Manage all registered students."
            total={totalRecords}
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
                onDelete={setSelectedStudent}
              />
            ))}
          </Table>

          <Pagination
            page={page}
            totalPages={totalPages}
            totalRecords={totalRecords}
            pageSize={PAGE_SIZE}
            onPrevious={previousPage}
            onNext={nextPage}
          />
        </>
      )}

      <ConfirmDialog
        open={selectedStudent !== null}
        title="Delete Student"
        studentName={
          selectedStudent
            ? `${selectedStudent.firstName} ${selectedStudent.lastName}`
            : ""
        }
        studentId={
          selectedStudent?.studentId ?? ""
        }
        onConfirm={handleDelete}
        onCancel={() => setSelectedStudent(null)}
      />
    </>
  );
}