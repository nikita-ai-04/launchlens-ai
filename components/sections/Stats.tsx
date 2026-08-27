"use client";

import { TrendingUp, Users, Rocket, Target } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: "10K+",
    label: "Startup Ideas Analyzed",
  },
  {
    icon: Users,
    value: "2.5K+",
    label: "Founders Using LaunchLens",
  },
  {
    icon: Rocket,
    value: "94%",
    label: "Prediction Accuracy",
  },
  {
    icon: Target,
    value: "50+",
    label: "Market Categories",
  },
];

export default function Stats() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-4">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/40 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600/20">
                <Icon className="text-violet-400" size={28} />
              </div>

              <h3 className="mt-6 text-4xl font-bold text-white">
                {stat.value}
              </h3>

              <p className="mt-2 text-zinc-400">
                {stat.label}
              </p>
            </div>
          );
        })}

      </div>
    </section>
  );
}