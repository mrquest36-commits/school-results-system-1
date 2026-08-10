import SettingsHeader from "@/components/settings/SettingsHeader";
import DashboardCard from "@/components/dashboard/DashboardCard";

export default function SettingsPage() {
  return (
    <>
      <SettingsHeader />

      <DashboardCard
        title="Welcome to Settings"
        subtitle="Configure every aspect of your school management system."
      >
        <div className="py-12 text-center text-slate-500">
          Select a settings category from the left sidebar to begin configuring your school.
        </div>
      </DashboardCard>
    </>
  );
}