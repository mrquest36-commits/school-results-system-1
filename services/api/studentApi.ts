import { API } from "@/config/api";
import type {
  Student,
  CreateStudentData,
  StudentListResponse,
} from "@/types/student";


export async function getStudents(
  search = "",
  page = 1,
  limit = 10,
  classFilter = "",
  statusFilter = ""
): Promise<StudentListResponse> {
  const response = await fetch(
    `${API.BASE_URL}/students?search=${encodeURIComponent(
      search
    )}&page=${page}&limit=${limit}&class=${encodeURIComponent(
      classFilter
    )}&status=${encodeURIComponent(statusFilter)}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to load students");
  }

  return response.json();
}

export async function getStudentById(id: number): Promise<Student> {
  const response = await fetch(
    `${API.BASE_URL}/students/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to load student");
  }

  return response.json();
}


export async function createStudent(data: CreateStudentData) {
  const response = await fetch(`${API.BASE_URL}/students`, {
  cache: "no-store", 
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create student");
  }

  return response.json();
}


export async function updateStudent(
  id: number,
  data: CreateStudentData
) {
  const response = await fetch(
    `${API.BASE_URL}/students/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update student");
  }

  return response.json();
}

export async function deleteStudent(
  id: number
) {
  const response = await fetch(
    `${API.BASE_URL}/students/${id}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete student");
  }

  return response.json();
}

