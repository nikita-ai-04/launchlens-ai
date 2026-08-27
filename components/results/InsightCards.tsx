"use client";

import {
  TrendingUp,
  ShieldCheck,
  Users,
  DollarSign,
} from "lucide-react";

const cards = [
  {
    title: "Market Demand",
    value: "High",
    color: "text-green-400",
    icon: TrendingUp,
  },
  {
    title: "Competition",
    value: "Medium",
    color: "text-yellow-400",
    icon: Users,
  },
  {
    title: "Scalability",
    value: "Excellent",
    color: "text-violet-400",
    icon: DollarSign,
  },
  {
    title: "Investment Potential",
    value: "Strong",
    color: "text-cyan-400",
    icon: ShieldCheck,
  },
];

export default function InsightCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <Icon
              className={`${card.color}`}
              size={34}
            />

            <h3 className="mt-6 text-lg text-zinc-400">
              {card.title}
            </h3>

            <p
              className={`mt-2 text-3xl font-bold ${card.color}`}
            >
              {card.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}