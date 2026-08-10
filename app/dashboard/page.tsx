import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardStats from "@/components/dashboard/DashboardStats";
import DashboardCharts from "@/components/dashboard/DashboardCharts";

export default function DashboardPage() {
  return (
    <DashboardLayout>

      <DashboardHeader />

      <DashboardStats />

      <DashboardCharts />

    </DashboardLayout>
  );
}