"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  {
    name: "Your Idea",
    score: 92,
  },
  {
    name: "Competitor A",
    score: 74,
  },
  {
    name: "Competitor B",
    score: 67,
  },
  {
    name: "Competitor C",
    score: 81,
  },
];

export default function CompetitorChart() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="mb-6 text-xl font-semibold text-white">
        Competitor Comparison
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="#333" strokeDasharray="3 3" />

            <XAxis dataKey="name" stroke="#aaa" />

            <YAxis stroke="#aaa" />

            <Tooltip />

            <Bar
              dataKey="score"
              radius={[8, 8, 0, 0]}
              fill="#8b5cf6"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}