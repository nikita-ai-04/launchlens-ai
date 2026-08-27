"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CTA() {
  const router = useRouter();

  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 via-fuchsia-500/10 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-5xl rounded-[40px] border border-white/10 bg-white/5 p-16 text-center backdrop-blur-xl">

        <h2 className="text-5xl font-bold leading-tight text-white">
          Ready to Validate
          <br />
          Your Startup Idea?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
          Get instant AI-powered insights about market demand,
          competition, scalability, and your startup's potential.
        </p>

        <button
          onClick={() => router.push("/analyze")}
          className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-violet-600 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:bg-violet-500"
        >
          Analyze Now
          <ArrowRight size={22} />
        </button>

      </div>
    </section>
  );
}