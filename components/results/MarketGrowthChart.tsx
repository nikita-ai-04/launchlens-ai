"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", value: 18 },
  { month: "Feb", value: 28 },
  { month: "Mar", value: 40 },
  { month: "Apr", value: 56 },
  { month: "May", value: 72 },
  { month: "Jun", value: 90 },
];

export default function MarketGrowthChart() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="mb-6 text-xl font-semibold text-white">
        Market Growth Prediction
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="#333" strokeDasharray="3 3" />

            <XAxis dataKey="month" stroke="#aaa" />

            <YAxis stroke="#aaa" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#8b5cf6"
              strokeWidth={4}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}