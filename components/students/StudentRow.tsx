import type { Student } from "@/types/student";
import Button from "@/components/ui/Button";

type StudentRowProps = {
  student: Student;
};

export default function StudentRow({
  student,
}: StudentRowProps) {
  return (
    <tr className="border-t border-slate-200 hover:bg-slate-50">
      <td className="px-6 py-4">{student.studentId}</td>

      <td className="px-6 py-4">
        {student.firstName} {student.lastName}
      </td>

      <td className="px-6 py-4">{student.gender}</td>

      <td className="px-6 py-4">{student.className}</td>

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
          <Button>Edit</Button>

          <Button>Delete</Button>
        </div>
      </td>
    </tr>
  );
}