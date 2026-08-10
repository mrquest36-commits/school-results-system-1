"use client";

import { useEffect, useState } from "react";
import { School } from "@/types/school";
import { getSchool } from "@/services/api/schoolApi";

export default function SchoolIdentity() {
  const [school, setSchool] = useState<School | null>(null);

  useEffect(() => {
    async function loadSchool() {
      try {
        const data = await getSchool();
        setSchool(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadSchool();
  }, []);

  return (
    <div className="border-b border-slate-200 p-6">

      <div className="flex justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-2xl font-bold text-blue-700">
          {school?.schoolName?.charAt(0) ?? "S"}
        </div>
      </div>

      <div className="mt-4 text-center">

        <h2 className="text-lg font-bold text-slate-900">
          {school?.schoolName ?? "School Management"}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {school?.motto ??
            "Configure your school profile"}
        </p>

      </div>

    </div>
  );
}