"use client";

import { useEffect, useState } from "react";

import DashboardCard from "./DashboardCard";
import StudentsByClassChart from "@/components/dashboard/charts/StudentsByClassChart";
import {
  getDashboardStats,
  type DashboardStats,
} from "@/services/api/dashboardApi";

export default function DashboardCharts() {
  const [stats, setStats] =
    useState<DashboardStats | null>(null);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const data =
          await getDashboardStats();

        setStats(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadDashboard();
  }, []);

  return (
    <div className="grid gap-6 xl:grid-cols-3">

      <div className="xl:col-span-2">
        <DashboardCard
          title="Student Growth"
          subtitle="Monthly student admissions"
        >
          <div className="flex h-80 items-center justify-center rounded-xl border-2 border-dashed border-slate-200 text-slate-400">
            Student Growth Chart
          </div>
        </DashboardCard>
      </div>

      <DashboardCard
        title="Students by Class"
        subtitle="Current distribution"
      >
        <StudentsByClassChart
          data={
            stats?.classDistribution ?? []
          }
        />
      </DashboardCard>

    </div>
  );
}