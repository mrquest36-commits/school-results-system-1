import { students } from "@/data/students";

/**
 * Generates the next sequential Student ID in the format SCH-YYYY-XXX.
 */
export function generateStudentId(): string {
  const year = new Date().getFullYear();

  const lastStudentId = students.at(-1)?.studentId;
  const lastSequence = lastStudentId
    ? parseInt(lastStudentId.split("-")[2], 10)
    : 0;

  const sequence = String(lastSequence + 1).padStart(3, "0");

  return `SCH-${year}-${sequence}`;
}

/**
 * Generates the next numeric internal ID.
 */
export function generateNextId(): number {
  const lastId = students.at(-1)?.id ?? 0;
  return lastId + 1;
}

/**
 * Returns the current admission year.
 */
export function getAdmissionYear(): number {
  return new Date().getFullYear();
}