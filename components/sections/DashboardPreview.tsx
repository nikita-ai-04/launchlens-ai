"use client";

import {
  Activity,
  BarChart3,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

export default function DashboardPreview() {
  return (
    <section className="py-32 px-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">
          <p className="text-violet-400 font-semibold uppercase tracking-widest">
            AI Dashboard
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Your Startup at a Glance
          </h2>

          <p className="mt-5 text-zinc-400 max-w-2xl mx-auto">
            Every startup gets an investor-ready dashboard generated
            instantly with AI.
          </p>
        </div>

        <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl p-10">

          <div className="grid gap-8 lg:grid-cols-4">

            <div className="rounded-3xl bg-white/5 p-8 border border-white/10">
              <TrendingUp className="text-violet-400" size={34} />

              <h3 className="mt-6 text-5xl font-bold text-white">
                92
              </h3>

              <p className="mt-2 text-zinc-400">
                Startup Score
              </p>
            </div>

            <div className="rounded-3xl bg-white/5 p-8 border border-white/10">
              <Activity className="text-cyan-400" size={34} />

              <h3 className="mt-6 text-5xl font-bold text-white">
                High
              </h3>

              <p className="mt-2 text-zinc-400">
                Market Demand
              </p>
            </div>

            <div className="rounded-3xl bg-white/5 p-8 border border-white/10">
              <ShieldCheck className="text-green-400" size={34} />

              <h3 className="mt-6 text-5xl font-bold text-white">
                Low
              </h3>

              <p className="mt-2 text-zinc-400">
                Competition
              </p>
            </div>

            <div className="rounded-3xl bg-white/5 p-8 border border-white/10">
              <BarChart3 className="text-pink-400" size={34} />

              <h3 className="mt-6 text-5xl font-bold text-white">
                94%
              </h3>

              <p className="mt-2 text-zinc-400">
                AI Confidence
              </p>
            </div>

          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-[#111111] p-8">

            <div className="flex justify-between">
              <h3 className="text-2xl font-semibold">
                Growth Forecast
              </h3>

              <span className="rounded-full bg-green-500/20 px-4 py-2 text-green-400">
                +24%
              </span>
            </div>

            <div className="mt-10 flex h-64 items-end justify-between gap-4">

              {[35, 45, 50, 42, 70, 75, 95].map((value, index) => (
                <div
                  key={index}
                  className="w-full rounded-t-xl bg-gradient-to-t from-violet-700 to-violet-400 transition-all duration-500 hover:scale-105"
                  style={{
                    height: `${value}%`,
                  }}
                />
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}