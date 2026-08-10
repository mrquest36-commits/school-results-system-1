import React from "react";

type StatCardProps = {
  title: string;
  value: string | number;

  icon: React.ReactNode;

  subtitle?: string;

  trend?: string;

  trendType?: "positive" | "negative" | "neutral";
};

export default function StatCard({
  title,
  value,
  icon,
  subtitle,
  trend,
  trendType = "neutral",
}: StatCardProps) {
  const trendColor = {
    positive: "text-green-600",
    negative: "text-red-600",
    neutral: "text-slate-500",
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="mb-6 flex items-center justify-between">

        <div className="rounded-2xl bg-blue-50 p-3 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">

          {icon}

        </div>

        {trend && (
          <span
            className={`text-sm font-semibold ${trendColor[trendType]}`}
          >
            {trend}
          </span>
        )}

      </div>

      <p className="text-sm font-medium uppercase tracking-wide text-slate-500">

        {title}

      </p>

      <h2 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">

        {value}

      </h2>

      {subtitle && (
        <p className="mt-3 text-sm text-slate-500">

          {subtitle}

        </p>
      )}

    </div>
  );
}