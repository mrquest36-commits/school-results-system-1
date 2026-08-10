import { API } from "@/config/api";

export type DashboardStats = {
  students: number;
  teachers: number;
  classes: number;
  subjects: number;

  activeStudents: number;
  inactiveStudents: number;

  classDistribution: {
    name: string;
    students: number;
  }[];
};

export async function getDashboardStats(): Promise<DashboardStats> {
  const response = await fetch(
    `${API.BASE_URL}/dashboard`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to load dashboard.");
  }

  return response.json();
}