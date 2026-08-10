type DashboardHeaderProps = {
  userName?: string;
};

export default function DashboardHeader({
  userName = "Administrator",
}: DashboardHeaderProps) {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <div className="mb-8 flex flex-col gap-2">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900">
        {greeting}, {userName}
      </h1>

      <p className="text-lg text-slate-500">
        Welcome back. Here's what's happening across your school today.
      </p>
    </div>
  );
}