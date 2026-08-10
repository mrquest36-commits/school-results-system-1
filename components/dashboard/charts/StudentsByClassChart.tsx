"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

type Props = {
  data: {
    name: string;
    students: number;
  }[];
};

const COLORS = [
  "#2563EB",
  "#3B82F6",
  "#60A5FA",
  "#93C5FD",
  "#1D4ED8",
  "#2563EB",
];

export default function StudentsByClassChart({
  data,
}: Props) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart
        data={data}
        margin={{
          top: 20,
          right: 20,
          left: 0,
          bottom: 10,
        }}
      >
        <CartesianGrid
          vertical={false}
          stroke="#E2E8F0"
        />

        <XAxis
          dataKey="name"
          tickLine={false}
          axisLine={false}
        />

        <YAxis
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
        />

        <Tooltip
          cursor={{ fill: "#F8FAFC" }}
        />

        <Bar
          dataKey="students"
          radius={[8, 8, 0, 0]}
        >
          {data.map((_, index) => (
            <Cell
              key={index}
              fill={
                COLORS[index % COLORS.length]
              }
            />
          ))}
        </Bar>

      </BarChart>
    </ResponsiveContainer>
  );
}