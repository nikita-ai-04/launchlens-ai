"use client";

import {
  TrendingUp,
  Users,
  DollarSign,
  Globe2,
} from "lucide-react";

const marketData = [
  {
    title: "Market Size",
    value: "$12.4B",
    description: "Total addressable market",
    icon: Globe2,
    color: "text-violet-400",
  },
  {
    title: "Growth Rate",
    value: "+18.7%",
    description: "Expected annual growth",
    icon: TrendingUp,
    color: "text-green-400",
  },
  {
    title: "Target Users",
    value: "42M+",
    description: "Potential customers",
    icon: Users,
    color: "text-cyan-400",
  },
  {
    title: "Revenue Potential",
    value: "$2.8B",
    description: "Estimated opportunity",
    icon: DollarSign,
    color: "text-yellow-400",
  },
];

export default function MarketAnalysis() {
  return (
    <section className="mt-16">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
          Market Intelligence
        </p>

        <h2 className="mt-2 text-3xl font-bold text-white">
          Market Analysis
        </h2>

        <p className="mt-3 max-w-2xl text-zinc-400">
          AI-estimated market opportunity based on your startup idea,
          industry trends, and target audience.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {marketData.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:bg-white/10"
            >
              <div className="flex items-center justify-between">
                <Icon size={30} className={item.color} />

                <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                  Positive
                </span>
              </div>

              <p className="mt-7 text-sm text-zinc-500">
                {item.title}
              </p>

              <h3 className="mt-2 text-3xl font-bold text-white">
                {item.value}
              </h3>

              <p className="mt-2 text-sm text-zinc-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-semibold text-white">
              Market Opportunity
            </h3>

            <p className="mt-2 text-zinc-400">
              Strong demand and favorable growth conditions indicate a
              promising market opportunity.
            </p>
          </div>

          <div className="rounded-2xl border border-green-500/20 bg-green-500/10 px-6 py-4 text-center">
            <p className="text-sm text-zinc-400">
              Opportunity Score
            </p>

            <p className="mt-1 text-3xl font-bold text-green-400">
              87/100
            </p>
          </div>
        </div>

        <div className="mt-8 h-4 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-400"
            style={{ width: "87%" }}
          />
        </div>
      </div>
    </section>
  );
}