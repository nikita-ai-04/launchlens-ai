"use client";

import {
  CheckCircle2,
  AlertTriangle,
  Rocket,
  ShieldAlert,
} from "lucide-react";

const data = [
  {
    title: "Strengths",
    color: "text-green-400",
    icon: CheckCircle2,
    items: [
      "Strong AI integration",
      "Clear market need",
      "Scalable SaaS model",
    ],
  },
  {
    title: "Weaknesses",
    color: "text-red-400",
    icon: AlertTriangle,
    items: [
      "Limited brand awareness",
      "Requires marketing budget",
      "New market entrant",
    ],
  },
  {
    title: "Opportunities",
    color: "text-violet-400",
    icon: Rocket,
    items: [
      "Growing AI adoption",
      "Global startup ecosystem",
      "Enterprise partnerships",
    ],
  },
  {
    title: "Threats",
    color: "text-yellow-400",
    icon: ShieldAlert,
    items: [
      "Competition from incumbents",
      "Rapid AI evolution",
      "Pricing pressure",
    ],
  },
];

export default function SWOTGrid() {
  return (
    <section className="mt-16">

      <h2 className="mb-8 text-3xl font-bold">
        SWOT Analysis
      </h2>

      <div className="grid gap-8 md:grid-cols-2">

        {data.map((section) => {
          const Icon = section.icon;

          return (
            <div
              key={section.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="mb-6 flex items-center gap-3">
                <Icon className={section.color} size={30} />

                <h3
                  className={`text-2xl font-bold ${section.color}`}
                >
                  {section.title}
                </h3>
              </div>

              <ul className="space-y-4">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-zinc-300"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${section.color.replace(
                        "text",
                        "bg"
                      )}`}
                    />

                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

      </div>
    </section>
  );
}