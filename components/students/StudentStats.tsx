"use client";

import StatCard from "@/components/ui/StatCard";

import {
  Users,
  UserCheck,
  UserX,
} from "lucide-react";

type Props = {
  total: number;
  active: number;
  inactive: number;
};

export default function StudentStats({
  total,
  active,
  inactive,
}: Props) {
  return (
    <div className="mb-6 grid gap-5 md:grid-cols-3">

      <StatCard
        title="Total Students"
        value={String(total)}
        description="Registered students"
        icon={<Users size={28} />}
      />

      <StatCard
        title="Active Students"
        value={String(active)}
        description="Currently active"
        icon={<UserCheck size={28} />}
      />

      <StatCard
        title="Inactive Students"
        value={String(inactive)}
        description="Currently inactive"
        icon={<UserX size={28} />}
      />

    </div>
  );
}