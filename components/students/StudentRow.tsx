"use client";

import Link from "next/link";

import type { Student } from "@/types/student";

import { useRouter } from "next/navigation";
import ActionMenu from "@/components/ui/ActionMenu";

type StudentRowProps = {
  student: Student;
  onDelete: (student: Student) => void;
};

export default function StudentRow({
  student,
  onDelete,
}: StudentRowProps) {
  const router = useRouter();
  return (
    <tr className="border-t border-slate-200 hover:bg-slate-50">
      <td className="px-6 py-4">
        <Link
          href={`/students/${student.id}`}
          className="font-medium text-blue-600 hover:underline"
        >
          {student.studentId}
        </Link>
      </td>

      <td className="px-6 py-4">
        {student.firstName} {student.lastName}
      </td>

      <td className="px-6 py-4">
        {student.gender}
      </td>

      <td className="px-6 py-4">
        {student.className}
      </td>

      <td className="px-6 py-4">
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${
            student.status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {student.status}
        </span>
      </td>

      <td className="px-6 py-4">
        <div className="flex gap-2">

          <ActionMenu
  items={[
    {
      label: "View",
      onClick: () =>
        router.push(`/students/${student.id}`),
    },
    {
      label: "Edit",
      onClick: () =>
        router.push(`/students/edit/${student.id}`),
    },
    {
      label: "Delete",
      danger: true,
      onClick: () => onDelete(student),
    },
  ]}
/>
        </div>
      </td>
    </tr>
  );
}