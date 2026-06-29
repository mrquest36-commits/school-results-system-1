import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import { dashboardStats } from "@/data/dashboard";

export default function HomePage() {
  return (
    <AppLayout>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {dashboardStats.map((stat) => (
       <StatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          icon={<stat.icon size={32} />}
          description={stat.description}
        />
      ))}
      </div>
      
    </AppLayout>
  );
}