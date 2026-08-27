"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Founder, FinSync",
    review:
      "LaunchLens saved us weeks of market research. The AI insights were surprisingly accurate.",
  },
  {
    name: "Rahul Sharma",
    role: "Startup Founder",
    review:
      "The competitor analysis alone made this tool worth using. It highlighted opportunities we completely missed.",
  },
  {
    name: "Emily Carter",
    role: "Product Builder",
    review:
      "Beautiful UI, fast reports, and actionable recommendations. It feels like having an AI co-founder.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <p className="text-violet-400 font-semibold uppercase tracking-widest">
            Testimonials
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Loved by Founders
          </h2>

          <p className="mt-5 text-zinc-400 max-w-2xl mx-auto">
            Startup founders trust LaunchLens before investing time and money into new ideas.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:border-violet-500/30 hover:bg-white/10"
            >
              <div className="mb-6 flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-zinc-300 leading-7">
                "{item.review}"
              </p>

              <div className="mt-8">
                <h4 className="font-semibold text-white">
                  {item.name}
                </h4>

                <p className="text-sm text-zinc-500">
                  {item.role}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}