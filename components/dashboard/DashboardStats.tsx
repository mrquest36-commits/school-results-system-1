"use client";

import { useEffect, useState } from "react";

import {
  Users,
  GraduationCap,
  School,
  BookOpen,
} from "lucide-react";

import StatCard from "@/components/ui/StatCard";

import {
  getDashboardStats,
  type DashboardStats as DashboardStatsType,
} from "@/services/api/dashboardApi";

export default function DashboardStats() {
  const [stats, setStats] =
    useState<DashboardStatsType | null>(null);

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
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

      <StatCard
        title="Students"
        value={stats?.students ?? "..."}
        subtitle={`${stats?.activeStudents ?? 0} Active • ${
          stats?.inactiveStudents ?? 0
        } Inactive`}
        icon={<Users size={22} />}
      />

      <StatCard
        title="Teachers"
        value={stats?.teachers ?? "..."}
        subtitle="Teaching staff"
        icon={<GraduationCap size={22} />}
      />

      <StatCard
        title="Classes"
        value={stats?.classes ?? "..."}
        subtitle="Active classes"
        icon={<School size={22} />}
      />

      <StatCard
        title="Subjects"
        value={stats?.subjects ?? "..."}
        subtitle="Subjects offered"
        icon={<BookOpen size={22} />}
      />

    </div>
  );
}