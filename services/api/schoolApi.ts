import { School } from "@/types/school";

const API_URL = "http://localhost:5000/api";

export async function getSchool() {
  const response = await fetch(
    `${API_URL}/school`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch school."
    );
  }

  return (await response.json()) as School;
}